/* Tilbake til 5B – sanntid via Supabase Realtime
 *
 * Gir spillet samme grensesnitt som Claude sin «room»-kapabilitet:
 *   emit(topic, data), on(topic, fn), presence(patch), peers(), onPeers(fn),
 *   connected(), onConnection(fn)
 *
 * Slik holdes vi godt under Supabase-grensene (gratisnivå: 100 meldinger/s for
 * hele prosjektet, og maks 5 presence-oppdateringer per 30 s per klient):
 *  - Presence brukes BARE til hvem som er med (navn, figur, rolle) – sjelden.
 *  - Alt spilleren gjør (svar, valg, jokere …) sendes som én liten melding til
 *    en egen input-kanal som bare TV-en lytter på (httpSend, ingen kopier til
 *    de andre telefonene). Faller tilbake til hovedkanalen om det feiler.
 *  - På TV-siden flettes input inn i spillerens presence-objekt, så spillkoden
 *    ser det samme som før.
 */
(function () {
  "use strict";
  var cfg = window.TT5B_CONFIG || {};
  var TOPICS = ["state"];               // kringkasting fra TV-en
  var PRES_KEYS = { n: 1, e: 1, role: 1 }; // felt som går som presence
  var client = null;

  function configured() {
    return !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase && window.supabase.createClient &&
      !/DIN_|YOUR_/.test(cfg.supabaseUrl + cfg.supabaseAnonKey));
  }
  function getClient() {
    if (!client) {
      client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
        realtime: { params: { eventsPerSecond: 20 } }
      });
    }
    return client;
  }
  function newId() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
  function safe(fn, arg) { try { fn(arg); } catch (e) { console.error(e); } }

  function connect(code, opts) {
    opts = opts || {};
    var isHost = !!opts.host;
    return new Promise(function (resolve) {
      var id = newId();
      var sb = getClient();
      var ch = sb.channel("tt5b-" + code, { config: { broadcast: { self: false, ack: false }, presence: { key: id } } });
      var inCh = sb.channel("tt5b-" + code + "-in", { config: { broadcast: { self: false, ack: false } } });
      var topicHandlers = {}, peerHandlers = [], connHandlers = [];
      var pres = {}, inputs = {}, lastSent = "", trackTimer = null;
      var inputsByPeer = {}, inSeq = 0, sendTimer = null, useWsForInput = false, inBusy = false, inDirty = false;
      var peersMap = new Map(), peersArr = Object.freeze([]);
      var isConnected = false, lastHostPeer = null;

      /* ---------- peers (presence + flettet input på TV-siden) ---------- */
      function buildPeers() {
        var st = ch.presenceState(), next = new Map(), now = Date.now();
        Object.keys(st).forEach(function (key) {
          var arr = st[key]; if (!arr || !arr.length) return;
          var p = Object.assign({}, arr[arr.length - 1]); delete p.presence_ref;
          var inp = (inputsByPeer[key] && inputsByPeer[key].i) || {};
          var merged = Object.assign({}, inp, p);
          var js = JSON.stringify(merged), prev = peersMap.get(key);
          if (prev && prev._js === js) { next.set(key, prev); return; }
          next.set(key, Object.freeze({ peer: key, by: null, isMe: key === id, sameTab: key === id, kind: "viewer", guest: false,
            presence: Object.freeze(merged), updatedAt: now, _js: js }));
        });
        var joined = [], left = [], updated = [];
        next.forEach(function (p, k) { var o = peersMap.get(k); if (!o) joined.push(p); else if (o !== p) updated.push(p); });
        peersMap.forEach(function (o, k) { if (!next.has(k)) left.push(o); });
        peersMap = next; peersArr = Object.freeze(Array.from(next.values()));
        if (joined.length || left.length || updated.length) {
          var c = { peers: peersArr, joined: joined, left: left, updated: updated };
          peerHandlers.forEach(function (f) { safe(f, c); });
        }
      }
      function onInput(msg) {
        var pl = msg && msg.payload; if (!pl || typeof pl.p !== "string" || typeof pl.i !== "object") return;
        var prev = inputsByPeer[pl.p];
        if (prev && typeof pl.s === "number" && pl.s <= prev.s) return; // gammel/duplikat
        inputsByPeer[pl.p] = { s: pl.s || 0, i: pl.i };
        buildPeers();
      }

      ch.on("presence", { event: "sync" }, buildPeers);
      TOPICS.forEach(function (t) {
        ch.on("broadcast", { event: t }, function (msg) {
          var pl = msg.payload || {};
          if (!isHost && pl.p && pl.p !== lastHostPeer) { // ny TV (f.eks. etter omlasting): send siste svar på nytt
            var first = !lastHostPeer; lastHostPeer = pl.p;
            if (!first && Object.keys(inputs).length && !sendTimer) sendTimer = setTimeout(sendInputs, 200);
          }
          var m = { topic: t, data: pl.d, peer: pl.p, by: null, isMe: false, sameTab: false, kind: "viewer", guest: false };
          (topicHandlers[t] || []).forEach(function (f) { safe(f, m); });
        });
      });
      if (isHost) {
        inCh.on("broadcast", { event: "in" }, onInput);
        ch.on("broadcast", { event: "in" }, onInput); // reserve-vei
      }

      /* ---------- sending fra denne klienten ---------- */
      var trackTimes = []; // glidende vindu: maks 4 presence-oppdateringer per 30 s (Supabase tillater 5)
      function flushTrack() {
        trackTimer = null;
        if (!isConnected || !Object.keys(pres).length) return;
        var js = JSON.stringify(pres);
        if (js === lastSent) return;
        var now = Date.now();
        trackTimes = trackTimes.filter(function (t) { return now - t < 30000; });
        if (trackTimes.length >= 4) { trackTimer = setTimeout(flushTrack, 30000 - (now - trackTimes[0]) + 50); return; }
        lastSent = js; trackTimes.push(now);
        Promise.resolve(ch.track(pres)).catch(function () { lastSent = ""; });
      }
      function sendInputs() {
        sendTimer = null;
        if (inBusy) { inDirty = true; return; }
        var payload = { p: id, s: ++inSeq, i: inputs };
        inBusy = true; inDirty = false;
        var done = function () { inBusy = false; if (inDirty) sendInputs(); };
        if (!useWsForInput && typeof inCh.httpSend === "function") {
          Promise.resolve(inCh.httpSend("in", payload)).then(function (r) {
            if (r && r.success === false) throw new Error("httpSend feilet");
            done();
          }).catch(function () {
            useWsForInput = true;
            Promise.resolve(ch.send({ type: "broadcast", event: "in", payload: payload })).then(done, done);
          });
        } else {
          if (!isConnected) { inBusy = false; inDirty = true; return; }
          Promise.resolve(ch.send({ type: "broadcast", event: "in", payload: payload })).then(done, done);
        }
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
          var pChanged = false, iChanged = false;
          Object.keys(patch || {}).forEach(function (k) {
            var v = patch[k];
            if (PRES_KEYS[k]) { pres = Object.assign({}, pres); if (v === null) delete pres[k]; else pres[k] = v; pChanged = true; }
            else { inputs = Object.assign({}, inputs); if (v === null) delete inputs[k]; else inputs[k] = v; iChanged = true; }
          });
          if (pChanged && !trackTimer) trackTimer = setTimeout(flushTrack, 60);
          if (iChanged && !sendTimer) sendTimer = setTimeout(sendInputs, 30);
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
        leave: function () { inCh.unsubscribe(); return ch.unsubscribe(); }
      };

      var resolved = false;
      function done() { if (!resolved) { resolved = true; resolve(api); } }
      ch.subscribe(function (status) {
        var was = isConnected;
        isConnected = status === "SUBSCRIBED";
        if (isConnected) {
          lastSent = ""; if (trackTimer) { clearTimeout(trackTimer); trackTimer = null; } flushTrack();
          if (Object.keys(inputs).length) sendInputs(); // send siste tilstand på nytt etter brudd
        }
        if (was !== isConnected) connHandlers.forEach(function (f) { safe(f, isConnected); });
        if (isConnected || status === "CHANNEL_ERROR" || status === "TIMED_OUT") done();
      });
      if (isHost) inCh.subscribe();
      setTimeout(done, 8000);
    });
  }

  window.SupaRoom = { configured: configured, connect: connect };
})();
