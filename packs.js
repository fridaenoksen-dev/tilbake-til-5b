/* Tilbake til 5B – spørsmålspakker
 * Format:
 *   board: 15 felt {id, tr (1–5), fag}
 *   qb:    {feltId: [[spørsmål, [4 alternativer], indeks for riktig], ...]}
 *   buzz:  [[spørsmål, fasit, [godkjente varianter for tale], [3 feil alternativer]], ...]
 *   num:   [[spørsmål, tall, enhet], ...]
 *   vote:  ["… resten av «Hvem i klassen …»-setningen", ...]
 *   final: [[spørsmål, [4 alternativer], indeks for riktig], ...]
 * Nye spørsmål legges ALLTID til på slutten av en liste, så minnet over brukte spørsmål holder seg riktig.
 */
window.PACK_ORDER = ["orig", "quiz", "dum", "jul"];
window.PACKS = {

/* ======================= ORIGINALEN ======================= */
orig: {
  id: "orig", name: "Originalen", icon: "📚", lvl: "trinn", esel: false,
  desc: "Skolefag fra 1. til 5. trinn. Er dere smartere enn en femteklassing?",
  board: [
    {id:"m1",tr:1,fag:"Matte"},{id:"n1",tr:1,fag:"Norsk"},{id:"e1",tr:1,fag:"Engelsk"},
    {id:"nf2",tr:2,fag:"Naturfag"},{id:"e2",tr:2,fag:"Engelsk"},{id:"mu2",tr:2,fag:"Musikk"},
    {id:"m3",tr:3,fag:"Matte"},{id:"s3",tr:3,fag:"Samfunnsfag"},{id:"k3",tr:3,fag:"KRLE"},
    {id:"n4",tr:4,fag:"Norsk"},{id:"nf4",tr:4,fag:"Naturfag"},{id:"mh4",tr:4,fag:"Mat og helse"},
    {id:"s5",tr:5,fag:"Samfunnsfag"},{id:"m5",tr:5,fag:"Matte"},{id:"nf5",tr:5,fag:"Naturfag"}
  ],
  qb: {
    m1:[["Hva er 7 + 5?",["10","11","12","13"],2],["Hvor mange hjørner har en trekant?",["2","3","4","5"],1],["Hvilket tall kommer etter 19?",["18","20","21","29"],1],["Hva er 10 − 4?",["5","6","7","4"],1]],
    n1:[["Hvor mange vokaler har det norske alfabetet?",["5","6","8","9"],3],["Hvilken bokstav kommer etter M?",["L","N","O","P"],1],["Hvilket ord rimer på «katt»?",["Hund","Hatt","Kake","Kopp"],1],["Hvor mange bokstaver har det norske alfabetet?",["26","28","29","30"],2]],
    e1:[["Hva er «katt» på engelsk?",["Dog","Cat","Cow","Fish"],1],["Hva betyr «red»?",["Blå","Grønn","Rød","Gul"],2],["Hva er «three» på norsk?",["To","Tre","Fire","Fem"],1],["Hva er «sol» på engelsk?",["Moon","Star","Sun","Sky"],2]],
    nf2:[["Hva kalles en froskeunge?",["Rumpetroll","Kalv","Larve","Kylling"],0],["Hvor mange bein har en edderkopp?",["6","8","10","4"],1],["Hva trenger planter for å lage næring?",["Sollys","Måneskinn","Snø","Sand"],0],["Hvilket av disse dyrene legger egg?",["Hund","Høne","Ku","Katt"],1]],
    e2:[["Hva er «gul» på engelsk?",["Green","Yellow","Blue","Red"],1],["Hva betyr «Wednesday»?",["Mandag","Tirsdag","Onsdag","Torsdag"],2],["Hva er «hund» på engelsk?",["Cat","Horse","Dog","Duck"],2],["Hva betyr «apple»?",["Pære","Eple","Appelsin","Banan"],1]],
    mu2:[["Hvor mange linjer har et notesystem?",["3","4","5","6"],2],["Hvilket instrument har tangenter?",["Fiolin","Piano","Trompet","Gitar"],1],["Hva kalles en gruppe som synger sammen?",["Kor","Band","Orkester","Duo"],0],["Hvor mange strenger har en fiolin?",["3","4","5","6"],1]],
    m3:[["Hva er 6 · 7?",["36","42","48","49"],1],["Hvor mange minutter er halvannen time?",["60","75","90","150"],2],["Hva er halvparten av 150?",["50","65","75","85"],2],["Hva er 100 − 37?",["63","73","67","53"],0]],
    s3:[["Hva heter hovedstaden i Sverige?",["Oslo","Göteborg","Stockholm","København"],2],["Hvilken dato er Norges nasjonaldag?",["17. mai","1. mai","7. juni","17. juni"],0],["Hva heter Norges lengste elv?",["Glomma","Lågen","Tana","Otra"],0],["Hva heter hovedstaden i Danmark?",["Aarhus","Odense","København","Aalborg"],2]],
    k3:[["Hva heter den hellige boka i islam?",["Bibelen","Koranen","Toraen","Vedaene"],1],["Hvilken høytid feirer at Jesus ble født?",["Påske","Pinse","Jul","Advent"],2],["Hva heter jødenes lysfest?",["Hanukka","Divali","Id","Holi"],0],["Hva heter den første boka i Bibelen?",["2. Mosebok","1. Mosebok","Salmenes bok","Matteusevangeliet"],1]],
    n4:[["Hvilken ordklasse er ordet «løpe»?",["Substantiv","Verb","Adjektiv","Preposisjon"],1],["Hva er flertall av «ei mus»?",["Muser","Mus","Musene","Mys"],1],["Hva er det motsatte av «stille»?",["Rolig","Bråkete","Lav","Myk"],1],["Hva kalles ord som beskriver noe, som «stor» og «rød»?",["Verb","Adjektiv","Adverb","Pronomen"],1]],
    nf4:[["Hva kalles vann i fast form?",["Damp","Is","Dugg","Tåke"],1],["Hvilken planet er nærmest sola?",["Venus","Mars","Merkur","Jorda"],2],["Hvilket organ pumper blodet rundt i kroppen?",["Lungene","Hjertet","Leveren","Nyrene"],1],["Hvilket av disse dyrene er et pattedyr?",["Hai","Hval","Laks","Pingvin"],1]],
    mh4:[["Hvilken av disse inneholder mest kalsium?",["Melk","Agurk","Ris","Eple"],0],["Hva kalles det når gjær får deigen til å vokse?",["Heving","Koking","Steking","Smelting"],0],["Ved hvor mange grader koker vann ved havnivå?",["90","100","110","120"],1],["Hva er det mest av i pasta og brød?",["Karbohydrater","Fett","Vitamin C","Jern"],0]],
    s5:[["Hvilket år gikk Norge ut av unionen med Sverige?",["1814","1905","1945","1884"],1],["Hva heter Norges høyeste fjell?",["Galdhøpiggen","Glittertind","Snøhetta","Store Skagastølstind"],0],["Hvilket kontinent ligger Egypt i?",["Asia","Europa","Afrika","Sør-Amerika"],2],["Hva er verdens største kontinent?",["Afrika","Asia","Europa","Nord-Amerika"],1]],
    m5:[["Hva er 25 % av 80?",["15","20","25","40"],1],["Et rektangel er 8 cm langt og 5 cm bredt. Hva er arealet?",["13 cm²","26 cm²","40 cm²","45 cm²"],2],["Hva er 3/4 som desimaltall?",["0,34","0,75","0,43","1,33"],1],["Hva er 7 · 8?",["54","56","58","64"],1]],
    nf5:[["Hvilken gass tar planter opp fra lufta?",["Oksygen","Karbondioksid","Nitrogen","Helium"],1],["Hvor mange planeter er det i solsystemet vårt?",["7","8","9","10"],1],["Hva kalles dyr som har ryggrad?",["Virveldyr","Insekter","Bløtdyr","Leddyr"],0],["Hvor mange tenner har et voksent menneske vanligvis, med visdomstenner?",["28","30","32","36"],2]]
  },
  buzz: [
    ["Hva heter hovedstaden i Australia?","Canberra",["canberra","kanberra","camberra"],["Sydney","Melbourne","Perth"]],
    ["Hvor mange bein har et insekt?","6",["6"],["4","8","10"]],
    ["Hvilken fugl er Norges nasjonalfugl?","Fossekall",["fossekall","fossekallen"],["Havørn","Lundefugl","Måke"]],
    ["Hva er 12 · 12?","144",["144","hundre og førtifire","hundreogførtifire"],["124","142","154"]],
    ["Hvem skrev «Karius og Baktus»?","Thorbjørn Egner",["egner","egnér"],["Alf Prøysen","Astrid Lindgren","Anne-Cath. Vestly"]],
    ["Hvilket grunnstoff har kjemisk symbol O?","Oksygen",["oksygen","surstoff","oxygen"],["Hydrogen","Karbon","Nitrogen"]],
    ["Hvor mange dager er det i et skuddår?","366",["366","tre hundre og sekstiseks","trehundreogsekstiseks"],["364","365","367"]],
    ["Hva heter Norges største innsjø?","Mjøsa",["mjøsa","mjøsen","mjøs"],["Femunden","Tyrifjorden","Randsfjorden"]],
    ["Hva kalles et dyr som bare spiser planter?","Planteeter",["planteeter","plante eter","planteetere","herbivor"],["Rovdyr","Altetende","Åtseleter"]],
    ["Hvilken planet kalles «den røde planeten»?","Mars",["mars"],["Venus","Jupiter","Merkur"]],
    ["Hva heter hovedstaden i Spania?","Madrid",["madrid"],["Barcelona","Sevilla","Valencia"]],
    ["Hvor mange strenger har en vanlig gitar?","6",["6"],["4","5","8"]],
    ["Hvilket hav ligger mellom Norge og Storbritannia?","Nordsjøen",["nordsjøen","nordsjø"],["Østersjøen","Barentshavet","Middelhavet"]],
    ["Hvor mange sider har en sekskant?","6",["6"],["5","7","8"]],
    ["Hva heter den største planeten i solsystemet?","Jupiter",["jupiter"],["Saturn","Neptun","Uranus"]],
    ["Hva heter Norges lengste fjord?","Sognefjorden",["sognefjorden","sognefjord"],["Hardangerfjorden","Oslofjorden","Trondheimsfjorden"]]
  ],
  num: [
    ["Hvor høyt er Galdhøpiggen?",2469,"meter"],
    ["Hvor mange bein har 7 edderkopper til sammen?",56,"bein"],
    ["Hvilket år gikk mennesker på månen for første gang?",1969,"årstall"],
    ["Hvor mange tangenter har et vanlig piano?",88,"tangenter"],
    ["Hvor mange minutter er det i et døgn?",1440,"minutter"],
    ["Hvor mange knokler har et voksent menneske?",206,"knokler"],
    ["Hvor mange sekunder er det i en time?",3600,"sekunder"],
    ["Hvor mange land er medlem av FN?",193,"land"],
    ["Hvor mange centimeter er 3,5 meter?",350,"cm"],
    ["Hvor mange dager er det i februar i et skuddår?",29,"dager"]
  ],
  vote: [
    "… ville mest sannsynlig blitt sendt på gangen?",
    "… glemmer oftest gymtøyet?",
    "… ville blitt rektor en dag?",
    "… ville startet matkrig i kantina?",
    "… ville kommet for sent til skolebussen?",
    "… ville blitt lærerens favoritt?",
    "… ville sovnet i timen?",
    "… ville byttet bort matpakka si mot godteri?",
    "… ville rukket opp hånda først i hver time?",
    "… hadde det kuleste pennalet?"
  ],
  final: [
    ["Hvilket av disse tallene er et primtall?",["21","27","29","33"],2],
    ["Hvor mange grader er summen av vinklene i en trekant?",["90","180","270","360"],1],
    ["Hva heter verdens største hav?",["Atlanterhavet","Det indiske hav","Stillehavet","Nordishavet"],2],
    ["Hva heter det når vann blir til damp?",["Kondensering","Fordamping","Frysing","Smelting"],1],
    ["Hva er 2 i tredje potens (2³)?",["6","8","9","16"],1],
    ["Hva er 15 % av 200?",["15","20","30","35"],2]
  ]
},

/* ======================= QUIZKVELD ======================= */
quiz: {
  id: "quiz", name: "Quizkveld", icon: "🎬", lvl: "nivå", esel: false,
  desc: "Musikk, film, blockbustere, 2000-tallet, historie, sport og geografi.",
  board: [
    {id:"mu1",tr:1,fag:"Musikk"},{id:"fi1",tr:1,fag:"Film"},{id:"ge1",tr:1,fag:"Geografi"},
    {id:"t2",tr:2,fag:"2000-tallet"},{id:"sp2",tr:2,fag:"Sport"},{id:"hi2",tr:2,fag:"Historie"},
    {id:"mu3",tr:3,fag:"Musikk"},{id:"fi3",tr:3,fag:"Film"},{id:"ge3",tr:3,fag:"Geografi"},
    {id:"t4",tr:4,fag:"2000-tallet"},{id:"sp4",tr:4,fag:"Sport"},{id:"hi4",tr:4,fag:"Historie"},
    {id:"bb5",tr:5,fag:"Blockbustere"},{id:"mu5",tr:5,fag:"Musikk"},{id:"hi5",tr:5,fag:"Historie"}
  ],
  qb: {
    mu1:[["Hvilket band besto av John, Paul, George og Ringo?",["The Rolling Stones","The Beatles","Queen","ABBA"],1],["Hvilket land kommer ABBA fra?",["Norge","Danmark","Sverige","Finland"],2],["Hvilken norsk gruppe slo gjennom med «Take On Me»?",["a-ha","Madcon","Kaizers Orchestra","Röyksopp"],0],["Hvem kalles «King of Pop»?",["Elvis Presley","Michael Jackson","Prince","Freddie Mercury"],1]],
    fi1:[["Hva heter løveungen i «Løvenes konge»?",["Mufasa","Simba","Nala","Scar"],1],["Hvilken farge har Shrek?",["Blå","Grønn","Oransje","Lilla"],1],["Hva heter trollmannsskolen i Harry Potter?",["Hogwarts","Narnia","Kløverhjelm","Durmstrang"],0],["I hvilken film sier en robot «I'll be back»?",["RoboCop","The Terminator","The Matrix","Alien"],1]],
    ge1:[["Hva heter hovedstaden i Frankrike?",["Lyon","Paris","Marseille","Nice"],1],["Hvilket land er formet som en støvel?",["Spania","Hellas","Italia","Portugal"],2],["Hvilket kontinent ligger Brasil i?",["Afrika","Sør-Amerika","Asia","Nord-Amerika"],1],["Hvilken by er kjent for Big Ben?",["London","Dublin","Edinburgh","Manchester"],0]],
    t2:[["Hvem vant den første sesongen av Idol i Norge i 2003?",["Kurt Nilsen","Gaute Ormåsen","Margaret Berger","Askil Holm"],0],["Hvilket sosialt nettverk grunnla Mark Zuckerberg i 2004?",["MySpace","Facebook","Twitter","Nettby"],1],["Hvilken Nokia-telefon ble legendarisk for å være «uknuselig»?",["Nokia 3310","Nokia N95","Nokia 8210","Nokia Lumia"],0],["Hvilket år ble den første iPhonen lansert?",["2005","2007","2009","2010"],1]],
    sp2:[["Hvor mange spillere har et fotballag på banen samtidig?",["9","10","11","12"],2],["I hvilken sport bruker man en puck?",["Ishockey","Curling","Bandy","Polo"],0],["Hvor ofte arrangeres sommer-OL?",["Hvert 2. år","Hvert 3. år","Hvert 4. år","Hvert 5. år"],2],["Hvor mange hull spiller man på en vanlig golfbane?",["9","12","18","24"],2]],
    hi2:[["Hvilket år falt Berlinmuren?",["1985","1989","1991","1993"],1],["Hvem var det første mennesket på månen?",["Buzz Aldrin","Neil Armstrong","Jurij Gagarin","Michael Collins"],1],["Hvilket år sank Titanic?",["1905","1912","1918","1923"],1],["Hvem var Norges konge under andre verdenskrig?",["Olav V","Haakon VII","Harald V","Oscar II"],1]],
    mu3:[["Hvilken norsk artist ga ut «Faded» i 2015?",["Kygo","Alan Walker","Matoma","Sigrid"],1],["Hva het vokalisten i Queen?",["Brian May","Freddie Mercury","Roger Taylor","David Bowie"],1],["Hvilket land vant Eurovision med «Fairytale» i 2009?",["Sverige","Norge","Russland","Hellas"],1],["Hvem ga ut albumet «21» i 2011?",["Adele","Amy Winehouse","Duffy","Lady Gaga"],0]],
    fi3:[["Hvem regisserte «Jurassic Park» fra 1993?",["James Cameron","Steven Spielberg","George Lucas","Ridley Scott"],1],["Hvilken James Cameron-film fra 1997 vant 11 Oscar-statuetter?",["Avatar","Titanic","Terminator 2","Aliens"],1],["Hva heter Sith-lorden med pustemaske i Star Wars?",["Darth Maul","Darth Vader","Kylo Ren","Palpatine"],1],["Hvem spilte Jack Sparrow i «Pirates of the Caribbean»?",["Orlando Bloom","Johnny Depp","Brad Pitt","Keanu Reeves"],1]],
    ge3:[["Hva heter hovedstaden i Canada?",["Toronto","Vancouver","Ottawa","Montréal"],2],["Hvilken elv renner gjennom Kairo?",["Nilen","Kongo","Niger","Eufrat"],0],["I hvilket land ligger Kilimanjaro?",["Kenya","Tanzania","Uganda","Etiopia"],1],["Hva heter hovedstaden på Island?",["Akureyri","Reykjavík","Tórshavn","Nuuk"],1]],
    t4:[["Hvilken TV-serie om seks venner i New York sluttet i 2004?",["Seinfeld","Friends","How I Met Your Mother","Sex and the City"],1],["Hvilket år ble YouTube grunnlagt?",["2003","2005","2007","2009"],1],["Hvilken norsk serie fra 2015 handlet om elever på Hartvig Nissen skole?",["Skam","Rådebank","Lilyhammer","Exit"],0],["Hvilken Nintendo-konsoll kom i 2006 med bevegelsesstyrte kontroller?",["GameCube","Wii","Switch","DS"],1]],
    sp4:[["Hvor mange ringer er det i OL-symbolet?",["4","5","6","7"],1],["I hvilken norsk by ble vinter-OL arrangert i 1994?",["Oslo","Lillehammer","Trondheim","Hamar"],1],["Hvor langt er et maraton, omtrent?",["21,1 km","42,2 km","50 km","38,5 km"],1],["Hva kalles det når én spiller scorer tre mål i samme kamp?",["Hattrick","Triple","Grand slam","Hole-in-one"],0]],
    hi4:[["Hvilket år ble FN grunnlagt?",["1919","1945","1950","1939"],1],["Hvem var USAs første president?",["Abraham Lincoln","Thomas Jefferson","George Washington","John Adams"],2],["Hvilket år var Norge med på å grunnlegge NATO?",["1945","1949","1955","1972"],1],["Hvilken by ble begravd av vulkanen Vesuv i år 79?",["Roma","Pompeii","Napoli","Athen"],1]],
    bb5:[["Hvilken film startet Marvel Cinematic Universe i 2008?",["The Incredible Hulk","Iron Man","Captain America","Thor"],1],["Hva heter romskipet til Han Solo i Star Wars?",["Millennium Falcon","Enterprise","Serenity","Nostromo"],0],["Hvem spiller Ethan Hunt i «Mission: Impossible»-filmene?",["Tom Cruise","Matt Damon","Daniel Craig","Keanu Reeves"],0],["Hva heter hovedpersonen Keanu Reeves spiller i «The Matrix»?",["Morpheus","Neo","Trinity","Smith"],1]],
    mu5:[["Hvilket år døde Elvis Presley?",["1969","1977","1982","1987"],1],["Hva het bandet til Kurt Cobain?",["Pearl Jam","Nirvana","Soundgarden","Foo Fighters"],1],["Hvilken norsk artist fikk en internasjonal hit med «Firestone» i 2014?",["Alan Walker","Kygo","Matoma","Cashmere Cat"],1],["Hvem komponerte «I Dovregubbens hall»?",["Edvard Grieg","Ole Bull","Johan Halvorsen","Christian Sinding"],0]],
    hi5:[["Hvilket år fikk Norge sin grunnlov?",["1814","1905","1830","1884"],0],["Hva het sauen som var det første pattedyret klonet fra en voksen celle?",["Dolly","Laika","Molly","Bella"],0],["Hvem var Storbritannias statsminister under mesteparten av andre verdenskrig?",["Neville Chamberlain","Winston Churchill","Clement Attlee","Margaret Thatcher"],1],["Hvilket år startet første verdenskrig?",["1912","1914","1916","1918"],1]]
  },
  buzz: [
    ["Hvilket land har hovedstaden Lisboa?","Portugal",["portugal"],["Spania","Brasil","Italia"]],
    ["Hvem malte «Mona Lisa»?","Leonardo da Vinci",["leonardo","da vinci","leonardo da vinci"],["Michelangelo","Rafael","Van Gogh"]],
    ["Hvilket instrument spilte Jimi Hendrix?","Gitar",["gitar","elgitar","el gitar","guitar"],["Trommer","Bass","Piano"]],
    ["Hva heter verdens høyeste fjell?","Mount Everest",["everest","mount everest"],["K2","Kilimanjaro","Mont Blanc"]],
    ["Hvilken farge får du hvis du blander blått og gult?","Grønn",["grønn","grønt"],["Lilla","Oransje","Brun"]],
    ["Hvem skrev «Peer Gynt»?","Henrik Ibsen",["ibsen","henrik ibsen"],["Bjørnstjerne Bjørnson","Knut Hamsun","Edvard Grieg"]],
    ["Hvilken by kalles «The Big Apple»?","New York",["new york","nyc"],["Los Angeles","Chicago","Boston"]],
    ["Hva heter verdens minste land?","Vatikanstaten",["vatikanet","vatikanstaten","vatikan"],["Monaco","San Marino","Liechtenstein"]],
    ["Hvilket dyr kalles «jungelens konge»?","Løve",["løve","løven"],["Tiger","Gorilla","Elefant"]],
    ["Hvilket språk snakker man i Brasil?","Portugisisk",["portugisisk"],["Spansk","Brasiliansk","Engelsk"]],
    ["Hva heter filmen om klovnefisken som leter etter sønnen sin?","Oppdrag Nemo",["nemo","oppdrag nemo","finding nemo"],["Haisommer","Den lille havfrue","Hai-historie"]],
    ["Hvor mange spillere har et volleyballag på banen?","6",["6"],["5","7","4"]],
    ["Hvilket land kommer pizzaen fra?","Italia",["italia","italy"],["Hellas","Frankrike","USA"]],
    ["Hva heter Harry Potters ugle?","Hedwig",["hedwig","hedvig"],["Errol","Fawkes","Pigwidgeon"]],
    ["Hvilket land kommer bilmerket Toyota fra?","Japan",["japan"],["Kina","Sør-Korea","USA"]],
    ["Hva heter Norges lengste elv?","Glomma",["glomma","glåma"],["Lågen","Tana","Numedalslågen"]]
  ],
  num: [
    ["Hvilket år kom den første «Harry Potter»-boka?",1997,"årstall"],
    ["Hvilket år hadde filmen «Titanic» med Leonardo DiCaprio premiere?",1997,"årstall"],
    ["Hvor lang er jordas omkrets ved ekvator, omtrent?",40075,"km"],
    ["Hvor høyt er Eiffeltårnet, omtrent?",330,"meter"],
    ["Hvilket år åpnet den første McDonald's-restauranten i Norge?",1983,"årstall"],
    ["Hvilket år ble Berlinmuren bygget?",1961,"årstall"],
    ["Hvor mange år varte hundreårskrigen?",116,"år"],
    ["Hvor mange hjerter har en blekksprut?",3,"hjerter"],
    ["Hvor mange bøker er det i hovedserien om Harry Potter?",7,"bøker"],
    ["Hvor mange sekunder er det i et døgn?",86400,"sekunder"]
  ],
  vote: [
    "… ville vunnet Idol?",
    "… ville overlevd lengst i en zombiefilm?",
    "… kan flest sangtekster utenat?",
    "… ville blitt kjendis?",
    "… binger flest serier?",
    "… ville vært den første som dør i en skrekkfilm?",
    "… ville slått alle her i en quiz?",
    "… ville vært den beste Bond-skurken?",
    "… har den mest pinlige spillelista?",
    "… ville klart seg best i Robinsonekspedisjonen?"
  ],
  final: [
    ["Hvilket år gikk Sovjetunionen i oppløsning?",["1989","1991","1993","1985"],1],
    ["Hvem skrev romanen «1984»?",["Aldous Huxley","George Orwell","Ray Bradbury","H.G. Wells"],1],
    ["Hva heter hovedstaden i Australia?",["Sydney","Melbourne","Canberra","Perth"],2],
    ["Hvilket grunnstoff har kjemisk symbol Au?",["Sølv","Gull","Argon","Aluminium"],1],
    ["Hvilket år ble Ekofisk-feltet funnet i Nordsjøen?",["1959","1969","1975","1981"],1],
    ["Hvem ga ut albumet «Thriller» i 1982?",["Prince","Michael Jackson","Stevie Wonder","Lionel Richie"],1]
  ]
},

/* ======================= BAKERSTE BENK ======================= */
dum: {
  id: "dum", name: "Bakerste benk", icon: "🫏", lvl: "nivå", esel: true,
  desc: "Pinlig enkle spørsmål og noen lure feller. Feil svar gir eselører – den med flest blir kåret til klassens dummeste.",
  board: [
    {id:"hv1",tr:1,fag:"Hverdag"},{id:"dy1",tr:1,fag:"Dyr"},{id:"ta1",tr:1,fag:"Tall"},
    {id:"no2",tr:2,fag:"Norge"},{id:"ma2",tr:2,fag:"Mat"},{id:"kr2",tr:2,fag:"Kroppen"},
    {id:"hv3",tr:3,fag:"Hverdag"},{id:"dy3",tr:3,fag:"Dyr"},{id:"ta3",tr:3,fag:"Tall"},
    {id:"no4",tr:4,fag:"Norge"},{id:"ma4",tr:4,fag:"Mat"},{id:"kr4",tr:4,fag:"Kroppen"},
    {id:"fe5",tr:5,fag:"Lure feller"},{id:"or5",tr:5,fag:"Ord"},{id:"ve5",tr:5,fag:"Verden"}
  ],
  qb: {
    hv1:[["Hvor mange minutter er det i en halvtime?",["15","30","45","50"],1],["Hvilken dag kommer etter tirsdag?",["Mandag","Onsdag","Torsdag","Fredag"],1],["Hvor mange måneder er det i et år?",["10","11","12","13"],2],["Hvilken farge har et stoppskilt?",["Blått","Gult","Rødt","Grønt"],2]],
    dy1:[["Hva sier en ku?",["Mjau","Mø","Voff","Kvekk"],1],["Hvor mange bein har en hund?",["2","3","4","6"],2],["Hvilket dyr har snabel?",["Sjiraff","Elefant","Neshorn","Flodhest"],1],["Hva kalles en hundeunge?",["Kalv","Kattunge","Valp","Føll"],2]],
    ta1:[["Hva er 2 + 2?",["3","4","5","22"],1],["Hva er halvparten av 10?",["2","4","5","6"],2],["Hvor mange er et dusin?",["10","12","20","6"],1],["Hvilket tall er størst?",["99","101","98","100"],1]],
    no2:[["Hva heter Norges hovedstad?",["Bergen","Oslo","Trondheim","Stavanger"],1],["Hvilke farger har det norske flagget?",["Rødt, hvitt og blått","Blått og gult","Rødt og hvitt","Grønt, hvitt og rødt"],0],["Hvilken dato er grunnlovsdagen?",["1. mai","17. mai","24. desember","1. januar"],1],["Hva er Norges nest største by?",["Bergen","Trondheim","Stavanger","Kristiansand"],0]],
    ma2:[["Hva lager man pommes frites av?",["Ris","Poteter","Mais","Gulrøtter"],1],["Hvilken frukt er gul og bøyd?",["Eple","Banan","Pære","Kiwi"],1],["Hva er hovedingrediensen i guacamole?",["Avokado","Agurk","Erter","Spinat"],0],["Hva lages ost av?",["Melk","Mel","Egg","Vann"],0]],
    kr2:[["Hvor mange fingre har du på én hånd?",["4","5","6","10"],1],["Hvilket organ bruker vi til å tenke?",["Hjertet","Hjernen","Lungene","Magen"],1],["Hva bruker vi lungene til?",["Å puste","Å fordøye mat","Å se","Å høre"],0],["Hvor på kroppen sitter albuen?",["På beinet","På armen","På halsen","På ryggen"],1]],
    hv3:[["Hvor mange timer er det i et døgn?",["12","20","24","48"],2],["Hvilken årstid kommer etter vinter?",["Sommer","Høst","Vår","Vinter"],2],["Hvor mange sider har en terning?",["4","6","8","12"],1],["Hva er det motsatte av «varm»?",["Kald","Lunken","Het","Våt"],0]],
    dy3:[["Hvilket dyr er størst?",["Elefant","Blåhval","Sjiraff","Isbjørn"],1],["Hva spiser pandaen mest av?",["Bambus","Fisk","Honning","Gress"],0],["Hvilket av disse dyrene kan fly?",["Pingvin","Struts","Flaggermus","Kiwi"],2],["Hvor lever isbjørnen?",["I Antarktis","I Arktis","I Afrika","I Australia"],1]],
    ta3:[["Hva er 10 · 10?",["20","100","1000","110"],1],["Hvor mange nuller har en million?",["5","6","7","9"],1],["Hva er en fjerdedel av 100?",["20","25","40","50"],1],["Hvor mange sekunder er det i et minutt?",["30","60","100","120"],1]],
    no4:[["Hvilken av disse byene ligger lengst nord?",["Tromsø","Bodø","Trondheim","Ålesund"],0],["Hva heter Norges største øy, Svalbard ikke medregnet?",["Senja","Hinnøya","Sotra","Andøya"],1],["Hva kalles den norske folkedrakten?",["Kilt","Bunad","Dirndl","Kofte"],1],["Hvilken valuta bruker vi i Norge?",["Euro","Krone","Dollar","Pund"],1]],
    ma4:[["Hvilket kjøtt brukes i fårikål?",["Svinekjøtt","Fårekjøtt","Kylling","Reinsdyrkjøtt"],1],["Hva er brunost hovedsakelig laget av?",["Myse","Sjokolade","Karamell","Brød"],0],["Hvilket krydder gir karri den gule fargen?",["Paprika","Gurkemeie","Kanel","Pepper"],1],["Hva er tapas?",["Spanske småretter","Italiensk pasta","Fransk dessert","Meksikansk drink"],0]],
    kr4:[["Hva er kroppens største organ?",["Leveren","Huden","Hjernen","Lungene"],1],["Hvor mange tenner har et voksent menneske vanligvis, med visdomstenner?",["24","28","32","36"],2],["Hvilken blodtype kalles universalgiver?",["A positiv","AB positiv","O negativ","B negativ"],2],["Hvor sitter lårbeinet?",["I armen","I beinet","I ryggen","I hodet"],1]],
    fe5:[["Hvilken måned har 28 dager?",["Februar","Alle månedene","Ingen","Desember"],1],["Hvor mange dyr av hvert slag tok Moses med seg i arken?",["2","7","Ingen – det var Noah","1"],2],["Du løper forbi nummer 2 i et løp. Hvilken plass har du nå?",["1.","2.","3.","Sist"],1],["Hva veier mest: ett kilo fjær eller ett kilo stein?",["Stein","Fjær","Like mye","Kommer an på"],2]],
    or5:[["Hva er flertall av «bok»?",["Boker","Bøker","Bokene","Bøkker"],1],["Hvilket av disse ordene er feilstavet?",["Sjokolade","Kjøleskap","Skjelden","Hjemme"],2],["Hva betyr det å «ta beina på nakken»?",["Å strekke seg","Å løpe fort","Å gi opp","Å bli sint"],1],["Hva er det motsatte av «tidlig»?",["Seint","Fort","Snart","Ofte"],0]],
    ve5:[["Hvilket kontinent ligger Kina i?",["Afrika","Asia","Europa","Oseania"],1],["Hvilket hav er størst?",["Atlanterhavet","Stillehavet","Det indiske hav","Nordsjøen"],1],["Hva heter hovedstaden i Tyskland?",["München","Berlin","Hamburg","Frankfurt"],1],["I hvilket land ligger pyramidene i Giza?",["Mexico","Egypt","Marokko","Irak"],1]]
  },
  buzz: [
    ["Hvor mange dager er det i en uke?","7",["7"],["5","6","8"]],
    ["Hvilken farge har gresset?","Grønn",["grønn","grønt"],["Blå","Gul","Brun"]],
    ["Hva heter hovedstaden i Sverige?","Stockholm",["stockholm"],["Göteborg","Malmö","Uppsala"]],
    ["Hva er 5 + 5?","10",["10"],["9","11","55"]],
    ["Hvilket dyr sier «mjau»?","Katt",["katt","katten","pus","kattepus"],["Hund","Mus","Ku"]],
    ["Hva heter årets første måned?","Januar",["januar"],["Desember","Februar","Mars"]],
    ["Hva drikker kalver?","Melk",["melk","mjølk"],["Vann","Juice","Brus"]],
    ["Hvor mange hjul har en vanlig sykkel?","2",["2"],["3","4","1"]],
    ["I hvilken årstid er det vanligvis snø?","Vinter",["vinter","vinteren"],["Sommer","Høst","Vår"]],
    ["Hva heter planeten vi bor på?","Jorda",["jorda","jorden","jordkloden","tellus","earth"],["Mars","Månen","Venus"]],
    ["Hvilken farge får du hvis du blander rødt og hvitt?","Rosa",["rosa","lyserød","lyserødt"],["Lilla","Oransje","Brun"]],
    ["Hva er det motsatte av «opp»?","Ned",["ned"],["Ut","Inn","Bort"]],
    ["Hvor mange bein har en edderkopp?","8",["8"],["6","10","4"]],
    ["Hva lager biene i bikuben som vi spiser?","Honning",["honning","honing"],["Sirup","Melk","Syltetøy"]],
    ["Hvilket tall kommer etter 99?","100",["100","hundre","ett hundre","en hundre"],["98","1000","101"]],
    ["Hvor mange ører har et menneske?","2",["2"],["1","3","4"]]
  ],
  num: [
    ["Hvor mange dager er det i et vanlig år, ikke skuddår?",365,"dager"],
    ["Hvor mange timer er det i en uke?",168,"timer"],
    ["Hvor mange øre går det på en krone?",100,"øre"],
    ["Hvor mange ruter er det på et sjakkbrett?",64,"ruter"],
    ["Hvor mange kort er det i en vanlig kortstokk, uten jokere?",52,"kort"],
    ["Hvor mange minutter er det i en uke?",10080,"minutter"],
    ["Hvor mange uker er det i et år, omtrent?",52,"uker"],
    ["Hvor mange centimeter er det i en kilometer?",100000,"cm"],
    ["Hvor mange bein har 3 høner og 2 katter til sammen?",14,"bein"],
    ["Hvor mange sekunder er det i en halvtime?",1800,"sekunder"]
  ],
  vote: [
    "… ville gått seg vill i sin egen hjemby?",
    "… har sendt melding til feil person flest ganger?",
    "… går lettest på en aprilspøk?",
    "… glemmer oftest hvor bilen er parkert?",
    "… dytter på en dør det står «trekk» på?",
    "… har lettest for å si noe dumt?",
    "… ville klart å brenne vann?",
    "… ville tapt mot en femteklassing?",
    "… googler de rareste tingene?",
    "… ville glemt sin egen bursdag?"
  ],
  final: [
    ["Hvor mange ganger kan du trekke 10 fra 100?",["10 ganger","1 gang","9 ganger","Uendelig mange"],1],
    ["En bonde har 17 sauer. Alle unntatt 9 dør. Hvor mange er igjen?",["8","9","17","0"],1],
    ["Hva kommer først i et tordenvær?",["Torden","Lyn","Begge samtidig","Kommer an på"],1],
    ["Hvilket av disse landene hører ikke til Skandinavia i snever forstand?",["Norge","Sverige","Danmark","Finland"],3],
    ["Hvor mange måneder har 31 dager?",["5","6","7","8"],2],
    ["Det ligger tre epler på bordet, og du tar to. Hvor mange epler har du?",["1","2","3","5"],1]
  ]
},

/* ======================= JULEAVSLUTNINGEN ======================= */
jul: {
  id: "jul", name: "Juleavslutningen", icon: "🎄", lvl: "nivå", esel: false,
  desc: "Julefilmer, tradisjoner, julemat, julesanger og jul rundt om i verden.",
  board: [
    {id:"jn1",tr:1,fag:"Jul i Norge"},{id:"jm1",tr:1,fag:"Julemat"},{id:"jf1",tr:1,fag:"Julefilm"},
    {id:"js2",tr:2,fag:"Julemusikk"},{id:"jni2",tr:2,fag:"Nissen"},{id:"jv2",tr:2,fag:"Vinter"},
    {id:"jn3",tr:3,fag:"Jul i Norge"},{id:"jm3",tr:3,fag:"Julemat"},{id:"jf3",tr:3,fag:"Julefilm"},
    {id:"js4",tr:4,fag:"Julemusikk"},{id:"jw4",tr:4,fag:"Jul i verden"},{id:"jv4",tr:4,fag:"Vinter"},
    {id:"jn5",tr:5,fag:"Jul i Norge"},{id:"jf5",tr:5,fag:"Julefilm"},{id:"jw5",tr:5,fag:"Jul i verden"}
  ],
  qb: {
    jn1:[["Hvilken dato er julaften?",["23. desember","24. desember","25. desember","26. desember"],1],["Hvor mange adventssøndager er det før jul?",["3","4","5","6"],1],["Hva kalles 23. desember?",["Lillejulaften","Julaften","Første juledag","Romjul"],0],["Hva setter mange ut til nissen på julaften?",["Grøt","Melk og kjeks","Pepperkaker","Ribbe"],0]],
    jm1:[["Hva kalles julemiddagen av svineside med sprø svor?",["Pinnekjøtt","Ribbe","Lutefisk","Medisterkaker"],1],["Hva gjemmer man i riskremen for å vinne premie?",["En nøtt","En mandel","En rosin","En mynt"],1],["Hva bygger mange små hus av til jul?",["Sjokolade","Pepperkaker","Marsipan","Lefse"],1],["Hva er den tradisjonelle mandelpremien?",["En marsipangris","En sjokolade","En pakke","Et lodd"],0]],
    jf1:[["Hvilken julefilm handler om Askepott og tre magiske nøtter?",["Askepott","Tre nøtter til Askepott","Snøhvit","Frost"],1],["Hvilken farge har nesen til Rudolf?",["Svart","Rød","Blå","Gul"],1],["Hva heter den grønne skapningen som vil stjele julen?",["Shrek","Grinchen","Gremlin","Yoda"],1],["Hva heter gutten som blir glemt hjemme i «Alene hjemme»?",["Kevin","Kenny","Kyle","Kurt"],0]],
    js2:[["Hvilket land kommer «Stille Nacht» («Glade jul») fra?",["Tyskland","Østerrike","Sveits","Danmark"],1],["Hvem ga ut «All I Want for Christmas Is You» i 1994?",["Celine Dion","Mariah Carey","Whitney Houston","Madonna"],1],["Hvilken duo ga ut «Last Christmas» i 1984?",["Wham!","Pet Shop Boys","Eurythmics","Roxette"],0],["Hva heter den norske versjonen av sangen om reinsdyret med lysende nese?",["Rudolf er rød på nesen","Bjelleklang","Snømannen Kalle","Musevisa"],0]],
    jni2:[["Hvor bor julenissen, ifølge de fleste fortellinger?",["Sydpolen","Nordpolen","Grønland","Island"],1],["Hvilke dyr trekker sleden til julenissen?",["Hester","Reinsdyr","Hunder","Elger"],1],["Hva kalles nissen som passer på gården i norsk folketro?",["Gardsnissen","Huldra","Trollet","Draugen"],0],["Hvilken farge har julenissens drakt oftest?",["Grønn","Blå","Rød","Lilla"],2]],
    jv2:[["Ved hvilken temperatur fryser vann?",["0 °C","−10 °C","4 °C","10 °C"],0],["Hva kalles tiden i Nord-Norge når sola ikke kommer over horisonten?",["Midnattssol","Mørketid","Nordlys","Vintersolverv"],1],["Rundt hvilken dato er vintersolverv?",["1. desember","21. desember","31. desember","6. januar"],1],["Hva heter lyset som danser grønt på himmelen i nord?",["Nordlys","Stjerneskudd","Komet","Sydlys"],0]],
    jn3:[["Hva kalles dagene mellom jul og nyttår?",["Romjul","Advent","Faste","Midtjul"],0],["Hvilken by gir hvert år et juletre til Trafalgar Square i London?",["Bergen","Oslo","Trondheim","Stavanger"],1],["Hva gjør man når man «går julebukk»?",["Kler seg ut og går fra dør til dør","Baker pepperkaker","Hugger juletre","Synger i kirken"],0],["Hva er et julenek?",["Et kornnek satt ut til fuglene","En julekake","En julegave","En julesang"],0]],
    jm3:[["Hvilket kjøtt er pinnekjøtt laget av?",["Svinekjøtt","Lammekjøtt","Storfekjøtt","Reinsdyrkjøtt"],1],["Hvilken fisk lages lutefisk vanligvis av?",["Laks","Torsk","Sild","Makrell"],1],["Hva lager man riskrem av?",["Risgrøt og krem","Ris og egg","Ris og yoghurt","Ris og sjokolade"],0],["Hva betyr «sju slag»?",["Sju sorter julekaker","Sju julesanger","Sju gaver","Sju retter"],0]],
    jf3:[["Hvilket år kom «Tre nøtter til Askepott»?",["1965","1973","1981","1990"],1],["Hvem spilte Kevin i «Alene hjemme» fra 1990?",["Macaulay Culkin","Elijah Wood","Haley Joel Osment","Jonathan Taylor Thomas"],0],["Hvilke land laget «Tre nøtter til Askepott» sammen?",["Tsjekkoslovakia og Øst-Tyskland","Norge og Sverige","Polen og Ungarn","Østerrike og Sveits"],0],["I hvilken julefilm spiller Will Ferrell en alv?",["Elf","Jingle All the Way","The Santa Clause","Love Actually"],0]],
    js4:[["Hvilket år ble «Stille Nacht» fremført for første gang?",["1718","1818","1918","1868"],1],["Hvem sto bak «Do They Know It's Christmas?» i 1984?",["Band Aid","USA for Africa","Live Aid","Wham!"],0],["Hvilket instrument hører vi i «Bjelleklang» («Jingle Bells»)?",["Bjeller","Trommer","Fiolin","Fløyte"],0],["Hvem ga ut julealbumet «Christmas» i 2011?",["Michael Bublé","Josh Groban","Justin Bieber","Robbie Williams"],0]],
    jw4:[["I hvilket land er KFC blitt en juletradisjon?",["Japan","Kina","Sør-Korea","Thailand"],0],["Hva heter julenissen i Storbritannia?",["Father Christmas","Papá Noel","Ded Moroz","Sinterklaas"],0],["I hvilket land kommer Sinterklaas med båt fra Spania?",["Belgia","Nederland","Tyskland","Danmark"],1],["Hvilken dato feirer de fleste ortodokse kristne i Russland jul?",["25. desember","6. januar","7. januar","1. januar"],2]],
    jv4:[["Hvilken fugl finner man i Antarktis, men ikke i Arktis?",["Pingvin","Lunde","Måke","Ørn"],0],["Hvor mange armer har et snøkrystall vanligvis?",["4","5","6","8"],2],["Hvilken sport går ut på å feie isen foran en stein?",["Curling","Bandy","Ishockey","Kunstløp"],0],["Hvilken by arrangerte vinter-OL i 1952?",["Oslo","Lillehammer","Trondheim","Bergen"],0]],
    jn5:[["Hva feires 13. desember?",["Luciadagen","Sankthans","Mikkelsmess","Tjuendedag jul"],0],["Hva kalles 13. januar, når julen tradisjonelt avsluttes?",["Tjuendedag jul","Hellige tre kongers dag","Romjul","Kyndelsmesse"],0],["Hva kalles det når kirkeklokkene ringer på julaften ettermiddag?",["Å ringe julen inn","Å ringe året ut","Klokkespill","Angelus"],0],["Hva betyr ordet «advent»?",["Ankomst","Venting","Lys","Fred"],0]],
    jf5:[["Hvem spilte Grinchen i filmen fra 2000?",["Jim Carrey","Eddie Murphy","Robin Williams","Mike Myers"],0],["Hvilken julefilm fra 2003 har Hugh Grant som britisk statsminister?",["Love Actually","The Holiday","Notting Hill","Bridget Jones"],0],["Hva heter den animerte filmen fra 1982 om en snømann som flyr?",["Snømannen","Frost","Polarekspressen","Snøhvit"],0],["Hva slags fest pågår når terroristene slår til i «Die Hard» (1988)?",["En julefest","Et bryllup","En bursdag","Nyttårsaften"],0]],
    jw5:[["I hvilket land oppsto tradisjonen med pyntet juletre?",["Tyskland","Norge","England","USA"],0],["Hvilken helgen er julenissen inspirert av?",["Sankt Nikolas","Sankt Peter","Sankt Olav","Sankt Patrick"],0],["Hva heter julenissen i Frankrike?",["Père Noël","Papá Noel","Babbo Natale","Weihnachtsmann"],0],["I hvilket land er «Kalle Anka» på TV klokka 15 en fast juleaftentradisjon?",["Sverige","Danmark","Finland","Island"],0]]
  },
  buzz: [
    ["Hvem er sjefen til Rudolf?","Julenissen",["julenissen","nissen","julenisse","santa","santa claus"],["Grinchen","Frosty","Kevin"]],
    ["Hvor mange lys er det i en adventsstake?","4",["4"],["3","5","7"]],
    ["Hvilken dato er første juledag?","25. desember",["25","25 desember","tjuefemte","femogtjuende"],["24. desember","26. desember","23. desember"]],
    ["Hva kalles den norske julegrøten laget av ris?","Risengrynsgrøt",["risengrynsgrøt","risgrøt","grøt","risengrøt"],["Havregrøt","Rømmegrøt","Byggrynsgrøt"]],
    ["Hva heter den grønne figuren som hater jul?","Grinchen",["grinchen","grinch"],["Shrek","Yoda","Hulken"]],
    ["Hvilken frukt pynter man ofte med nellikspiker til jul?","Appelsin",["appelsin","appelsiner","appelsinen"],["Eple","Sitron","Pære"]],
    ["Hva kalles 31. desember?","Nyttårsaften",["nyttårsaften","nyttårsafta","nyttår"],["Lillejulaften","Romjul","Julaften"]],
    ["Hvilken farge har bærene på kristtorn?","Rød",["rød","røde","rødt"],["Hvit","Blå","Svart"]],
    ["Hva kalles stjerna på toppen av juletreet ofte?","Betlehemsstjernen",["betlehemsstjernen","betlehemstjernen","betlehem","julestjerne","julestjernen"],["Nordstjerna","Polarstjerna","Morgenstjerna"]],
    ["Hva slags dyr er Rudolf?","Reinsdyr",["reinsdyr","rein","reinsdyret"],["Elg","Hjort","Hest"]],
    ["I hvilken by ble Jesus født, ifølge Bibelen?","Betlehem",["betlehem","bethlehem"],["Nasaret","Jerusalem","Jeriko"]],
    ["Hva heter snømannen i Disney-filmen «Frost»?","Olaf",["olaf","olav"],["Sven","Kristoffer","Hans"]],
    ["Hvor mange vise menn kom med gaver, ifølge tradisjonen?","3",["3"],["2","4","12"]],
    ["Hva legger man under juletreet?","Gaver",["gaver","pakker","julegaver","presanger"],["Sko","Grøt","Lys"]],
    ["I hvilken måned er det jul?","Desember",["desember"],["November","Januar","Oktober"]],
    ["Hva heter 26. desember?","Andre juledag",["andre juledag","2 juledag","annen juledag"],["Første juledag","Romjul","Lillejulaften"]]
  ],
  num: [
    ["Hvor mange dager er det fra 1. desember til og med julaften?",24,"dager"],
    ["Hvilket år kom filmen «Alene hjemme»?",1990,"årstall"],
    ["Hvor mange reinsdyr trekker julenissens slede, Rudolf medregnet?",9,"reinsdyr"],
    ["Hvor mange gaver får man til sammen i «The Twelve Days of Christmas»?",364,"gaver"],
    ["Hvor mange dager er det fra julaften til nyttårsaften?",7,"dager"],
    ["Hvor mange sorter julekaker skal man ha, ifølge tradisjonen?",7,"sorter"],
    ["Hvor mange timer er sola oppe i Oslo på vintersolverv, omtrent?",6,"timer"],
    ["Hvor høyt er juletreet fra Oslo på Trafalgar Square vanligvis, omtrent?",20,"meter"],
    ["Hvilket år kom filmen «Love Actually»?",2003,"årstall"],
    ["Du tenner lys i adventsstaken alle fire søndagene (1, så 2, så 3, så 4). Hvor mange lys har du tent til sammen?",10,"lys"]
  ],
  vote: [
    "… spiser mest ribbe?",
    "… river opp gavene sine først?",
    "… ville gitt den dårligste julegaven?",
    "… sover lengst på første juledag?",
    "… pynter mest til jul?",
    "… ville vært den beste julenissen?",
    "… synger høyest på julesangene?",
    "… har sett «Tre nøtter til Askepott» flest ganger?",
    "… stjeler marsipangrisen?",
    "… spiller julemusikk allerede i oktober?"
  ],
  final: [
    ["Hva heter de tre vise menn, ifølge tradisjonen?",["Kaspar, Melkior og Baltasar","Peter, Paulus og Johannes","Josef, Jakob og Juda","Mikael, Gabriel og Rafael"],0],
    ["Hvilket land kommer adventskransen opprinnelig fra?",["Tyskland","Sverige","Danmark","Italia"],0],
    ["Hvilket år tegnet Haddon Sundblom julenissen for Coca-Cola første gang?",["1911","1931","1951","1971"],1],
    ["Hvilken finsk by kaller seg julenissens offisielle hjemby?",["Rovaniemi","Helsingfors","Tammerfors","Oulu"],0],
    ["Hvilken dato er Hellige tre kongers dag?",["1. januar","6. januar","13. januar","24. desember"],1],
    ["Hvilken helgen feires på luciadagen 13. desember?",["Sankta Lucia","Sankta Birgitta","Sankta Maria","Sankta Sunniva"],0]
  ]
}

};

