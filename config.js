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
      id: "m01", code: "MISSION 01", title: "INTERNATIONAL INTELLIGENCE", enabled: true,
      schedule: { from: "10:00", to: "11:00", note: "Brunch og første gåde. Gåturen til destinationen er regnet med." }, intro: "",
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
      schedule: { from: "11:00", to: "12:00", note: "Find et roligt hjørne på museet til billederne." }, intro: "",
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
            "Du leder efter en kongelig destination."
          ],
          successText:
            "Dit personlige arkiv er rekonstrueret.\n\n" +
            "To Davids Samlinger på én formiddag. Kun den ene har islamisk kunst, men den anden har langt flere pinlige frisurer.\n\n" +
            "30 års historie er nu officielt dokumenteret. Næste mission kræver, at du forlader museet og bevæger dig ud i felten.",
          destination: { name: "Kongens Have", address: "Kongens Have, København K", url: "" },
          button: "FORTSÆT"
        }
      ]
    },

    {
      id: "m03", code: "MISSION 03", title: "THIRTY YEARS OF HISTORY", enabled: true,
      schedule: { from: "12:00", to: "12:45", note: "Kongens Have ligger ca. 5 minutters gang fra museet." },
      intro:
        "30 år kan være begyndelsen på noget stort.\n\n" +
        "Historien er fyldt med mennesker, som har skabt, opdaget og oplevet bemærkelsesværdige ting omkring denne alder.\n\n" +
        "Din opgave er at indsamle tre fotografiske efterretninger. Hver efterretning skal have en forbindelse til tallet 30, livets udvikling eller dagens fødselsdag.",
      steps: [
        {
          id: "s1", type: "photos", enabled: true, heading: "FOTOGRAFISKE EFTERRETNINGER",
          tasks: [
            {
              title: "Eventyreren",
              text: "I 1835, året hvor H.C. Andersen fyldte 30 år, udgav han sit første hæfte med eventyr.\n\nFind manden, der gjorde danske eventyr verdensberømte. Tag et billede af hans statue i Kongens Have."
            },
            {
              title: "Kongens vagt",
              text: "Rosenborg Slot bevogtes af Den Kongelige Livgarde. En agent skal kunne holde masken under pres.\n\nStil dig ved et af skilderhusene, og indtag den perfekte vagtpositur: rank ryg, blikket frem og absolut intet smil. Lad dit supportteam tage billedet."
            },
            {
              title: "30 skridt ind i næste kapitel",
              text: "Stil dig ved H.C. Andersens statue sammen med dit supportteam. Vælg en retning, og gå præcis 30 skridt. Ét for hvert år.\n\nDer, hvor du ender, begynder dit næste kapitel. Tag et billede af det, I ser foran jer."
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
      schedule: { from: "12:45", to: "13:45", note: "Inkl. gåturen og vejen op ad snegangen." },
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
          code: "41 – 45 – 44 – 37\n38 – 31 – 44 – 49",
          placeholder: "Indtast den afkodede besked",
          answers: ["Kong Hans", "Kong Hans Bakery", "Kong Hans Bageri", "Kong Hans Bager", "Konghans", "Kong Hans Bakeri"],
          hints: [
            "Din alder er nøglen.",
            "Træk 30 fra hvert tal.",
            "Det første tal bliver til 11, altså K."
          ],
          successText:
            "Du har demonstreret fremragende analytiske evner.\n\n" +
            "Efterretningstjenesten har godkendt en velfortjent forsyningspause.",
          destination: { name: "Kong Hans Bakery", address: "Øster Farimagsgade 18, 2100 København Ø", url: "" },
          button: "FORTSÆT"
        }
      ]
    },

    {
      id: "m05", code: "MISSION 05", title: "INTERNATIONAL REFUEL", enabled: true,
      schedule: { from: "13:45", to: "14:45", note: "Inkl. gåturen til næste stop (ca. 20 min)." },
      intro:
        "Selv internationale agenter har brug for kaffe, te og kage.\n\n" +
        "Dagens operation sættes kortvarigt på pause. Bestil noget lækkert, og nyd selskabet.",
      steps: [
        {
          id: "s1", type: "quiz", enabled: true, heading: "REJSEARKIVET",
          text: "Mens du genvinder dine kræfter, skal du genbesøge nogle af de destinationer, du allerede har udforsket. Identificér hvert sted for at modtage et kodebogstav.",
          showLetters: true,
          questions: [
            { image: "", question: "[Pladsholder] Hvor i verden er dette billede taget?", answers: ["[Pladsholder]"], hints: ["[Pladsholder hint]"], message: "[Pladsholder personlig besked]", letter: "J" },
            { image: "", question: "[Pladsholder] Hvor i verden er dette billede taget?", answers: ["[Pladsholder]"], hints: ["[Pladsholder hint]"], message: "[Pladsholder personlig besked]", letter: "U" },
            { image: "", question: "[Pladsholder] Hvor i verden er dette billede taget?", answers: ["[Pladsholder]"], hints: ["[Pladsholder hint]"], message: "[Pladsholder personlig besked]", letter: "L" },
            { image: "", question: "[Pladsholder] Hvor i verden er dette billede taget?", answers: ["[Pladsholder]"], hints: ["[Pladsholder hint]"], message: "[Pladsholder personlig besked]", letter: "E" },
            { image: "", question: "[Pladsholder] Hvor i verden er dette billede taget?", answers: ["[Pladsholder]"], hints: ["[Pladsholder hint]"], message: "[Pladsholder personlig besked]", letter: "N" }
          ],
          doneText: "Alle destinationer er identificeret. Dit kodeord er afsløret.",
          button: "FORTSÆT"
        },
        {
          id: "s2", type: "riddle", enabled: true, heading: "KODEORD: JULEN",
          text:
            "Du har rejst gennem verden, men næste destination findes her i København.\n\n" +
            "Find pladsen, hvor en rytterstatue holder vagt, og hvor vinteren forvandler omgivelserne til et julemarked.\n\n" +
            "Hvilken plads skal du besøge?",
          code: "",
          placeholder: "Indtast pladsens navn",
          answers: ["Højbro Plads", "Højbro", "Hoejbro Plads", "Højbroplads"],
          hints: [
            "Rytterstatuen forestiller biskop Absalon.",
            "Pladsen ligger ved Strøget, tæt på Christiansborg.",
            "Navnet begynder med Høj."
          ],
          successText: "Destination godkendt.\n\nJulemarkedet venter.",
          destination: { name: "Julemarkedet på Højbro Plads", address: "Højbro Plads, København K", url: "" },
          button: "FORTSÆT"
        }
      ]
    },

    {
      id: "m06", code: "MISSION 06", title: "CULTURAL INTELLIGENCE", enabled: true,
      schedule: { from: "14:45", to: "16:00", note: "Gåturen til julemarkedet tager ca. 30 min. Tag evt. bussen." },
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
