# Tilbake til 5B 🎒

Partyquiz inspirert av «Er du smartere enn en 5.-klassing?», spilt som Buzz – TV-en er tavla, og telefonene er kontrollerne.

## Slik spiller du
1. Åpne nettsiden på en laptop eller TV og trykk **📺 Åpne TV-skjermen**. Du får en romkode og en QR-kode.
2. Alle skanner QR-koden (eller åpner siden, trykker **📱 Bli med som spiller** og skriver romkoden).
3. Velg spørsmålspakke og timeplan i lobbyen, og trykk **Start skoledagen**.

Hvert spill har sin egen romkode, så flere kan spille samtidig uten å havne i hverandres spill.

**Alt kan styres fra mobilen:** den første som blir med, blir *klassekontakt* 🎖️ og kan velge pakke, starte, gå videre og pause fra telefonen – og avslutte spillet (⏹, trykk to ganger) når som helst. Med **🤖 Autopilot** (på som standard) går spillet videre av seg selv etter hver runde, og fagvalg og innsats i finalen har en tidsfrist, så ingenting blir stående og vente. TV-en lagrer spillet fortløpende og fortsetter der den slapp hvis siden lastes på nytt.

## To spill
- **📚 Tilbake til 5B** – quiz med timeplan (se under).
- **🎭 Klassefesten** – ingen fasit, bare dere. Alle sitter i 🔥 den varme stolen én gang, og innimellom kommer:
  - ⚔️ **Duell** – klassen stemmer på hvem av to som passer best
  - 🥊 **Duell-kamp** – to og to konkurrerer på mobilen (tappekonkurranse, ✏️ tegn en form, stoppeklokke på 5,00 s eller reaksjonstest), de andre tipper vinneren (+100). Vinneren får 300.
  - 🧪 **Test for alle** – samme utfordringer, hele klassen samtidig (300/200/100, 50 for å fullføre)
  - 🙋 **«Hvor mange av oss …?»** – svar ja/nei om deg selv og gjett hvor mange som sa ja (nærmest +200, blink +100)
  - ⚽ «Hvem i klassen …?» og 💞 match
  
  Velg lengde i lobbyen: **Kort**, **Normal** eller **Lang**. Til slutt deles fem klassepriser ut. Krever minst 2 spillere.

Spillet velges i lobbyen (eller av klassekontakten på mobilen).

## Timeplanen (quiz)
| Time | Runde |
|---|---|
| 🏃 Gym | Kjappeste finger – raskest med riktig svar vinner |
| 📚 Fagprøven | Alle velger ett fag hver (den som ligger bakerst først) – ta feltet selv (dobbelt) eller send det til en annen |
| 🪚 Sløyd | Sett fire ting i riktig rekkefølge |
| 🔢 Matte | Nærmest vinner |
| ⚽ Friminutt | «Hvem i klassen …?» – stem på hverandre |
| 🎨 Forming | Koble sammen bilder og svar |
| 👑 Finale | Alle satser poengene sine på ett siste spørsmål – alt kan snu |
| 🏅 Prisutdeling | Alle stemmer frem vinnerne av tre klassepriser etter finalen (kan slås av) |

Spørsmålspakker: 📚 Originalen, 🎓 Tilbake til 10B (ungdomsskolen – spillet heter da «Tilbake til 10B» og brettet går fra 6. til 10. trinn), 🎬 Quizkveld, 🫏 Bakerste benk og 🎄 Juleavslutningen.

## Filer
| Fil | Innhold |
|---|---|
| `index.html` | Selve spillet (TV-skjerm og telefonvisning) |
| `packs.js` | Alle spørsmålene |
| `room.js` | Sanntid via Supabase Realtime. Presence brukes bare til hvem som er med; svar sendes til en egen input-kanal som bare TV-en lytter på (holder oss godt under gratisgrensene: 100 meldinger/s og 5 presence-oppdateringer per 30 s per klient) |
| `config.js` | Supabase-adresse og anon-nøkkel |
| `vendor/supabase.js` | Supabase-biblioteket (v2) |

## Oppsett
1. Lag et gratis prosjekt på [supabase.com](https://supabase.com). Ingen tabeller trengs – spillet bruker bare Realtime.
2. Lim inn **Project URL** og **anon public key** (Project Settings → API) i `config.js`.
3. Importer repoet i [Vercel](https://vercel.com) (Add New → Project). Det er en statisk side, så ingen byggeinnstillinger trengs.

Hver gang noe pushes til `main`, publiserer Vercel den nye versjonen automatisk.

## Legge til spørsmål
Legg nye spørsmål **på slutten** av listene i `packs.js` – spillet husker hvilke spørsmål som er brukt (på TV-maskinen), og det minnet holder seg riktig bare når eksisterende spørsmål ikke flyttes. Formatet står øverst i filen.