/* ======================= SLØYD (rekkefølge) og FORMING (koble sammen) =======================
 * order: [oppgave, [[tekst, verdi som vises i fasit], ... 4 i RIKTIG rekkefølge], "start-etikett", "slutt-etikett"]
 * match: [oppgave, [[bilde/tekst, svar], ... 4 par]]   – "flag:xx" tegnes som flagg (no, se, dk, fi, is, it, fr, ie, be, de, nl, at, hu)
 * Nye oppgaver legges til på slutten av listene.
 */
(function(P){
P.orig.order=[
 ["Sorter planetene fra nærmest til lengst unna sola",[["Merkur","ca. 58 mill. km"],["Venus","ca. 108 mill. km"],["Jorda","ca. 150 mill. km"],["Mars","ca. 228 mill. km"]],"Nærmest","Lengst unna"],
 ["Sorter dyrene fra minst til størst",[["Mus",""],["Katt",""],["Hest",""],["Elefant",""]],"Minst","Størst"],
 ["Sorter tallene fra minst til størst",[["0,25","0,25"],["1/2","0,5"],["0,7","0,7"],["3/4","0,75"]],"Minst","Størst"],
 ["Sorter månedene i riktig rekkefølge",[["Mars","3."],["Juni","6."],["September","9."],["November","11."]],"Først i året","Sist i året"],
 ["Sorter hendelsene i Norges historie",[["Vikingtiden","ca. 800–1066"],["Grunnloven","1814"],["Unionsoppløsningen","1905"],["OL på Lillehammer","1994"]],"Eldst","Nyest"],
 ["Sorter lengdemålene fra minst til størst",[["Millimeter",""],["Centimeter",""],["Desimeter",""],["Meter",""]],"Minst","Størst"],
 ["Sorter livet til en sommerfugl",[["Egg",""],["Larve",""],["Puppe",""],["Sommerfugl",""]],"Først","Sist"],
 ["Sorter fjellene fra lavest til høyest",[["Gaustatoppen","1883 m"],["Snøhetta","2286 m"],["Glittertind","ca. 2460 m"],["Galdhøpiggen","2469 m"]],"Lavest","Høyest"]
];
P.orig.match=[
 ["Koble flagget til landet",[["flag:no","Norge"],["flag:se","Sverige"],["flag:dk","Danmark"],["flag:fi","Finland"]]],
 ["Koble dyret til lyden",[["🐄","Mø"],["🐑","Bæ"],["🐸","Kvekk"],["🐓","Kykeliky"]]],
 ["Koble dyret til ungen",[["🐄","Kalv"],["🐴","Føll"],["🐶","Valp"],["🐑","Lam"]]],
 ["Koble landet til hovedstaden",[["Frankrike","Paris"],["Spania","Madrid"],["Italia","Roma"],["Tyskland","Berlin"]]],
 ["Koble formen til antall hjørner",[["Trekant","3"],["Firkant","4"],["Femkant","5"],["Sekskant","6"]]],
 ["Koble blandingen til fargen",[["Blå + gul","Grønn"],["Rød + gul","Oransje"],["Rød + blå","Lilla"],["Rød + hvit","Rosa"]]],
 ["Koble instrumentet til gruppen",[["🎻","Strykeinstrument"],["🎺","Messinginstrument"],["🥁","Slagverk"],["🎹","Tangentinstrument"]]],
 ["Koble flagget til landet",[["flag:it","Italia"],["flag:fr","Frankrike"],["flag:de","Tyskland"],["flag:nl","Nederland"]]]
];

P.quiz.order=[
 ["Sorter filmene etter premiereår",[["Jurassic Park","1993"],["Titanic","1997"],["Avatar","2009"],["Frost","2013"]],"Eldst","Nyest"],
 ["Sorter hendelsene fra eldst til nyest",[["Titanic synker","1912"],["Månelandingen","1969"],["Berlinmuren faller","1989"],["Første iPhone","2007"]],"Eldst","Nyest"],
 ["Sorter Harry Potter-bøkene",[["De vises stein","Bok 1"],["Mysteriekammeret","Bok 2"],["Fangen fra Azkaban","Bok 3"],["Ildbegeret","Bok 4"]],"Først","Sist"],
 ["Sorter spillkonsollene etter lanseringsår",[["Game Boy","1989"],["PlayStation","1994"],["Xbox","2001"],["Wii","2006"]],"Eldst","Nyest"],
 ["Sorter tjenestene etter lanseringsår",[["Facebook","2004"],["YouTube","2005"],["Instagram","2010"],["TikTok","2016–17"]],"Eldst","Nyest"],
 ["Sorter landene etter folketall",[["Island","ca. 0,4 mill."],["Norge","ca. 5,6 mill."],["Sverige","ca. 10,5 mill."],["Tyskland","ca. 84 mill."]],"Færrest","Flest"],
 ["Sorter hendelsene fra eldst til nyest",[["Pyramidene i Giza bygges","ca. 2500 f.Kr."],["Vest-Romerriket faller","476"],["Columbus når Amerika","1492"],["Den franske revolusjon","1789"]],"Eldst","Nyest"],
 ["Sorter Star Wars-filmene etter premiere",[["Star Wars (Episode IV)","1977"],["Imperiet slår tilbake","1980"],["Jediridderens retur","1983"],["Den usynlige trusselen","1999"]],"Eldst","Nyest"]
];
P.quiz.match=[
 ["Koble artisten til landet",[["ABBA","Sverige"],["a-ha","Norge"],["U2","Irland"],["Daft Punk","Frankrike"]]],
 ["Koble skuespilleren til rollen",[["Daniel Radcliffe","Harry Potter"],["Johnny Depp","Jack Sparrow"],["Keanu Reeves","Neo"],["Harrison Ford","Indiana Jones"]]],
 ["Koble flagget til landet",[["flag:ie","Irland"],["flag:be","Belgia"],["flag:at","Østerrike"],["flag:hu","Ungarn"]]],
 ["Koble utstyret til sporten",[["🏸","Badminton"],["🥌","Curling"],["🏓","Bordtennis"],["🏒","Ishockey"]]],
 ["Koble landemerket til byen",[["Colosseum","Roma"],["Eiffeltårnet","Paris"],["Frihetsgudinnen","New York"],["Big Ben","London"]]],
 ["Koble bandet til vokalisten",[["Queen","Freddie Mercury"],["Nirvana","Kurt Cobain"],["The Rolling Stones","Mick Jagger"],["U2","Bono"]]],
 ["Koble valutaen til landet",[["Yen","Japan"],["Pund","Storbritannia"],["Rubel","Russland"],["Rupi","India"]]],
 ["Koble maten til landet",[["🍣","Japan"],["🌮","Mexico"],["🍕","Italia"],["🥐","Frankrike"]]]
];

P.dum.order=[
 ["Sorter dyrene fra minst til størst",[["Maur",""],["Hamster",""],["Hund",""],["Hest",""]],"Minst","Størst"],
 ["Sorter dagene i uka",[["Mandag",""],["Onsdag",""],["Fredag",""],["Søndag",""]],"Først","Sist"],
 ["Sorter fra kaldest til varmest",[["Fryser","ca. −18 °C"],["Kjøleskap","ca. 4 °C"],["Badevann","ca. 38 °C"],["Kokende vann","100 °C"]],"Kaldest","Varmest"],
 ["Sorter tallene fra minst til størst",[["−5",""],["0",""],["3",""],["12",""]],"Minst","Størst"],
 ["Sorter pengene fra minst til mest verdt",[["1-krone",""],["5-krone",""],["20-krone",""],["50-lapp",""]],"Minst","Mest"],
 ["Sorter årstidene, start med våren",[["Vår",""],["Sommer",""],["Høst",""],["Vinter",""]],"Først","Sist"],
 ["Sorter fra lettest til tyngst",[["Fjær",""],["Eple",""],["Bowlingkule",""],["Bil",""]],"Lettest","Tyngst"],
 ["Sorter fra kortest til lengst tid",[["Sekund",""],["Minutt",""],["Time",""],["Døgn",""]],"Kortest","Lengst"]
];
P.dum.match=[
 ["Koble dyret til navnet",[["🐧","Pingvin"],["🦒","Sjiraff"],["🐢","Skilpadde"],["🦔","Pinnsvin"]]],
 ["Koble frukten til fargen",[["🍌","Gul"],["🍓","Rød"],["🍊","Oransje"],["🫐","Blå"]]],
 ["Koble tingen til hva den brukes til",[["🔨","Slå inn spiker"],["✂️","Klippe papir"],["🔑","Låse opp døra"],["🧹","Feie gulvet"]]],
 ["Koble kroppsdelen til sansen",[["👁️","Syn"],["👂","Hørsel"],["👃","Lukt"],["👅","Smak"]]],
 ["Koble symbolet til været",[["☀️","Sol"],["🌧️","Regn"],["❄️","Snø"],["⚡","Lyn"]]],
 ["Koble yrket til arbeidsplassen",[["Lege","Sykehus"],["Lærer","Skole"],["Kokk","Kjøkken"],["Pilot","Fly"]]],
 ["Koble ordet til det motsatte",[["Stor","Liten"],["Varm","Kald"],["Opp","Ned"],["Lys","Mørk"]]],
 ["Koble kjøretøyet til hvor det kjører",[["🚂","Skinner"],["⛵","Sjøen"],["✈️","Lufta"],["🚗","Veien"]]]
];

P.jul.order=[
 ["Sorter julefilmene etter premiereår",[["Tre nøtter til Askepott","1973"],["Alene hjemme","1990"],["Grinchen (Jim Carrey)","2000"],["Love Actually","2003"]],"Eldst","Nyest"],
 ["Sorter dagene i jula",[["Lillejulaften","23. des"],["Julaften","24. des"],["Første juledag","25. des"],["Nyttårsaften","31. des"]],"Først","Sist"],
 ["Sorter merkedagene gjennom vinteren",[["Første søndag i advent","sent nov./tidlig des."],["Luciadagen","13. des"],["Julaften","24. des"],["Hellige tre kongers dag","6. jan"]],"Først","Sist"],
 ["Sorter julesangene fra eldst til nyest",[["«Stille Nacht»","1818"],["«Jingle Bells»","1857"],["«Last Christmas»","1984"],["«All I Want for Christmas Is You»","1994"]],"Eldst","Nyest"],
 ["Sorter pepperkakebakingen",[["Lage deigen",""],["La deigen hvile kaldt",""],["Kjevle ut",""],["Stikke ut figurer",""]],"Først","Sist"],
 ["Sorter julefilmene etter premiereår",[["Snømannen","1982"],["Die Hard","1988"],["Elf","2003"],["Frost","2013"]],"Eldst","Nyest"],
 ["Sorter fra varmest til kaldest",[["Pepperkaker i ovnen","ca. 200 °C"],["Gløgg","ca. 70 °C"],["Stua","ca. 21 °C"],["Snømannen","under 0 °C"]],"Varmest","Kaldest"],
 ["Sorter fra færrest til flest",[["Vise menn","3"],["Lys i adventsstaken","4"],["Sorter julekaker","7"],["Reinsdyr foran sleden, med Rudolf","9"]],"Færrest","Flest"]
];
P.jul.match=[
 ["Koble julenissen til landet",[["Father Christmas","Storbritannia"],["Père Noël","Frankrike"],["Babbo Natale","Italia"],["Weihnachtsmann","Tyskland"]]],
 ["Koble julematen til hva den er laget av",[["Pinnekjøtt","Lam eller sau"],["Ribbe","Svin"],["Lutefisk","Torsk"],["Riskrem","Ris og krem"]]],
 ["Koble figuren til filmen",[["Kevin","Alene hjemme"],["Olaf","Frost"],["Buddy","Elf"],["John McClane","Die Hard"]]],
 ["Koble symbolet til navnet",[["🎄","Juletre"],["⭐","Stjerne"],["🕯️","Lys"],["🔔","Klokke"]]],
 ["Koble datoen til dagen",[["13. desember","Luciadagen"],["24. desember","Julaften"],["26. desember","Andre juledag"],["6. januar","Hellige tre kongers dag"]]],
 ["Koble artisten til julesangen",[["Mariah Carey","All I Want for Christmas Is You"],["Wham!","Last Christmas"],["Band Aid","Do They Know It's Christmas?"],["Bing Crosby","White Christmas"]]],
 ["Koble vinterdyret til navnet",[["🦌","Reinsdyr"],["🐧","Pingvin"],["🦊","Rev"],["🦉","Ugle"]]],
 ["Koble flagget til landet",[["flag:is","Island"],["flag:no","Norge"],["flag:dk","Danmark"],["flag:se","Sverige"]]]
];
})(window.PACKS);

