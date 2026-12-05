// OPERATION 30 – central missionskonfiguration.
// Alt indhold (tekster, svar, hints, destinationer) findes her.
// Administratorpanelet kan overskrive dette ved at publicere config.json.
window.DEFAULT_CONFIG = {
  version: 1,
  adminPin: "0612",
  agentName: "David",
  date: "06.12.2026",
  city: "COPENHAGEN, DENMARK",

  welcome: {
    text:
      "Tillykke med de 30 år.\n\n" +
      "30 år med oplevelser, minder, røvere og ikke mindst eventyr. I dag begynder dit første år som lyvertyve, og jeg har gjort mit bedste for at planlagt en særlig ADHD stimulerende mission til dig.\n\n" +
      "Du skal udforske byen, genbesøge fortiden, løse hemmelige gåder og opdage, hvad dagen har i vente.\n\n" +
      "Du får brug for din nysgerrighed, din eventyrlyst og lidt hjælp fra dine nærmeste.\n\n" +
      "Dagens program er klassificeret. Én mission ad gangen.\n\n" +
      "Jeg glæder mig til at opleve dagen sammen med dig.\n\n" +
      "Jeg elsker dig meget meget højt (måske højere end dine forældre).",
    button: "AKTIVÉR OPERATION 30"
  },

  dossier: [
    ["Agent", "{agentName}"],
    ["Alder", "30 år"],
    ["Specialkompetencer", "Eventyrlyst, kulturel nysgerrighed og international erfaring"],
    ["Operationsområde", "København"],
    ["Supportteam", "Én agent med 30 års erfaring og to særlige nære kontaktpersoner"],
    ["Mission", "Klassificeret"]
  ],

  // Fødselsdagssang på velkomstskærmen. Hvis "audio" udfyldes med en lydfil (fx "sang.mp3"),
  // afspilles den direkte i appen; ellers åbner knappen linket.
  song: {
    title: "Livets bedste investering",
    button: "SPIL FØDSELSDAGSSANGEN",
    url: "https://suno.com/s/TuNZLdbbK6Po50YN",
    audio: "",
    lyrics: ""
  },

  // Nedtælling til middagen. Vises i alle missioner før "until"-missionen (og under dens første gåde).
  countdown: { enabled: true, label: "Middag", time: "16:15", start: "10:00", until: "m07" },

  // Forældrekode: springer fotoopgaver over, så supportteamet kan følge med uden at tage billeder.
  parentCodes: ["Christine og Ole", "Ole og Christine", "Christine & Ole", "Ole & Christine", "Christine Ole"],

  wrongMessages: [
    "Efterretningerne stemmer ikke helt overens. Undersøg materialet igen, agent.",
    "Koden blev afvist. Hovedkvarteret anbefaler et nyt blik på sporene.",
    "Signalet er forvrænget. Prøv en anden fortolkning.",
    "Ingen match i arkivet. En dygtig agent giver ikke op.",
    "Forkert frekvens. Analysér oplysningerne én gang til.",
    "Adgang nægtet. Tænk som en agent, ikke som en turist."
  ],

  missions: [
    {
      id: "m00", code: "BONUS", title: "EN GAMMEL EN", enabled: true,
      schedule: { from: "", to: "", note: "" }, intro: "",
      steps: [
        {
          id: "s1", type: "reveal", enabled: true, card: "bottle", heading: "FORTROLIG FORSYNING",
          text:
            "Hovedkvarteret har registreret, at du fra i dag officielt er blevet en gammel en.\n\n" +
            "Og en gammel en fortjener selvfølgelig en lille en.\n\n" +
            "I dagens anledning er der fremstillet en hjemmelavet pebersnaps. Den er gemt et sted, hvor ingen agent ville lede efter noget af værdi: i skraldespanden under computeren.\n\n" +
            "Find den, og skål med dit supportteam, inden operationen begynder. Smagning er frivillig, men varmt anbefalet af hovedkvarteret.",
          lines: ["PEBER & 30", "DANISH TRADITION", "SPECIAL EDITION 2026"],
          destination: null,
          button: "JEG HAR FUNDET EN LILLE EN"
        }
      ]
    },

    {
      id: "m01", code: "MISSION 01", title: "INTERNATIONAL INTELLIGENCE", enabled: true,
      schedule: { from: "", to: "", note: "Løs gåden under brunchen. Hold øje med nedtællingen øverst." }, intro: "",
      steps: [
        {
          id: "s1", type: "riddle", enabled: true, heading: "",
          text:
            "Din første destination gemmer på skatte fra fjerne kulturer, århundreders historie og kunst fra store dele af verden.\n\n" +
            "Navnet tilhører en mand, som deler navn med en berømt bibelsk konge.\n\n" +
            "Hans samling findes på en københavnsk adresse, hvor det første husnummer tilfældigvis matcher din nye alder.\n\n" +
            "Identificér destinationen.",
          code: "",
          placeholder: "Indtast destination",
          answers: ["Davids Samling", "David Samling", "Davidssamlingen", "Davidsamlingen", "David"],
          hints: [
            "Samlingen indeholder blandt andet islamisk kunst.",
            "Du skal til Kronprinsessegade.",
            "Navnet begynder med David."
          ],
          successText: "Destination identificeret.\n\nDin første internationale ekspedition kan begynde.",
          destination: { name: "Davids Samling", address: "Kronprinsessegade 30-32, København K", url: "" },
          button: "FORTSÆT"
        },
        {
          id: "s2", type: "info", enabled: true, heading: "KONTAKT DIN KILDE",
          text:
            "Når du ankommer, skal du henvende dig til en medarbejder og stille følgende spørgsmål:\n\n" +
            "»Har I tilfældigvis andre Davids Samlinger?«\n\n" +
            "Din næste efterretning venter muligvis på dig.",
          button: "JEG HAR MODTAGET EFTERRETNINGEN"
        }
      ]
    },

    {
      id: "m02", code: "MISSION 02", title: "THE CLASSIFIED ARCHIVE", enabled: true,
      schedule: { from: "", to: "", note: "Find et roligt hjørne på museet til billederne." }, intro: "",
      steps: [
        {
          id: "s1", type: "riddle", enabled: true, heading: "",
          text:
            "Museet gemte ganske rigtigt på endnu en Davids Samling. Din egen.\n\n" +
            "Efterretningstjenesten har indsamlet dokumentation fra dine første 30 år, men materialet er desværre blevet blandet sammen.\n\n" +
            "Find et roligt hjørne her på museet. Placér fotografierne i kronologisk rækkefølge fra yngst til ældst. Vend derefter billederne, og aflæs den skjulte besked.\n\n" +
            "Indtast beskeden i terminalen.",
          code: "",
          placeholder: "Indtast den skjulte besked",
          answers: ["Kongens Have", "Kongenshave", "Til Kongens Have", "Gå til Kongens Have", "Rosenborg Have", "Rosenborg Slotshave"],
          hints: [
            "Start med de tidligste minder.",
            "Vend først billederne, når rækkefølgen er korrekt.",
          ],
          successText:
            "Dit personlige arkiv er rekonstrueret.\n\n" +
            "To Davids Samlinger på én formiddag. Kun den ene har islamisk kunst, men den anden har langt flere søde og bøllede minder.\n\n" +
            "30 års historie er nu officielt dokumenteret. Næste mission kræver, at du forlader museet og bevæger dig ud i felten.",
          destination: { name: "Kongens Have", address: "Kongens Have, København K", url: "" },
          button: "FORTSÆT"
        }
      ]
    },

    {
      id: "m03", code: "MISSION 03", title: "THIRTY YEARS OF HISTORY", enabled: true,
      schedule: { from: "", to: "", note: "Kongens Have ligger ca. 5 minutters gang fra museet." },
      intro:
        "30 år kan være begyndelsen på noget stort.\n\n" +
        "Historien er fyldt med mennesker, som har skabt, opdaget og oplevet bemærkelsesværdige ting omkring denne alder.\n\n" +
        "Kongens Have gemmer på statuer med århundreders historie. Din opgave er at finde tre af dem og indsamle tre fotografiske efterretninger.",
      steps: [
        {
          id: "s1", type: "photos", enabled: true, heading: "FOTOGRAFISKE EFTERRETNINGER",
          tasks: [
            {
              title: "Eventyreren",
              text: "Find H.C. Andersen. Han sidder i bronze med en bog i hånden og fortæller for sit publikum. Tag et billede af dig selv sammen med statuen.\n\nFUN FACT: I 1835, året hvor han fyldte 30, udgav H.C. Andersen sit første hæfte med eventyr. Det indeholdt blandt andet Fyrtøjet og Prinsessen på ærten. Samme år kom hans gennembrudsroman Improvisatoren. 30 kan altså sagtens være året, hvor det hele begynder."
            },
            {
              title: "Ekko",
              text: "Find statuen Ekko af billedhuggeren Aksel Hansen. Den har stået i Kongens Have siden 1888. Tag et billede af statuen.\n\nFUN FACT: I græsk mytologi var Ekko en nymfe, som gudinden Hera straffede. Hun kunne kun gentage de sidste ord, andre sagde. Hun forelskede sig i den smukke Narcissus, men han var kun forelsket i sit eget spejlbillede. Til sidst svandt hun ind, indtil kun hendes stemme var tilbage.\n\nBONUS: Sig noget pænt om dit supportteam, og lad dem være dit ekko."
            },
            {
              title: "Løven og hesten",
              text: "Find statuen, hvor en løve kaster sig over en hest. Den står i den sydlige del af haven mellem to gamle søjler fra kongens ringridning. Genskab scenen med dit supportteam, og tag et billede. I bestemmer selv, hvem der er løven.\n\nFUN FACT: Christian IV bestilte statuen hos Peter Husum i 1617, og den stod færdig i 1625. Den er over 400 år gammel og en næsten nøjagtig kopi af en antik marmorskulptur på Capitol i Rom. Løven har et påfaldende menneskeligt ansigt. Kig efter det."
            }
          ],
          button: "TRANSMITTÉR EFTERRETNINGER"
        },
        {
          id: "s2", type: "riddle", enabled: true, heading: "NY EFTERRETNING",
          text:
            "Jeg har ingen almindelige trapper på størstedelen af vejen til toppen.\n\n" +
            "Jeg blev bygget for at bringe mennesker tættere på stjernerne.\n\n" +
            "Fra min top kan du se ud over den by, du i dag skal udforske.\n\n" +
            "Hvem er jeg?",
          code: "",
          placeholder: "Indtast svar",
          answers: ["Rundetårn", "Rundetaarn", "Rundetårnet", "Rundetaarnet", "Runde tårn", "Det runde tårn"],
          hints: [
            "Bygningen blev opført af Christian IV.",
            "Den har en snoet, skrå gang i stedet for trapper.",
            "Den står på Købmagergade."
          ],
          successText: "Destination identificeret.\n\nNæste mission foregår højt over byens tage.",
          destination: { name: "Rundetårn", address: "Købmagergade 52A, København K", url: "" },
          button: "FORTSÆT"
        }
      ]
    },

    {
      id: "m04", code: "MISSION 04", title: "A HIGHER PERSPECTIVE", enabled: true,
      schedule: { from: "", to: "", note: "Inkl. gåturen og vejen op ad snegangen." },
      intro:
        "En dygtig agent skal kunne bevare overblikket og se verden fra forskellige perspektiver.\n\n" +
        "Din næste opgave kræver, at du bevæger dig op i højden. Nyd udsigten over København.",
      steps: [
        {
          id: "s1", type: "photos", enabled: true, heading: "REKOGNOSCERING",
          tasks: [
            {
              title: "Udsigten",
              text: "Tag et billede af byen fra toppen sammen med dit supportteam.\n\nHvis udsigtsplatformen ikke er tilgængelig, så tag billedet ved tårnet i stedet."
            }
          ],
          button: "TRANSMITTÉR BILLEDET"
        },
        {
          id: "s2", type: "riddle", enabled: true, heading: "THE 30 CODE",
          text:
            "Efterretningstjenesten har opfanget en besked om din næste destination.\n\n" +
            "Koden er beskyttet af et tal, du fra i dag kender særdeles godt.\n\n" +
            "A = 1, B = 2, C = 3 og så videre til Z = 26. Men denne gang er der lagt 30 til hvert bogstavs talværdi.\n\n" +
            "Afkod beskeden ved at trække 30 fra hvert tal:",
          code: "41 – 31 – 36 – 36 – 35\n45 – 37\n41 – 31 – 37 – 35",
          placeholder: "Indtast den afkodede besked",
          answers: ["Kaffe og kage", "Kaffe og kage pause", "Kaffe og kagepause", "Kaffe & kage", "Kaffe kage", "Kage og kaffe", "Kaffepause", "Kagepause"],
          hints: [
            "Din alder er nøglen.",
            "Træk 30 fra hvert tal.",
            "Det første tal bliver til 11, altså K."
          ],
          successText:
            "Du har demonstreret fremragende analytiske evner.\n\n" +
            "Efterretningstjenesten har godkendt en velfortjent kaffe og kage pause.\n\nFind et hyggeligt sted i nærheden, og bestil noget lækkert.",
          destination: null,
          button: "FORTSÆT"
        }
      ]
    },

    {
      id: "m05", code: "MISSION 05", title: "INTERNATIONAL REFUEL", enabled: true,
      schedule: { from: "", to: "", note: "Find en hyggelig café i nærheden af Rundetårn." },
      intro:
        "Selv internationale agenter har brug for kaffe, te og kage.\n\n" +
        "Dagens operation sættes kortvarigt på pause. Bestil noget lækkert, og nyd selskabet.",
      steps: [
        {
          id: "s3", type: "riddle", enabled: true, heading: "KRYDSOGTVÆRS",
          text:
            "Mens du genvinder dine kræfter, har dit supportteam en hemmelig opgave til dig.\n\n" +
            "Bed dem om krydsogtværsen. Løs den, og saml de markerede felter til en besked.\n\n" +
            "Indtast beskeden i terminalen.",
          code: "",
          placeholder: "Indtast beskeden",
          answers: ["Besøg Højbro Plads julemarked", "Besøg Højbro Plads julemarkedet", "Besøg Højbro Plads", "Højbro Plads julemarked", "Højbro Plads julemarkedet", "Julemarkedet på Højbro Plads", "Julemarked Højbro Plads", "Højbro Plads", "Højbroplads", "Højbro"],
          hints: [
            "Spørg dit supportteam, hvis et ord driller.",
            "Beskeden fortæller dig, hvor du skal hen.",
            "Det er et sted, der kun findes om vinteren."
          ],
          successText: "Beskeden er dekodet.\n\nNæste destination ligger her i byen, og den dufter af gløgg og brændte mandler.",
          destination: { name: "Julemarkedet på Højbro Plads", address: "Højbro Plads, København K", url: "" },
          button: "FORTSÆT"
        }
      ]
    },

    {
      id: "m06", code: "MISSION 06", title: "CULTURAL INTELLIGENCE", enabled: true,
      schedule: { from: "", to: "", note: "Julemarkedet ligger ca. 10–15 minutters gang fra Rundetårn." },
      intro:
        "En international agent skal forstå, at traditioner varierer fra land til land.\n\n" +
        "Udforsk julemarkedet, og demonstrér dit kendskab til verdens kulturer.",
      steps: [
        {
          id: "s1", type: "quiz", enabled: true, heading: "KULTURQUIZ", text: "", showLetters: false,
          questions: [
            { image: "", question: "I hvilket land er det blevet en populær juletradition at spise KFC?", answers: ["Japan"], hints: ["Landet ligger i Asien."], message: "Korrekt. Kentucky for Christmas.", letter: "" },
            { image: "", question: "Fra hvilket land stammer den traditionelle julekage panettone?", answers: ["Italien", "Italy"], hints: ["Tænk på Milano."], message: "Korrekt. Buon Natale.", letter: "" },
            { image: "", question: "I hvilket land fejres nytåret blandt andet med vandfestivalen Songkran?", answers: ["Thailand"], hints: ["Hovedstaden er Bangkok."], message: "Korrekt. Sawasdee pee mai.", letter: "" },
            { image: "", question: "Hvilket krydderi forbindes i Danmark traditionelt med en ugift persons 30-års fødselsdag?", answers: ["Peber", "Sort peber", "Peberkorn"], hints: ["Ved 25 år er det kanel."], message: "Korrekt.", letter: "" }
          ],
          doneText: "",
          button: "FORTSÆT"
        },
        {
          id: "s2", type: "reveal", enabled: true, card: "bottle", heading: "SPECIAL EDITION",
          text:
            "I anledning af din 30-års fødselsdag har hovedkvarteret fremstillet en særlig dansk specialitet.\n\n" +
            "Du har hermed fået adgang til en hjemmelavet pebersnaps. Smagning er frivillig.",
          lines: ["PEBER & 30", "DANISH TRADITION", "SPECIAL EDITION 2026"],
          destination: null,
          button: "FORTSÆT"
        },
        {
          id: "s3", type: "photos", enabled: true, heading: "BONUSMISSION",
          tasks: [
            { title: "Dansk jul", text: "Find en ting på julemarkedet, som du synes repræsenterer dansk jul. Tag et billede af den." }
          ],
          button: "TRANSMITTÉR BILLEDET"
        }
      ]
    },

    {
      id: "m07", code: "MISSION 07", title: "THE ASIAN CONNECTION", enabled: true,
      schedule: { from: "16:00", to: "17:30", note: "Bordet er bestilt kl. 16:15. Restauranten ligger ca. 10 minutters gang fra julemarkedet." }, intro: "",
      steps: [
        {
          id: "s1", type: "riddle", enabled: true, heading: "",
          text:
            "Dagens næste destination fører dig kulinarisk til Sydøstasien.\n\n" +
            "Landet strækker sig som et langt S langs Det Sydkinesiske Hav. Det er kendt for dampende pho, sprøde banh mi og friske forårsruller, og kaffen drikkes gerne med sødet kondensmælk.\n\n" +
            "Restauranten, du leder efter, har ganske enkelt opkaldt sig efter landets folk. På engelsk.\n\n" +
            "Identificér restauranten i København.",
          code: "",
          placeholder: "Indtast restaurantens navn",
          answers: ["The Vietnamese", "Vietnamese", "The Vietnamese Restaurant", "Vietnam", "Vietnamesisk", "Den vietnamesiske", "Vietnameseren"],
          hints: [
            "Landets hovedstad hedder Hanoi.",
            "Restauranten ligger i Store Kongensgade.",
            "Navnet begynder med THE og slutter med -ESE."
          ],
          successText:
            "Destination godkendt.\n\n" +
            "Du og dit supportteam har gennemført dagens internationale operation og fortjener en kulinarisk ekspedition.",
          destination: { name: "The Vietnamese", address: "Store Kongensgade 91, 1264 København K", url: "" },
          button: "FORTSÆT"
        },
        {
          id: "s2", type: "info", enabled: true, heading: "KULINARISK EKSPEDITION",
          text: "Nyd middagen.\n\nTryk først på knappen nedenfor, når dine forældre er klar til at tage hjem.",
          button: "AFSLUT FAMILIEMISSIONEN"
        }
      ]
    },

    {
      id: "m08", code: "MISSION 08", title: "YOUR INNER CIRCLE", enabled: true,
      schedule: { from: "17:30", to: "17:45", note: "Tid til at sige farvel til supportteamet." }, intro: "",
      steps: [
        {
          id: "s1", type: "letters", enabled: true, heading: "TRE FORTROLIGE BREVE",
          letters: [
            { from: "Fra din mor", text: "[Pladsholder: Et særligt minde, noget jeg beundrer ved dig og et ønske for dine næste ti år.]" },
            { from: "Fra din far", text: "[Pladsholder: Et særligt minde, noget jeg beundrer ved dig og et ønske for dine næste ti år.]" },
            { from: "Fra mig", text: "[Pladsholder: Et særligt minde, noget jeg beundrer ved dig og et ønske for dine næste ti år.]" }
          ],
          finalText:
            "De vigtigste destinationer i livet er ikke altid steder.\n\n" +
            "Nogle gange er det de mennesker, vi har med på rejsen.\n\n" +
            "Dit supportteam har hermed gennemført sin del af operationen.\n\n" +
            "Tak for 30 års eventyr.",
          status: "MISSION STATUS: FAMILY OPERATION COMPLETE.",
          button: "FORTSÆT TIL NÆSTE KAPITEL"
        }
      ]
    },

    {
      id: "m09", code: "MISSION 09", title: "A NIGHT IN THE LIGHTS", enabled: true,
      schedule: { from: "17:45", to: "19:30", note: "Næste destination starter præcis kl. 18:30. Vær fremme senest kl. 18:15." },
      intro:
        "Dit officielle supportteam er nu hjemsendt. Resten af aftenens operation kræver kun to agenter.\n\n" +
        "Din næste destination bliver oplyst af hundredvis af små lys. Her venter melodier fra to verdenskendte bands.",
      steps: [
        {
          id: "s1", type: "quiz", enabled: true, heading: "MUSIKGÅDER", text: "", showLetters: false,
          questions: [
            { image: "", question: "Yellow. Paradise. Fix You.\n\nHvilket band?", answers: ["Coldplay", "Cold play"], hints: ["Britisk band med Chris Martin."], message: "Korrekt.", letter: "" },
            { image: "", question: "Believer. Radioactive. Demons.\n\nHvilket band?", answers: ["Imagine Dragons", "Imagine Dragon", "Imaginedragons"], hints: ["Amerikansk band fra Las Vegas."], message: "Korrekt.", letter: "" }
          ],
          doneText: "",
          button: "AFSLØR DESTINATIONEN"
        },
        {
          id: "s2", type: "reveal", enabled: true, card: "ticket", animation: "candles", heading: "",
          text: "Koncertkortet er en visuel afsløring. De rigtige billetter er sikret af din kontaktperson.",
          lines: ["CANDLELIGHT", "Coldplay & Imagine Dragons", "06.12.2026", "18.30–19.30", "ODD FELLOW PALÆET"],
          destination: { name: "Odd Fellow Palæet", address: "Bredgade 28, København K", url: "" },
          button: "KONCERT GENNEMFØRT"
        }
      ]
    },

    {
      id: "m10", code: "MISSION 10", title: "THE FINAL SCENE", enabled: true,
      schedule: { from: "19:30", to: "20:00", note: "Aftenens sidste destination starter præcis kl. 20:00. Regn med ca. 20 minutters transport." },
      intro: "Enhver god agenthistorie fortjener en sidste scene.",
      steps: [
        {
          id: "s1", type: "riddle", enabled: true, heading: "",
          text:
            "Men inden den begynder, mangler du en klassisk forfriskning.\n\n" +
            "To ingredienser. Den ene er en spiritus med enebær. Den anden er en bitter, perlende drik, som historisk forbindes med kinin.\n\n" +
            "Hvilken drink leder du efter?",
          code: "",
          placeholder: "Indtast drinkens navn",
          answers: ["Gin og tonic", "Gin and tonic", "Gin & tonic", "Gin tonic", "G&T", "GT", "Gin tonic drink"],
          hints: [
            "Spiritussen er gin.",
            "Den bitre drik kaldes tonic.",
            "Navnet er de to ingredienser sat sammen."
          ],
          successText: "Din sidste forsyning er godkendt.",
          destination: null,
          button: "SE FORSYNINGEN"
        },
        {
          id: "s2", type: "reveal", enabled: true, card: "gin", heading: "GIN & TONIC",
          text:
            "En klassisk agentforfriskning.\n\n" +
            "Denne mission inkluderer en lille forfriskning, som kan nydes, hvis tiden og biografens regler tillader det. En alkoholfri version fungerer også.",
          lines: [],
          destination: null,
          button: "FORTSÆT TIL AFTENENS SIDSTE DESTINATION"
        },
        {
          id: "s3", type: "reveal", enabled: true, card: "ticket", heading: "",
          text: "Kortet er en overraskelsesafsløring. De rigtige biografbilletter er allerede købt.",
          lines: ["THE FINAL SCENE", "YOU CAN SEE EVERYTHING", "PALADS", "20.00–23.15", "06.12.2026"],
          destination: { name: "Palads", address: "Axeltorv 9, København V", url: "" },
          button: "AFSLUT OPERATION 30"
        }
      ]
    }
  ],

  finale: {
    text:
      "30 år er ikke afslutningen på et kapitel.\n\n" +
      "Det er begyndelsen på et nyt.\n\n" +
      "I dag har vi genbesøgt nogle af dine minder, udforsket nye steder og skabt historier, vi kan tage med os videre.\n\n" +
      "Jeg glæder mig til alle de destinationer, oplevelser og små hverdagsøjeblikke, vi stadig har foran os.\n\n" +
      "Uanset hvor i verden vi ender, er jeg glad for, at jeg får lov til at dele rejsen med dig.\n\n" +
      "Tillykke med fødselsdagen, min skat.\n\n" +
      "Jeg elsker dig."
  }
};
