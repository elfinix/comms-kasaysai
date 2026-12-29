import type { QuizBank, QuizLessonSlug } from "./types";

export const QUIZ_BANKS: Record<QuizLessonSlug, QuizBank> = {
  mesopotamia: {
    lessonSlug: "mesopotamia",
    themeTitle: {
      en: "Clay Tablet Trials",
      fil: "Pagsubok ng Tabletang Luwad",
    },
    themeTagline: {
      en: "Read each question carefully and decode all 5 Sumerian clay tablets.",
      fil: "Basahing mabuti ang bawat tanong at sagutin ang 5 tabletang luwad ng Sumer.",
    },
    mechanicBadge: { en: "Quiz #1", fil: "Pagsusulit #1" },
    questions: [
      {
        id: "mesopotamia-q1",
        prompt: {
          en: "Which two rivers were important to the development of Mesopotamian civilization?",
          fil: "Aling dalawang ilog ang mahalaga sa pag-usbong ng kabihasnang Mesopotamia?",
        },
        choices: [
          { en: "Nile and Indus Rivers", fil: "Ilog Nile at Indus" },
          { en: "Tigris and Euphrates Rivers", fil: "Ilog Tigris at Euphrates" },
          { en: "Huang He and Yangtze Rivers", fil: "Ilog Huang He at Yangtze" },
          { en: "Ganges and Indus Rivers", fil: "Ilog Ganges at Indus" },
        ],
        correctIndex: 1,
        explanation: {
          en: "Mesopotamia comes from the Greek words meso (\"between\") and potamos (\"river\"), referring to the land between the Tigris and Euphrates Rivers.",
          fil: "Nagmula ang Mesopotamia sa mga salitang Griyego na meso (\"gitna\") at potamos (\"ilog\"), na tumutukoy sa lupain sa pagitan ng Ilog Tigris at Euphrates.",
        },
        hint: {
          en: "Think of the two rivers in Western Asia (present-day Iraq).",
          fil: "Isipin ang dalawang ilog sa Kanlurang Asya (kasalukuyang Iraq).",
        },
      },
      {
        id: "mesopotamia-q2",
        prompt: {
          en: "What is the name of the crescent-shaped region of fertile land that includes Mesopotamia?",
          fil: "Ano ang tawag sa hugis-gasuklay na rehiyon ng matabang lupain kung saan kabilang ang Mesopotamia?",
        },
        choices: [
          { en: "Fertile Crescent", fil: "Fertile Crescent" },
          { en: "Nile Delta", fil: "Nile Delta" },
          { en: "Himalayas", fil: "Himalayas" },
          { en: "Loess Plateau", fil: "Loess Plateau" },
        ],
        correctIndex: 0,
        explanation: {
          en: "The Fertile Crescent is a crescent-shaped region of fertile land stretching from the Persian Gulf to the eastern coast of the Mediterranean Sea.",
          fil: "Ang Fertile Crescent ay isang hugis-gasuklay na rehiyon ng matabang lupain mula Persian Gulf hanggang silangang baybayin ng Mediterranean Sea.",
        },
        hint: {
          en: "Its name describes both its rich soil and its moon-like curve.",
          fil: "Inilalarawan ng pangalan nito ang matabang lupa at hugis-gasuklay na anyo.",
        },
      },
      {
        id: "mesopotamia-q3",
        prompt: {
          en: "What is deposited by rivers after floodwaters recede, helping enrich the soil?",
          fil: "Ano ang naiiwan ng mga ilog matapos humupa ang tubig-baha na nakatutulong sa pagpapataba ng lupa?",
        },
        choices: [
          { en: "Sand", fil: "Buhangin" },
          { en: "Rocks", fil: "Bato" },
          { en: "Silt", fil: "Banlik o silt" },
          { en: "Ice", fil: "Yelo" },
        ],
        correctIndex: 2,
        explanation: {
          en: "When floodwaters of the Tigris and Euphrates receded, they left behind fine sediment called silt that enriched the surrounding farmland.",
          fil: "Kapag humuhupa ang tubig-baha ng Tigris at Euphrates, nag-iiwan ito ng pinong latak na tinatawag na banlik (silt) na nagpapataba sa lupa.",
        },
      },
      {
        id: "mesopotamia-q4",
        prompt: {
          en: "Which civilization developed near the Tigris and Euphrates Rivers around 4000 BCE?",
          fil: "Anong kabihasnan ang umusbong malapit sa Ilog Tigris at Euphrates noong humigit-kumulang 4000 BCE?",
        },
        choices: [
          { en: "Indus Valley Civilization", fil: "Kabihasnang Indus" },
          { en: "Sumerian Civilization", fil: "Kabihasnang Sumerian" },
          { en: "Egyptian Civilization", fil: "Kabihasnang Ehipsiyo" },
          { en: "Chinese Civilization", fil: "Kabihasnang Tsino" },
        ],
        correctIndex: 1,
        explanation: {
          en: "The Sumerians developed one of the earliest civilizations in Mesopotamia around 4000 BCE near the Tigris and Euphrates Rivers.",
          fil: "Umusbong ang kabihasnang Sumerian noong humigit-kumulang 4000 BCE malapit sa mga Ilog Tigris at Euphrates.",
        },
      },
      {
        id: "mesopotamia-q5",
        prompt: {
          en: "What was the ancient writing system used by the Sumerians called?",
          fil: "Ano ang tawag sa sinaunang sistema ng pagsulat na ginamit ng mga Sumerian?",
        },
        choices: [
          { en: "Hieroglyphics", fil: "Hieroglyphics" },
          { en: "Sanskrit", fil: "Sanskrit" },
          { en: "Cuneiform", fil: "Cuneiform" },
          { en: "Calligraphy", fil: "Calligraphy" },
        ],
        correctIndex: 2,
        explanation: {
          en: "Cuneiform was an ancient writing system created by the Sumerians that allowed communities to record information and communicate ideas.",
          fil: "Ang cuneiform ay isang sinaunang sistema ng pagsulat ng mga Sumerian na ginamit upang magtala ng impormasyon at magpahayag ng kaisipan.",
        },
      },
    ],
  },

  "ancient-egypt": {
    lessonSlug: "ancient-egypt",
    themeTitle: {
      en: "Pyramid Cartouche Vault",
      fil: "Silid ng Piramide at Cartouche",
    },
    themeTagline: {
      en: "Unlock all 5 golden pyramid tiers by placing the Solar Key onto the correct royal cartouche.",
      fil: "Buksan ang 5 gintong antas ng piramide sa pamamagitan ng paglalagay ng Susi ng Araw sa tamang cartouche.",
    },
    mechanicBadge: { en: "Quiz #4", fil: "Pagsusulit #4" },
    questions: [
      {
        id: "ancient-egypt-q1",
        prompt: {
          en: "Which river served as the center of the development of ancient Egyptian civilization?",
          fil: "Anong ilog ang naging sentro ng pag-usbong ng sinaunang kabihasnang Ehipto?",
        },
        choices: [
          { en: "Indus River", fil: "Ilog Indus" },
          { en: "Tigris River", fil: "Ilog Tigris" },
          { en: "Huang He River", fil: "Ilog Huang He" },
          { en: "Nile River", fil: "Ilog Nile" },
        ],
        correctIndex: 3,
        explanation: {
          en: "The Nile River in northeastern Africa supplied water, transportation, and fertile silt that sustained ancient Egyptian civilization.",
          fil: "Ang Ilog Nile sa hilagang-silangang Africa ang nagbigay ng tubig, transportasyon, at matabang banlik na bumuhay sa Sinaunang Ehipto.",
        },
        hint: {
          en: "This river flows south to north toward the Mediterranean Sea.",
          fil: "Dumadaloy ang ilog na ito mula timog patungong hilaga hanggang Mediterranean Sea.",
        },
      },
      {
        id: "ancient-egypt-q2",
        prompt: {
          en: "Why was Egypt called \"The Gift of the Nile\"?",
          fil: "Bakit kaya tinawag ang Ehipto na \"Regalo ng Nile\"?",
        },
        choices: [
          { en: "Because it was home to the highest mountains.", fil: "Dahil dito matatagpuan ang pinakamataas na bundok." },
          { en: "Because the river provided water and fertile soil in a region largely surrounded by deserts.", fil: "Dahil nagbigay ang ilog ng tubig at matabang lupa sa isang rehiyong napaliligiran ng disyerto." },
          { en: "Because it was the birthplace of the cuneiform writing system.", fil: "Dahil dito nagmula ang sistema ng cuneiform." },
          { en: "Because the river never experienced flooding.", fil: "Dahil ang ilog ay walang dalang tubig-baha." },
        ],
        correctIndex: 1,
        explanation: {
          en: "Surrounded by dry deserts, Egypt depended on the Nile's water and fertile silt for survival, farming, and civilization.",
          fil: "Dahil napapaligiran ng disyerto, nakasalalay sa tubig at matabang lupa ng Nile ang pamumuhay at kabihasnan ng Ehipto.",
        },
      },
      {
        id: "ancient-egypt-q3",
        prompt: {
          en: "What did the Nile leave behind after its floodwaters receded, helping support agriculture?",
          fil: "Ano ang naiiwan ng Nile matapos humupa ang tubig-baha na nakatutulong sa pagsasaka?",
        },
        choices: [
          { en: "Silt", fil: "Banlik" },
          { en: "Ice", fil: "Yelo" },
          { en: "Gold", fil: "Ginto" },
          { en: "Charcoal", fil: "Uling" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Seasonal flooding left behind nutrient-rich silt along the riverbanks, making the land fertile for crops.",
          fil: "Nag-iwan ang pana-panahong pagbaha ng matabang banlik sa mga pampang ng ilog na nakatulong sa pagtatanim.",
        },
      },
      {
        id: "ancient-egypt-q4",
        prompt: {
          en: "Where is the Nile Delta located?",
          fil: "Saan matatagpuan ang Nile Delta?",
        },
        choices: [
          { en: "At the source of the Nile River", fil: "Sa pinagmumulan ng Ilog Nile" },
          { en: "In the middle of the Sahara Desert", fil: "Sa gitna ng Disyerto ng Sahara" },
          { en: "At the mouth of the Nile River before it flows into the Mediterranean Sea", fil: "Sa bukana ng Ilog Nile bago ito dumaloy sa Mediterranean Sea" },
          { en: "In the Himalayan Mountains", fil: "Sa kabundukan ng Himalayas" },
        ],
        correctIndex: 2,
        explanation: {
          en: "The Nile Delta lies at the mouth of the Nile River where silt deposits meet the Mediterranean Sea.",
          fil: "Matatagpuan ang Nile Delta sa bukana ng Ilog Nile kung saan ito dumadaloy patungo sa Mediterranean Sea.",
        },
      },
      {
        id: "ancient-egypt-q5",
        prompt: {
          en: "Which of the following is a well-known legacy of ancient Egyptian civilization?",
          fil: "Ano ang isa sa mga kilalang pamana ng sinaunang kabihasnang Ehipto?",
        },
        choices: [
          { en: "Ziggurat", fil: "Ziggurat" },
          { en: "Pyramids", fil: "Mga Piramide" },
          { en: "Cuneiform", fil: "Cuneiform" },
          { en: "Great Wall of China", fil: "Great Wall of China" },
        ],
        correctIndex: 1,
        explanation: {
          en: "The pyramids showcase ancient Egypt's monumental achievements in architecture, organization, and cultural beliefs.",
          fil: "Ipinakikita ng mga piramide ang mga tagumpay ng sinaunang Ehipto sa arkitektura, organisasyon, at kultura.",
        },
      },
    ],
  },

  "indus-valley": {
    lessonSlug: "indus-valley",
    themeTitle: {
      en: "Mohenjo-Daro Grid Routing",
      fil: "Blueprint ng Mohenjo-Daro",
    },
    themeTagline: {
      en: "Route water through the correct city-grid conduit for all 5 architectural sectors.",
      fil: "Idaloy ang tubig sa tamang kanal ng lungsod para sa 5 sektor ng Mohenjo-Daro.",
    },
    mechanicBadge: { en: "Quiz #2", fil: "Pagsusulit #2" },
    questions: [
      {
        id: "indus-valley-q1",
        prompt: {
          en: "Which major river was important to the development of the Indus Valley Civilization?",
          fil: "Ano ang pangunahing ilog na naging mahalaga sa pag-usbong ng Kabihasnang Indus?",
        },
        choices: [
          { en: "Nile River", fil: "Ilog Nile" },
          { en: "Huang He River", fil: "Ilog Huang He" },
          { en: "Indus River", fil: "Ilog Indus" },
          { en: "Euphrates River", fil: "Ilog Euphrates" },
        ],
        correctIndex: 2,
        explanation: {
          en: "The Indus River in South Asia supplied water and deposited fertile silt along its banks to support early settlements.",
          fil: "Ang Ilog Indus sa Timog Asya ang nagbigay ng tubig at matabang banlik na sumuporta sa mga pamayanan.",
        },
        hint: {
          en: "The civilization itself is named after this South Asian river.",
          fil: "Ipinangalan mismo ang kabihasnan sa pangunahing ilog na ito sa Timog Asya.",
        },
      },
      {
        id: "indus-valley-q2",
        prompt: {
          en: "Which of the following were two prominent ancient cities of the Indus Valley Civilization?",
          fil: "Alin sa sumusunod ang dalawang kilalang sinaunang lungsod ng Kabihasnang Indus?",
        },
        choices: [
          { en: "Harappa and Mohenjo-Daro", fil: "Harappa at Mohenjo-Daro" },
          { en: "Thebes and Memphis", fil: "Thebes at Memphis" },
          { en: "Ur and Babylon", fil: "Ur at Babylon" },
          { en: "Anyang and Luoyang", fil: "Anyang at Luoyang" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Harappa and Mohenjo-Daro are the two most famous planned urban centers of the Indus Valley Civilization.",
          fil: "Ang Harappa at Mohenjo-Daro ang dalawang pinakakilalang planadong lungsod ng Kabihasnang Indus.",
        },
      },
      {
        id: "indus-valley-q3",
        prompt: {
          en: "What is one important effect of the silt deposited by the flooding of the Indus River?",
          fil: "Ano ang pangunahing naidudulot ng banlik na dala ng pag-apaw ng Ilog Indus?",
        },
        choices: [
          { en: "It makes the climate colder.", fil: "Nagiging mas malamig ang klima." },
          { en: "It makes the soil more fertile.", fil: "Nagiging mas mataba ang lupa." },
          { en: "It destroys all crops.", fil: "Nawawala ang mga pananim." },
          { en: "It causes rivers to dry up.", fil: "Natutuyo ang mga ilog." },
        ],
        correctIndex: 1,
        explanation: {
          en: "Silt carried by floodwaters enriched the valley soil, making it ideal for farming and sustaining communities.",
          fil: "Ang banlik mula sa tubig-baha ay nagpapataba sa lupa kaya naging angkop ito sa pagsasaka.",
        },
      },
      {
        id: "indus-valley-q4",
        prompt: {
          en: "What do the organized arrangement of streets and buildings in Indus cities demonstrate?",
          fil: "Ano ang ipinakikita ng maayos na pagkakaayos ng mga kalsada at gusali sa mga lungsod ng Indus?",
        },
        choices: [
          { en: "A lack of planning", fil: "Kakulangan sa pagpaplano" },
          { en: "Dependence only on hunting", fil: "Pag-asa lamang sa pangangaso" },
          { en: "Organized urban planning", fil: "Organisadong pagpaplano ng lungsod" },
          { en: "The absence of permanent settlements", fil: "Kawalan ng permanenteng paninirahan" },
        ],
        correctIndex: 2,
        explanation: {
          en: "The systematic layout of streets and residential blocks proves that Indus inhabitants practiced careful urban planning.",
          fil: "Ipinakikita ng sistematikong kalsada at gusali na maingat na pinaplano ng mga taga-Indus ang kanilang lungsod.",
        },
      },
      {
        id: "indus-valley-q5",
        prompt: {
          en: "Which system helped manage water and maintain cleanliness in Indus cities?",
          fil: "Anong sistema ang nakatulong sa pamamahala ng tubig at pagpapanatili ng kalinisan sa mga lungsod ng Indus?",
        },
        choices: [
          { en: "Drainage system", fil: "Sistema ng paagusan" },
          { en: "Writing system", fil: "Sistema ng pagsulat" },
          { en: "Trading system", fil: "Sistema ng kalakalan" },
          { en: "Mining system", fil: "Sistema ng pagmimina" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Indus drainage systems carried away excess water and wastewater, keeping urban settlements clean and organized.",
          fil: "Nakatulong ang sistema ng paagusan sa pagdaloy at pag-aalis ng maruming tubig upang mapanatili ang kalinisan sa lungsod.",
        },
      },
    ],
  },

  "ancient-china": {
    lessonSlug: "ancient-china",
    themeTitle: {
      en: "Huang He Dike Defense",
      fil: "Pagtatanggol sa Dike ng Huang He",
    },
    themeTagline: {
      en: "Stamp the Imperial Seal onto the correct bamboo slip to raise all 5 dikes along the Yellow River.",
      fil: "Itatak ang Selyo ng Emperador sa tamang pirasong kawayan upang itayo ang 5 dike sa Ilog Huang He.",
    },
    mechanicBadge: { en: "Quiz #3", fil: "Pagsusulit #3" },
    questions: [
      {
        id: "ancient-china-q1",
        prompt: {
          en: "What is another name for the Huang He River?",
          fil: "Ano ang isa pang tawag sa Ilog Huang He?",
        },
        choices: [
          { en: "Blue River", fil: "Blue River" },
          { en: "Yellow River", fil: "Yellow River" },
          { en: "Red River", fil: "Red River" },
          { en: "White River", fil: "White River" },
        ],
        correctIndex: 1,
        explanation: {
          en: "The Huang He is also called the Yellow River (Dilaw na Ilog) because of the yellowish loess sediment carried in its waters.",
          fil: "Tinatawag ding Yellow River o Dilaw na Ilog ang Huang He dahil sa dilaw na banlik (loess) na dinadala nito.",
        },
        hint: {
          en: "Think of the color of the fine loess sediment carried by the river.",
          fil: "Isipin ang kulay ng pinong banlik na loess na dinadala ng ilog.",
        },
      },
      {
        id: "ancient-china-q2",
        prompt: {
          en: "What is the name of the fine, yellowish sediment or soil deposited by the Huang He River?",
          fil: "Ano ang tawag sa pinong dilaw na banlik o lupang idinideposito ng Ilog Huang He?",
        },
        choices: [
          { en: "Cuneiform", fil: "Cuneiform" },
          { en: "Loess", fil: "Loess" },
          { en: "Siltstone", fil: "Siltstone" },
          { en: "Delta", fil: "Delta" },
        ],
        correctIndex: 1,
        explanation: {
          en: "Loess is the fine, yellowish sediment deposited across the plains of the Huang He, making the soil fertile for farming.",
          fil: "Ang loess ay ang pinong dilaw na banlik na nagpapataba sa mga kapatagan sa paligid ng Huang He.",
        },
      },
      {
        id: "ancient-china-q3",
        prompt: {
          en: "Why was the fertile soil surrounding the Huang He River important?",
          fil: "Bakit naging mahalaga ang matabang lupa sa paligid ng Huang He?",
        },
        choices: [
          { en: "It supported agricultural activities.", fil: "Nakatulong ito sa pagsasaka." },
          { en: "It provided opportunities for mining.", fil: "Naging daan ito sa pagmimina." },
          { en: "It became the site of pyramid construction.", fil: "Naging lugar ito ng pagtatayo ng mga piramide." },
          { en: "It caused settlements to disappear.", fil: "Naging dahilan ito upang mawala ang mga pamayanan." },
        ],
        correctIndex: 0,
        explanation: {
          en: "Fertile loess plains allowed early Chinese communities to grow crops and build permanent agricultural settlements.",
          fil: "Nakatulong ang matabang lupa upang makapagtanim at makapagtatag ng permanenteng pamayanang agrikultural ang mga sinaunang Tsino.",
        },
      },
      {
        id: "ancient-china-q4",
        prompt: {
          en: "Who is mentioned in traditional accounts about flood control in ancient China?",
          fil: "Sino ang binabanggit sa tradisyonal na salaysay tungkol sa pagkontrol sa pagbaha sa Tsina?",
        },
        choices: [
          { en: "Hammurabi", fil: "Hammurabi" },
          { en: "Sargon I", fil: "Sargon I" },
          { en: "Emperor Yu", fil: "Emperador Yu" },
          { en: "Ashurbanipal", fil: "Ashurbanipal" },
        ],
        correctIndex: 2,
        explanation: {
          en: "Traditional Chinese accounts credit Emperor Yu with early flood-control efforts and building dikes along the Huang He.",
          fil: "Binabanggit sa mga tradisyonal na salaysay ng Tsina si Emperador Yu sa pagkontrol ng baha at pagtatayo ng mga dike.",
        },
      },
      {
        id: "ancient-china-q5",
        prompt: {
          en: "What is the term for the controlled distribution of water to agricultural fields?",
          fil: "Ano ang tawag sa sistematikong pagdaloy ng tubig patungo sa mga sakahan?",
        },
        choices: [
          { en: "Transportation", fil: "Transportasyon" },
          { en: "Irrigation", fil: "Irigasyon" },
          { en: "Urbanization", fil: "Urbanisasyon" },
          { en: "Migration", fil: "Migrasyon" },
        ],
        correctIndex: 1,
        explanation: {
          en: "Irrigation is the controlled distribution of water to agricultural fields to sustain crops and settlements.",
          fil: "Ang irigasyon ay ang kontroladong pagdaloy ng tubig patungo sa mga lupang sakahan.",
        },
      },
    ],
  },
};