/* ======================= DRAMA og PRISUTDELING (felles for alle pakker) =======================
 * hot:    Varm stol – [spørsmål med {n} for navnet, alternativ A, alternativ B]
 * duel:   Duell – «Hvem av {a} og {b} …»-slutten
 * match:  Match – spørsmål der alle velger én person
 * awards: Klasseprisene – [ikon, prisnavn]
 * En pakke kan ha egne lister i P.<pakke>.drama = {hot:[…], duel:[…], …}; ellers brukes disse.
 */
window.DRAMA = {
  hot: [
    ["Hva ville {n} valgt?","Hytta på fjellet","Syden"],
    ["Hva ville {n} heller gjort en fredagskveld?","Gått på fest","Sofa og serie"],
    ["Hva er {n} mest?","A-menneske","B-menneske"],
    ["Hva ville {n} valgt?","Pizza","Taco"],
    ["Hva ville {n} heller gjort?","Hoppet i fallskjerm","Svømt med haier"],
    ["Hva ville {n} valgt til julemiddag?","Ribbe","Pinnekjøtt"],
    ["Når pakker {n} kofferten?","Kvelden før","En uke i forveien"],
    ["Hva ville {n} valgt?","Kino","Konsert"],
    ["Hva ville {n} heller vært?","Superrik","Superkjendis"],
    ["Hva klarer {n} seg lettest uten i en måned?","Mobilen","Kaffe"],
    ["Hva ville {n} valgt?","Hund","Katt"],
    ["Når kjøper {n} julegaver?","I god tid","På lillejulaften"]
  ],
  duel: [
    "… ville vunnet en dansekonkurranse?",
    "… ville overlevd lengst på en øde øy?",
    "… ville blitt best som programleder?",
    "… ville kommet for sent til sitt eget bryllup?",
    "… ville vunnet en spisekonkurranse?",
    "… har mest konkurranseinstinkt?",
    "… ville klart seg best i Farmen?",
    "… tar flest selfies på ferie?",
    "… synger best i dusjen?",
    "… ville vært den beste læreren?",
    "… ville gått seg vill på IKEA?",
    "… ville vunnet Skal vi danse?"
  ],
  match: [
    "Hvem vil du dele rom med på klassetur?",
    "Hvem vil du ha som makker i et escape room?",
    "Hvem vil du sitte ved siden av på en langflytur?",
    "Hvem vil du ha med deg på en øde øy?",
    "Hvem ringer du hvis du trenger skyss klokka tre om natta?",
    "Hvem vil du ha på laget ditt i en quiz?",
    "Hvem vil du lage julemiddag sammen med?",
    "Hvem vil du dra på roadtrip med?"
  ],
  awards: [
    ["🤡","Klassens klovn"],
    ["🎤","Mest sannsynlig å bli kjendis"],
    ["☀️","Klassens solstråle"],
    ["⏰","Kommer mest sannsynlig for sent"],
    ["🧠","Klassens professor"],
    ["🕺","Festens midtpunkt"],
    ["🤝","Den alle kan stole på"],
    ["🎄","Mest juleglad"]
  ]
};

