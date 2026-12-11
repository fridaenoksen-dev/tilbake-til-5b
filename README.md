# Tilbake til 5B 🎒

Partyquiz inspirert av «Er du smartere enn en 5.-klassing?», spilt som Buzz – TV-en er tavla, og telefonene er kontrollerne.

## Slik spiller du
1. Åpne nettsiden på en laptop eller TV og trykk **📺 Åpne TV-skjermen**. Du får en romkode og en QR-kode.
2. Alle skanner QR-koden (eller åpner siden, trykker **📱 Bli med som spiller** og skriver romkoden).
3. Velg spørsmålspakke og timeplan i lobbyen, og trykk **Start skoledagen**.

Hvert spill har sin egen romkode, så flere kan spille samtidig uten å havne i hverandres spill.

## Timeplanen
| Time | Runde |
|---|---|
| 🏃 Gym | Kjappeste finger – raskest med riktig svar vinner |
| 📚 Fagprøven | Fagbrett – ta feltet selv (dobbelt) eller send det til en annen |
| 🪚 Sløyd | Sett fire ting i riktig rekkefølge |
| 🔢 Matte | Nærmest vinner |
| ⚽ Friminutt | «Hvem i klassen …?» – stem på hverandre |
| 🎨 Forming | Koble sammen bilder og svar |
| 👑 Finale | Lederen satser poeng på ett siste spørsmål |

Spørsmålspakker: 📚 Originalen, 🎬 Quizkveld, 🫏 Bakerste benk og 🎄 Juleavslutningen.

## Filer
| Fil | Innhold |
|---|---|
| `index.html` | Selve spillet (TV-skjerm og telefonvisning) |
| `packs.js` | Alle spørsmålene |
| `room.js` | Sanntid via Supabase Realtime (kringkasting + presence) |
| `config.js` | Supabase-adresse og anon-nøkkel |
| `vendor/supabase.js` | Supabase-biblioteket (v2) |

## Oppsett
1. Lag et gratis prosjekt på [supabase.com](https://supabase.com). Ingen tabeller trengs – spillet bruker bare Realtime.
2. Lim inn **Project URL** og **anon public key** (Project Settings → API) i `config.js`.
3. Importer repoet i [Vercel](https://vercel.com) (Add New → Project). Det er en statisk side, så ingen byggeinnstillinger trengs.

Hver gang noe pushes til `main`, publiserer Vercel den nye versjonen automatisk.

## Legge til spørsmål
Legg nye spørsmål **på slutten** av listene i `packs.js` – spillet husker hvilke spørsmål som er brukt (på TV-maskinen), og det minnet holder seg riktig bare når eksisterende spørsmål ikke flyttes. Formatet står øverst i filen.
