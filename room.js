/* Tilbake til 5B – sanntid via Supabase Realtime
 *
 * Gir spillet samme grensesnitt som Claude sin «room»-kapabilitet:
 *   emit(topic, data), on(topic, fn), presence(patch), peers(), onPeers(fn),
 *   connected(), onConnection(fn)
 * TV-skjermen kringkaster spilltilstanden (broadcast), og telefonene sender
 * input som «presence». Hvert spill har sin egen romkode → egen kanal.
 */
(function () {
  "use strict";
  var cfg = window.TT5B_CONFIG || {};
  var TOPICS = ["state"]; // kringkastingshendelser spillet bruker
  var client = null;

  function configured() {
    return !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase && window.supabase.createClient &&
      !/DIN_|YOUR_/.test(cfg.supabaseUrl + cfg.supabaseAnonKey));
  }

  function getClient() {
    if (!client) {
      client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
        realtime: { params: { eventsPerSecond: 25 } }
      });
    }
    return client;
  }

  function newId() {
    return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }

  function connect(code) {
    return new Promise(function (resolve) {
      var id = newId();
      var ch = getClient().channel("tt5b-" + code, {
        config: { broadcast: { self: false, ack: false }, presence: { key: id } }
      });
      var topicHandlers = {}, peerHandlers = [], connHandlers = [];
      var mine = {}, peersMap = new Map(), peersArr = Object.freeze([]);
      var isConnected = false, trackTimer = null, lastSent = "";

      function safe(fn, arg) { try { fn(arg); } catch (e) { console.error(e); } }

      function buildPeers() {
        var st = ch.presenceState(), next = new Map(), now = Date.now();
        Object.keys(st).forEach(function (key) {
          var arr = st[key]; if (!arr || !arr.length) return;
          var pres = Object.assign({}, arr[arr.length - 1]); delete pres.presence_ref;
          var js = JSON.stringify(pres), prev = peersMap.get(key);
          if (prev && prev._js === js) { next.set(key, prev); return; }
          next.set(key, Object.freeze({
            peer: key, by: null, isMe: key === id, sameTab: key === id, kind: "viewer", guest: false,
            presence: Object.freeze(pres), updatedAt: now, _js: js
          }));
        });
        var joined = [], left = [], updated = [];
        next.forEach(function (p, k) { var o = peersMap.get(k); if (!o) joined.push(p); else if (o !== p) updated.push(p); });
        peersMap.forEach(function (o, k) { if (!next.has(k)) left.push(o); });
        peersMap = next; peersArr = Object.freeze(Array.from(next.values()));
        if (joined.length || left.length || updated.length) {
          var ch2 = { peers: peersArr, joined: joined, left: left, updated: updated };
          peerHandlers.forEach(function (f) { safe(f, ch2); });
        }
      }

      ch.on("presence", { event: "sync" }, buildPeers);
      TOPICS.forEach(function (t) {
        ch.on("broadcast", { event: t }, function (msg) {
          var pl = msg.payload || {};
          var m = { topic: t, data: pl.d, peer: pl.p, by: null, isMe: false, sameTab: false, kind: "viewer", guest: false };
          (topicHandlers[t] || []).forEach(function (f) { safe(f, m); });
        });
      });

      function flushTrack() {
        trackTimer = null;
        if (!isConnected) return;
        var js = JSON.stringify(mine);
        if (js === lastSent) return;
        lastSent = js;
        Promise.resolve(ch.track(mine)).catch(function () { lastSent = ""; });
      }

      var api = {
        code: code,
        emit: function (topic, data) {
          if (!isConnected) return Promise.resolve();
          return Promise.resolve(ch.send({ type: "broadcast", event: topic, payload: { d: data, p: id } })).then(function () {});
        },
        on: function (topic, fn) {
          (topicHandlers[topic] = topicHandlers[topic] || []).push(fn);
          return function () { topicHandlers[topic] = (topicHandlers[topic] || []).filter(function (x) { return x !== fn; }); };
        },
        presence: function (patch) {
          var n = Object.assign({}, mine);
          Object.keys(patch || {}).forEach(function (k) { if (patch[k] === null) delete n[k]; else n[k] = patch[k]; });
          mine = n;
          if (!trackTimer) trackTimer = setTimeout(flushTrack, 80);
          return Promise.resolve();
        },
        peers: function () { return peersArr; },
        onPeers: function (fn) {
          peerHandlers.push(fn);
          setTimeout(function () { safe(fn, { peers: peersArr, joined: peersArr.slice(), left: [], updated: [] }); }, 0);
          return function () { peerHandlers = peerHandlers.filter(function (x) { return x !== fn; }); };
        },
        connected: function () { return isConnected; },
        onConnection: function (fn) {
          connHandlers.push(fn);
          setTimeout(function () { safe(fn, isConnected); }, 0);
          return function () { connHandlers = connHandlers.filter(function (x) { return x !== fn; }); };
        },
        leave: function () { return ch.unsubscribe(); }
      };

      var resolved = false;
      function done() { if (!resolved) { resolved = true; resolve(api); } }
      ch.subscribe(function (status) {
        var was = isConnected;
        isConnected = status === "SUBSCRIBED";
        if (isConnected) { lastSent = ""; flushTrack(); }
        if (was !== isConnected) connHandlers.forEach(function (f) { safe(f, isConnected); });
        if (isConnected || status === "CHANNEL_ERROR" || status === "TIMED_OUT") done();
      });
      setTimeout(done, 8000);
    });
  }

  window.SupaRoom = { configured: configured, connect: connect };
})();