/* «Hvem i klassen …?» til Klassefesten (voksen og blandet) */
window.DRAMA.who = [
  "… ville vunnet Farmen kjendis?",
  "… har flest ubesvarte meldinger på mobilen?",
  "… ville blitt statsminister?",
  "… danser først på julebordet?",
  "… har den beste latteren?",
  "… ville glemt passet på vei til flyplassen?",
  "… er mest sannsynlig å flytte til utlandet?",
  "… ville overlevd lengst i en skrekkfilm?",
  "… har flest apper på mobilen?",
  "… ville vunnet en karaokekonkurranse?",
  "… kommer til å bli rikest?",
  "… sier «bare fem minutter til» oftest?"
];

/* ---- Klassefesten: flere spørsmål (lagt til på slutten, så minnet over brukte holder) ---- */
window.DRAMA.hot.push(
  ["Hva ville {n} valgt?","Strand","Storby"],
  ["Hva gjør {n} først om morgenen?","Sjekker mobilen","Kaffe først"],
  ["Hva ville {n} heller gjort?","Sunget karaoke","Holdt en tale"],
  ["Hva ville {n} valgt på kino?","Skrekkfilm","Romantisk komedie"],
  ["Hvordan er {n} i trafikken?","Tålmodig","Litt utålmodig"],
  ["Hva ville {n} heller levd uten?","Sjokolade","Chips"],
  ["Hva er {n}s drømmeferie?","Fjellet med hytte og bål","All inclusive i varmen"],
  ["Hva ville {n} valgt?","Vinne i Lotto","Finne drømmejobben"],
  ["Hvordan svarer {n} på telefonen fra ukjent nummer?","Svarer alltid","Lar det ringe"],
  ["Hva ville {n} heller gjort på en fridag?","Trent","Sovet lenge"],
  ["Hva ville {n} valgt?","Te","Kaffe"],
  ["Hva ville {n} heller vært med i?","Farmen","Skal vi danse"],
  ["Hvordan handler {n} klær?","På nett","I butikken"],
  ["Hva ville {n} valgt?","Bok","Podkast"],
  ["Hvem er {n} på fest?","Danser hele kvelden","Prater på kjøkkenet"],
  ["Hva ville {n} heller gjort?","Bodd i Oslo","Bodd på landet"],
  ["Hva ville {n} valgt?","Sommer","Vinter"],
  ["Hvordan er {n} med planlegging?","Har alt i kalenderen","Tar det på sparket"]
);
window.DRAMA.duel.push(
  "… ville vunnet Farmen?",
  "… ville blitt best som reality-deltaker?",
  "… ville klart seg best uten mobil i en uke?",
  "… ville vunnet en debatt?",
  "… ville bakt den fineste kaka?",
  "… ville vært best som kaptein på et fotballag?",
  "… ville vunnet en sjakkturnering?",
  "… er best til å holde på en hemmelighet?",
  "… ville klart seg best på Robinson?",
  "… ville laget den beste spillelista til en fest?",
  "… ville vunnet en rap-battle?",
  "… ville vært best som turguide?",
  "… ville klart å selge is til en eskimo?",
  "… ville vunnet Mesternes mester?",
  "… lager den beste tacoen?",
  "… ville vært best som standup-komiker?",
  "… ville rømt først fra et hjemsøkt hus?",
  "… ville vunnet en armbryting?"
);
window.DRAMA.match.push(
  "Hvem vil du ha med deg på en spontan helgetur?",
  "Hvem vil du dele en pizza med?",
  "Hvem vil du ha som nabo?",
  "Hvem vil du ha med deg på Skal vi danse?",
  "Hvem vil du starte bedrift med?",
  "Hvem vil du se en skrekkfilm sammen med?",
  "Hvem vil du ha som makker i en quiz på puben?",
  "Hvem vil du ha med på en fjelltur?"
);
window.DRAMA.who.push(
  "… ville blitt kjent på TikTok?",
  "… har flest bilder på mobilen?",
  "… ville sovnet først på en kinofilm?",
  "… ville blitt beste programleder på TV?",
  "… ville vunnet Lotto og holdt det hemmelig?",
  "… kommer til å skrive en bok?",
  "… ville kjøpt en gård på landet?",
  "… er mest konkurranseinnstilt?",
  "… ville overlevd en zombieapokalypse?",
  "… har flest ubrukte treningskort?",
  "… ville blitt beste sjef?",
  "… tar flest bilder av maten sin?",
  "… ville vunnet Hvem kan slå Aamodt?",
  "… ville gått seg bort på en fjelltur?",
  "… er mest sannsynlig å adoptere tre katter?",
  "… ville stått på scenen i Melodi Grand Prix?",
  "… svarer raskest på meldinger?",
  "… ville sagt ja til å hoppe i strikk?"
);
window.DRAMA.awards.push(
  ["😂","Beste latter"],
  ["📱","Mest på mobilen"],
  ["🧘","Roligste sjel"],
  ["🗣️","Beste historieforteller"],
  ["🍕","Klassens matelsker"],
  ["🏆","Mest konkurranseinnstilt"],
  ["💡","Beste ideer"],
  ["🎨","Mest kreativ"]
);
/* «Hvor mange av oss …?» – alle svarer om seg selv og gjetter hvor mange som sa ja */
window.DRAMA.howmany = [
  "har vært i Thailand?",
  "har sovnet på kino?",
  "har sendt melding til feil person?",
  "har møtt en kjendis?",
  "har vært på TV?",
  "har grått av en film i år?",
  "kan stå på hendene?",
  "har vært på Roskilde?",
  "har sunget karaoke?",
  "har glemt bursdagen til en venn?",
  "har badet i sjøen i desember?",
  "har bodd i utlandet?",
  "har lest en hel bok i år?",
  "har tatt en selfie i dag?",
  "har vunnet noe i et lotteri?",
  "har gått seg vill i en by?",
  "kan sjonglere?",
  "har vært på konsert i år?",
  "har låst seg ute?",
  "har blitt kjent igjen på gata av en fremmed?",
  "har spist sushi denne måneden?",
  "har pakket julegavene allerede?",
  "har en sang de alltid synger i dusjen?",
  "har vært på hyttetur i år?"
];

/* ---- 🎓 Tilbake til 10B: ungdomsskolen (8.–10. trinn, brettet viser 6.–10. trinn) ---- */
window.PACKS.ung = {
  id: "ung", name: "Tilbake til 10B", icon: "🎓", lvl: "trinn", lvlBase: 5, cls: "10B", esel: false,
  desc: "Pensum fra 6. til 10. trinn. Er dere smartere enn en tiendeklassing?",
  board: [
    {id:"um6",tr:1,fag:"Matte"},{id:"un6",tr:1,fag:"Norsk"},{id:"ue6",tr:1,fag:"Engelsk"},
    {id:"unf7",tr:2,fag:"Naturfag"},{id:"ug7",tr:2,fag:"Geografi"},{id:"umu7",tr:2,fag:"Musikk"},
    {id:"um8",tr:3,fag:"Matte"},{id:"uh8",tr:3,fag:"Historie"},{id:"uk8",tr:3,fag:"KRLE"},
    {id:"un9",tr:4,fag:"Norsk"},{id:"unf9",tr:4,fag:"Naturfag"},{id:"ue9",tr:4,fag:"Engelsk"},
    {id:"us10",tr:5,fag:"Samfunnsfag"},{id:"um10",tr:5,fag:"Matte"},{id:"unf10",tr:5,fag:"Naturfag"}
  ],
  qb: {
    um6: [
      ["Hva er 25 % av 80?",["15","20","25","40"],1],
      ["Hva er 3/4 skrevet som desimaltall?",["0,34","0,75","0,8","1,33"],1],
      ["Hva er omkretsen av et kvadrat med sider på 6 cm?",["12 cm","24 cm","36 cm","18 cm"],1],
      ["Hva er 7 · 8?",["54","56","58","64"],1]
    ],
    un6: [
      ["Hva er et substantiv?",["Navnet på en ting, et dyr eller en person","Et ord som beskriver noe","Et handlingsord","Et bindeord"],0],
      ["Hva er flertall av «mus»?",["Muser","Mus","Musser","Myser"],1],
      ["Hvilket ord er et adjektiv?",["Løpe","Rask","Bord","Og"],1],
      ["Hva kaller vi ord med motsatt betydning, som «varm» og «kald»?",["Synonymer","Antonymer","Homonymer","Pronomen"],1]
    ],
    ue6: [
      ["Hva er preteritum av «go»?",["goed","went","gone","going"],1],
      ["Hva betyr «Wednesday»?",["Tirsdag","Onsdag","Torsdag","Fredag"],1],
      ["Hva heter «bibliotek» på engelsk?",["Bookstore","Library","Liberty","Labrary"],1],
      ["Hva er flertall av «child»?",["Childs","Children","Childes","Childrens"],1]
    ],
    unf7: [
      ["Hva kalles prosessen der planter lager næring ved hjelp av sollys?",["Respirasjon","Fotosyntese","Fordøyelse","Fordampning"],1],
      ["Hvilken gass tar plantene opp fra lufta i fotosyntesen?",["Oksygen","Karbondioksid","Nitrogen","Helium"],1],
      ["Ved hvor mange grader koker vann ved havnivå?",["90 °C","100 °C","110 °C","120 °C"],1],
      ["Hva er kroppens største organ?",["Leveren","Huden","Lungene","Hjernen"],1]
    ],
    ug7: [
      ["Hvilket er verdens største hav?",["Atlanterhavet","Stillehavet","Indiahavet","Nordishavet"],1],
      ["Hvilken verdensdel ligger Egypt i?",["Asia","Afrika","Europa","Sør-Amerika"],1],
      ["Hva heter Norges lengste elv?",["Glomma","Numedalslågen","Tana","Otra"],0],
      ["Hvilket nordisk land har flest innbyggere?",["Norge","Sverige","Danmark","Finland"],1]
    ],
    umu7: [
      ["Hvor mange linjer har et notesystem?",["4","5","6","7"],1],
      ["Hvem komponerte «I Dovregubbens hall»?",["Ole Bull","Edvard Grieg","Johan Halvorsen","Christian Sinding"],1],
      ["Hvor mange tangenter har et vanlig piano?",["66","76","88","96"],2],
      ["Hvor mange strenger har en vanlig gitar?",["4","5","6","8"],2]
    ],
    um8: [
      ["Hva er kvadratroten av 144?",["11","12","13","14"],1],
      ["Løs likningen: 2x + 4 = 14",["x = 4","x = 5","x = 7","x = 9"],1],
      ["Hvor mange grader er vinkelsummen i en trekant?",["90°","180°","270°","360°"],1],
      ["Hva er 2³?",["6","8","9","16"],1]
    ],
    uh8: [
      ["Hvilket år fikk Norge sin grunnlov?",["1814","1905","1884","1945"],0],
      ["Hvilket år ble unionen med Sverige oppløst?",["1814","1905","1914","1940"],1],
      ["Hvilken konge falt i slaget på Stiklestad i 1030?",["Harald Hårfagre","Olav Haraldsson","Håkon den gode","Olav Tryggvason"],1],
      ["Når ble Norge angrepet av Tyskland under andre verdenskrig?",["9. april 1940","8. mai 1945","1. september 1939","17. mai 1940"],0]
    ],
    uk8: [
      ["Hva heter den hellige boka i islam?",["Toraen","Koranen","Vedaene","Tripitaka"],1],
      ["Hvem regnes som grunnleggeren av buddhismen?",["Siddhartha Gautama","Konfutse","Moses","Krishna"],0],
      ["Hvilken by er hellig i både jødedom, kristendom og islam?",["Mekka","Jerusalem","Roma","Varanasi"],1],
      ["Hvem var læreren til filosofen Platon?",["Aristoteles","Sokrates","Pythagoras","Kant"],1]
    ],
    un9: [
      ["Hvem skrev «Et dukkehjem»?",["Bjørnstjerne Bjørnson","Henrik Ibsen","Knut Hamsun","Sigrid Undset"],1],
      ["Hva kaller vi et språklig bilde uten «som», for eksempel «hun er en rakett»?",["Sammenligning","Metafor","Ironi","Rim"],1],
      ["Hvilke to offisielle skriftformer har norsk?",["Bokmål og nynorsk","Riksmål og landsmål","Bokmål og samisk","Nynorsk og høgnorsk"],0],
      ["Hvem fikk Nobelprisen i litteratur i 1920?",["Henrik Ibsen","Knut Hamsun","Sigrid Undset","Bjørnstjerne Bjørnson"],1]
    ],
    unf9: [
      ["Hva er det kjemiske symbolet for gull?",["Go","Au","Ag","Gd"],1],
      ["Hvor mange kromosomer er det i en vanlig kroppscelle hos mennesker?",["23","46","44","48"],1],
      ["Hva er den kjemiske formelen for vann?",["CO₂","H₂O","O₂","NaCl"],1],
      ["Hvilken partikkel i atomet har negativ ladning?",["Proton","Elektron","Nøytron","Kjernen"],1]
    ],
    ue9: [
      ["Hvem skrev «Romeo and Juliet»?",["Charles Dickens","William Shakespeare","Jane Austen","Mark Twain"],1],
      ["Hva er perfektum partisipp av «write»?",["wrote","written","writed","writing"],1],
      ["Hvilket ord betyr nesten det samme som «huge»?",["tiny","enormous","quick","quiet"],1],
      ["Hvilken amerikansk delstat er størst i areal?",["Texas","Alaska","California","Montana"],1]
    ],
    us10: [
      ["Hva heter Norges nasjonalforsamling?",["Regjeringen","Stortinget","Høyesterett","Statsrådet"],1],
      ["Hvor mange representanter sitter på Stortinget?",["150","165","169","179"],2],
      ["Hvor ofte er det stortingsvalg?",["Hvert 2. år","Hvert 4. år","Hvert 5. år","Hvert 6. år"],1],
      ["Hva kaller vi det at makten deles mellom lovgivende, utøvende og dømmende makt?",["Parlamentarisme","Maktfordeling","Monarki","Føderalisme"],1]
    ],
    um10: [
      ["Hva er arealet av en sirkel med radius 1?",["1","2","π","2π"],2],
      ["En rettvinklet trekant har kateter på 3 og 4. Hvor lang er hypotenusen?",["5","6","7","12"],0],
      ["Hva er 10⁻¹?",["−10","0,1","0,01","1"],1],
      ["Hva er stigningstallet til linja y = 3x + 2?",["2","3","5","1/3"],1]
    ],
    unf10: [
      ["Omtrent hvor fort går lyset?",["300 km/s","3 000 km/s","30 000 km/s","300 000 km/s"],3],
      ["Hvilket grunnstoff har atomnummer 1?",["Helium","Hydrogen","Oksygen","Karbon"],1],
      ["Hvilken pH-verdi har rent vann ved romtemperatur?",["0","5","7","14"],2],
      ["Hvem utviklet relativitetsteorien?",["Isaac Newton","Albert Einstein","Niels Bohr","Marie Curie"],1]
    ]
  },
  buzz: [
    ["Hva er 15 % av 200?","30",["30"],["15","20","45"]],
    ["Hva heter hovedstaden i Canada?","Ottawa",["ottawa"],["Toronto","Montreal","Vancouver"]],
    ["Hvilket grunnstoff har symbolet Fe?","Jern",["jern"],["Fluor","Fosfor","Sølv"]],
    ["Hvem malte «Skrik»?","Edvard Munch",["munch","edvard munch"],["Hans Gude","Nikolai Astrup","Christian Krohg"]],
    ["Hvilket år begynte første verdenskrig?","1914",["1914"],["1905","1918","1939"]],
    ["Hvilken planet er størst i solsystemet?","Jupiter",["jupiter"],["Saturn","Neptun","Jorda"]],
    ["Hva heter den minste byggesteinen i et grunnstoff?","Atom",["atom","et atom"],["Molekyl","Celle","Ion"]],
    ["Hvor mange sider har en heksagon?","6",["6","seks"],["5","7","8"]],
    ["Hvem skrev romanen «Sult»?","Knut Hamsun",["hamsun","knut hamsun"],["Henrik Ibsen","Alexander Kielland","Arne Garborg"]],
    ["Hvilket organ pumper blodet rundt i kroppen?","Hjertet",["hjertet","hjerte"],["Lungene","Leveren","Nyrene"]],
    ["Hvilket land ga Frihetsgudinnen i gave til USA?","Frankrike",["frankrike"],["Storbritannia","Spania","Nederland"]],
    ["Hva er preteritum av «swim» på engelsk?","swam",["swam"],["swimmed","swum","swim"]],
    ["Hvilket hav ligger mellom Europa og Afrika?","Middelhavet",["middelhavet"],["Svartehavet","Rødehavet","Nordsjøen"]],
    ["Hva heter Norges nasjonalsang?","Ja, vi elsker",["ja vi elsker","ja, vi elsker"],["Kongesangen","Mitt lille land","Norge i rødt, hvitt og blått"]],
    ["Hva kaller vi et tall som bare kan deles på 1 og seg selv?","Primtall",["primtall"],["Partall","Oddetall","Brøk"]],
    ["Hvilken gass er det mest av i lufta?","Nitrogen",["nitrogen"],["Oksygen","Karbondioksid","Argon"]]
  ],
  num: [
    ["Hvilket år falt Berlinmuren?",1989,"årstall"],
    ["Hvilket år sank Titanic?",1912,"årstall"],
    ["Hvor mange bein har et voksent menneske i kroppen?",206,"bein"],
    ["Hva er 17 · 13?",221,"svar"],
    ["Hvilket år ble FN opprettet?",1945,"årstall"],
    ["Hvor mange sekunder er det i én time?",3600,"sekunder"],
    ["Hvor dyp er Sognefjorden på det dypeste?",1308,"meter"],
    ["Hvilket år fikk kvinner i Norge allmenn stemmerett?",1913,"årstall"],
    ["Hvor mange grader Fahrenheit koker vann på (ved havnivå)?",212,"°F"],
    ["Hvor mange kilometer er det rundt jorda ved ekvator?",40075,"km"]
  ],
  vote: [
    "… ville kommet seg inn på en fest uten å være invitert?",
    "… hadde de dyreste klærne på ungdomsskolen?",
    "… ville fått flest anmerkninger?",
    "… ville vært først ute med mopedlappen?",
    "… ville blitt elevrådsleder?",
    "… ville glemt gymtøyet oftest?",
    "… hadde flest venner på MSN?",
    "… ville skrevet den beste russelåten?",
    "… ville vunnet talentkonkurransen på skolen?",
    "… ville sovnet på bussen på klassetur?"
  ],
  final: [
    ["Hva er 0,1 · 0,1?",["0,1","0,01","0,001","1"],1],
    ["Hvilket år ble Konstantinopel erobret av osmanene?",["1204","1453","1492","1517"],1],
    ["Hva heter den lengste muskelen i menneskekroppen?",["Firehodet lårmuskel","Skreddermuskelen","Leggmuskelen","Biceps"],1],
    ["Hvilket av disse er IKKE en edelgass?",["Neon","Argon","Nitrogen","Xenon"],2],
    ["Hvem var Norges første kvinnelige statsminister?",["Gro Harlem Brundtland","Erna Solberg","Kari Kjønaas Kjos","Siv Jensen"],0],
    ["Hva er x hvis 3x − 7 = 2x + 5?",["−2","2","12","−12"],2]
  ],
  order: [
    ["Sorter hendelsene fra eldst til nyest",[["Svartedauden","1349"],["Reformasjonen i Norge","1537"],["Grunnloven","1814"],["Unionsoppløsningen","1905"]],"Eldst","Nyest"],
    ["Sorter tallene fra minst til størst",[["−3",""],["0,3",""],["1/2",""],["0,75",""]],"Minst","Størst"],
    ["Sorter planetene etter størrelse",[["Merkur",""],["Mars",""],["Jorda",""],["Jupiter",""]],"Minst","Størst"],
    ["Sorter fra minst til størst",[["Atom",""],["Celle",""],["Maur",""],["Elefant",""]],"Minst","Størst"],
    ["Sorter forfatterne etter når de ble født",[["Henrik Wergeland","1808"],["Henrik Ibsen","1828"],["Knut Hamsun","1859"],["Sigrid Undset","1882"]],"Eldst","Yngst"],
    ["Sorter presidentene etter når de ble innsatt",[["George Washington","1789"],["Abraham Lincoln","1861"],["John F. Kennedy","1961"],["Barack Obama","2009"]],"Først","Sist"],
    ["Sorter stoffene etter kokepunkt",[["Nitrogen","−196 °C"],["Vann","100 °C"],["Bly","ca. 1750 °C"],["Jern","ca. 2860 °C"]],"Lavest","Høyest"],
    ["Sorter fjellene etter høyde",[["Gaustatoppen","1883 m"],["Snøhetta","2286 m"],["Galdhøpiggen","2469 m"],["Mount Everest","8849 m"]],"Lavest","Høyest"]
  ],
  match: [
    ["Koble grunnstoffet til symbolet",[["Oksygen","O"],["Natrium","Na"],["Kalium","K"],["Sølv","Ag"]]],
    ["Koble forfatteren til boka",[["Henrik Ibsen","Peer Gynt"],["Knut Hamsun","Sult"],["Sigrid Undset","Kristin Lavransdatter"],["Jostein Gaarder","Sofies verden"]]],
    ["Koble landet til hovedstaden",[["Canada","Ottawa"],["Australia","Canberra"],["Brasil","Brasília"],["Tyrkia","Ankara"]]],
    ["Koble arealformelen til figuren",[["π · r²","Sirkel"],["g · h / 2","Trekant"],["s²","Kvadrat"],["l · b","Rektangel"]]],
    ["Koble oppfinnelsen til oppfinneren",[["Lyspæra","Thomas Edison"],["Telefonen","Alexander Graham Bell"],["Boktrykkerkunsten","Johannes Gutenberg"],["Dynamitt","Alfred Nobel"]]],
    ["Koble religionen til gudshuset",[["Kristendom","Kirke"],["Islam","Moské"],["Jødedom","Synagoge"],["Hinduisme","Tempel (mandir)"]]],
    ["Koble flagget til landet",[["flag:de","Tyskland"],["flag:fr","Frankrike"],["flag:it","Italia"],["flag:ie","Irland"]]],
    ["Koble det engelske ordet til det norske",[["Neighbour","Nabo"],["Knowledge","Kunnskap"],["Weather","Vær"],["Tooth","Tann"]]]
  ]
};
window.PACK_ORDER.splice(1, 0, "ung");
