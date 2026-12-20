import type { QuizBank, QuizLessonSlug } from "./types";

export const QUIZ_BANKS: Record<QuizLessonSlug, QuizBank> = {
  mesopotamia: {
    lessonSlug: "mesopotamia",
    themeTitle: {
      en: "Clay Tablet Trials",
      fil: "Pagsubok ng Tabletang Luwad",
    },
    themeTagline: {
      en: "Ascend the Ziggurat of Ur by decoding each clay tablet challenge.",
      fil: "Umakyat sa Ziggurat ng Ur sa pamamagitan ng pagsagot sa bawat tabletang luwad.",
    },
    mechanicBadge: { en: "Ziggurat Ascent · 5 Tablets", fil: "Pag-akyat sa Ziggurat · 5 Tableta" },
    questions: [
      {
        id: "mesopotamia-q1",
        prompt: {
          en: "Which two rivers bordered and nourished the fertile lands of ancient Mesopotamia?",
          fil: "Aling dalawang ilog ang nagbigay-buhay sa matabang lupain ng sinaunang Mesopotamia?",
        },
        choices: [
          { en: "Tigris and Euphrates", fil: "Tigris at Euphrates" },
          { en: "Nile and Jordan", fil: "Nilo at Jordan" },
          { en: "Indus and Ganges", fil: "Indus at Ganges" },
          { en: "Huang He and Yangtze", fil: "Huang He at Yangtze" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Mesopotamia literally means \"land between rivers,\" referring to the Tigris and Euphrates.",
          fil: "Ang Mesopotamia ay nangangahulugang \"lupain sa pagitan ng mga ilog,\" na tumutukoy sa Tigris at Euphrates.",
        },
        hint: { en: "Think of the Fertile Crescent in modern-day Iraq.", fil: "Isipin ang Fertile Crescent sa kasalukuyang Iraq." },
      },
      {
        id: "mesopotamia-q2",
        prompt: {
          en: "What wedge-shaped writing system did Sumerian scribes press onto clay tablets?",
          fil: "Anong hugis-kalso na sistema ng pagsulat ang ginamit ng mga eskribang Sumerian sa luwad?",
        },
        choices: [
          { en: "Cuneiform", fil: "Cuneiform" },
          { en: "Hieroglyphics", fil: "Hieroglyphics" },
          { en: "Sanskrit", fil: "Sanskrit" },
          { en: "Calligraphy", fil: "Kaligrapiya" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Cuneiform is recognized as the world's earliest writing system, created in Sumer around 3200 BCE.",
          fil: "Ang cuneiform ang pinakaunang sistema ng pagsulat sa mundo na nilikha sa Sumer.",
        },
      },
      {
        id: "mesopotamia-q3",
        prompt: {
          en: "What was the towering stepped mud-brick temple at the heart of a Sumerian city-state?",
          fil: "Ano ang mataas na templong gawa sa luwad na nakatayo sa gitna ng lungsod-estado ng Sumer?",
        },
        choices: [
          { en: "Ziggurat", fil: "Ziggurat" },
          { en: "Pyramid", fil: "Piramide" },
          { en: "Citadel", fil: "Citadel" },
          { en: "Pagoda", fil: "Pagoda" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Ziggurats served as religious shrines dedicated to the city's patron deity and civic centers.",
          fil: "Ang ziggurat ang nagsilbing templo at sentrong panrelihiyon at pampamayanan ng Sumer.",
        },
      },
      {
        id: "mesopotamia-q4",
        prompt: {
          en: "Why was King Hammurabi's Code historically significant?",
          fil: "Bakit mahalaga sa kasaysayan ang Kodigo ni Haring Hammurabi?",
        },
        choices: [
          { en: "It publicly inscribed uniform written laws across the Babylonian Empire", fil: "Inilathala nito ang nakasulat na batas para malaman ng lahat sa Imperyong Babylon" },
          { en: "It abolished all taxes for merchants and farmers", fil: "Inalis nito ang lahat ng buwis ng mga mamamayan" },
          { en: "It established democratic elections in Ur", fil: "Nagtatag ito ng demokratikong halalan sa Ur" },
          { en: "It banned the use of clay tablets", fil: "Ipinagbawal nito ang paggamit ng tabletang luwad" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Hammurabi's 282 laws were carved on stone steles so citizens knew the legal code and penalties.",
          fil: "Ang 282 batas ni Hammurabi ay iniukit sa bato upang maging malinaw ang mga tuntunin at parusa.",
        },
      },
      {
        id: "mesopotamia-q5",
        prompt: {
          en: "Which mathematical legacy from Mesopotamia do we still use to tell time today?",
          fil: "Aling pamana sa matematika ng Mesopotamia ang ginagamit pa rin natin sa pag-oras ngayon?",
        },
        choices: [
          { en: "The base-60 number system (60 minutes per hour)", fil: "Sistemang base-60 (60 minuto sa isang oras)" },
          { en: "Roman numerals", fil: "Mga numerong Romano" },
          { en: "Binary code", fil: "Binary code" },
          { en: "The metric meter", fil: "Sistemang metriko" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Sumerian and Babylonian astronomers used a base-60 system, giving us 60-second minutes, 60-minute hours, and 360-degree circles.",
          fil: "Ginamit ng mga Sumerian ang base-60 na pinagmulan ng 60 segundo, 60 minuto, at 360 digri.",
        },
      },
    ],
  },

  "ancient-egypt": {
    lessonSlug: "ancient-egypt",
    themeTitle: {
      en: "Hieroglyph Vault",
      fil: "Lihim na Silid ng Hieroglyphics",
    },
    themeTagline: {
      en: "Unlock all 5 sacred chamber seals inside the Pyramid of Knowledge.",
      fil: "Buksan ang 5 sagradong selyo sa loob ng Piramide ng Karunungan.",
    },
    mechanicBadge: { en: "Chamber Locks · 5 Seals", fil: "Selyo ng Silid · 5 Hamon" },
    questions: [
      {
        id: "ancient-egypt-q1",
        prompt: {
          en: "Why did Herodotus call Ancient Egypt the \"Gift of the Nile\"?",
          fil: "Bakit tinawag ni Herodotus ang Sinaunang Ehipto na \"Handog ng Nilo\"?",
        },
        choices: [
          { en: "Predictable annual Nile floods provided fertile silt and water in a desert", fil: "Nagbigay ng matabang banlik at tubig ang regular na pagbaha ng Nilo sa disyerto" },
          { en: "The Nile contained gold nuggets on every bank", fil: "Puno ng ginto ang bawat pampang ng Nilo" },
          { en: "The Nile connected Egypt directly to Ancient China", fil: "Direktang nag-uugnay ang Nilo sa Ehipto at Tsina" },
          { en: "No rains ever fell anywhere in Africa", fil: "Hindi kailanman umulan sa buong Aprika" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Without the Nile's annual floodwaters and fertile soil, agriculture and cities could not have thrived in the Sahara region.",
          fil: "Kung wala ang tubig at matabang lupa ng Nilo, hindi uusbong ang agrikultura at mga lungsod ng Ehipto.",
        },
      },
      {
        id: "ancient-egypt-q2",
        prompt: {
          en: "Which ruler is credited with uniting Upper and Lower Egypt around 3100 BCE?",
          fil: "Sino ang pinunong nag-isa sa Mataas at Mababang Ehipto noong humigit-kumulang 3100 BCE?",
        },
        choices: [
          { en: "King Menes (Narmer)", fil: "Haring Menes (Narmer)" },
          { en: "King Hammurabi", fil: "Haring Hammurabi" },
          { en: "Emperor Qin Shi Huang", fil: "Emperador Qin Shi Huang" },
          { en: "Alexander the Great", fil: "Alexander the Great" },
        ],
        correctIndex: 0,
        explanation: {
          en: "King Menes (often identified with Narmer) united the two regions and founded Egypt's First Dynasty.",
          fil: "Pinag-isa ni Haring Menes (Narmer) ang dalawang kaharian at itinatag ang Unang Dinastiya.",
        },
      },
      {
        id: "ancient-egypt-q3",
        prompt: {
          en: "What plant growing along the Nile was processed into lightweight writing scrolls?",
          fil: "Anong halaman sa Nilo ang ginawang manipis na papel na sulatan ng mga Ehipsyo?",
        },
        choices: [
          { en: "Papyrus", fil: "Papyrus" },
          { en: "Bamboo", fil: "Kawayan" },
          { en: "Olive bark", fil: "Balat ng oliba" },
          { en: "Cedar wood", fil: "Kahoy ng sedro" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Strips of papyrus reeds were pressed together into smooth sheets—the ancestor of our word \"paper.\"",
          fil: "Pinagdugtong ang halamang papyrus upang makagawa ng sulatan—pinagmulan ng salitang \"paper.\"",
        },
      },
      {
        id: "ancient-egypt-q4",
        prompt: {
          en: "What famous artifact enabled modern scholars to finally translate Egyptian hieroglyphs?",
          fil: "Anong tanyag na natuklasang bato ang naging susi upang mabasa ang hieroglyphics?",
        },
        choices: [
          { en: "The Rosetta Stone", fil: "Ang Rosetta Stone" },
          { en: "The Stele of Hammurabi", fil: "Ang Stele ni Hammurabi" },
          { en: "Oracle Bones", fil: "Oracle Bones" },
          { en: "Indus Steatite Seals", fil: "Mga Selyo ng Indus" },
        ],
        correctIndex: 0,
        explanation: {
          en: "The Rosetta Stone bore the same royal decree in Hieroglyphs, Demotic, and Ancient Greek.",
          fil: "Taglay ng Rosetta Stone ang iisang mensahe sa tatlong sulat: Hieroglyphics, Demotic, at Griyego.",
        },
      },
      {
        id: "ancient-egypt-q5",
        prompt: {
          en: "What was the primary purpose of mummification and the Great Pyramids?",
          fil: "Ano ang pangunahing layunin ng mummification at mga Dakilang Piramide?",
        },
        choices: [
          { en: "To preserve the pharaoh's body and honor their journey to the afterlife", fil: "Upang mapreserba ang katawan ng paraon at ihanda sila sa kabilang-buhay" },
          { en: "To store irrigation water during winter", fil: "Upang mag-imbak ng tubig sa taglamig" },
          { en: "To serve as public marketplaces for caravans", fil: "Upang magsilbing pamilihan ng mga mangangalakal" },
          { en: "To house maritime lighthouses", fil: "Upang magsilbing parola ng mga barko" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Egyptians believed preserving the body allowed the soul to continue living in the afterlife.",
          fil: "Naniniwala ang mga Ehipsyo na ang pagpreserba sa katawan ay mahalaga para sa kabilang-buhay.",
        },
      },
    ],
  },

  "indus-valley": {
    lessonSlug: "indus-valley",
    themeTitle: {
      en: "Citadel Grid Challenge",
      fil: "Hamon ng Citadel Grid",
    },
    themeTagline: {
      en: "Activate every sector of Mohenjo-daro's master urban grid.",
      fil: "Paganahin ang bawat sektor ng planadong lungsod ng Mohenjo-daro.",
    },
    mechanicBadge: { en: "Urban Grid · 5 Sectors", fil: "Grid ng Lungsod · 5 Sektor" },
    questions: [
      {
        id: "indus-valley-q1",
        prompt: {
          en: "Which two famous twin archaeological cities represent the height of the Indus Valley civilization?",
          fil: "Aling dalawang tanyag na lungsod ang kumakatawan sa rurok ng kabihasnang Lambak ng Indus?",
        },
        choices: [
          { en: "Harappa and Mohenjo-daro", fil: "Harappa at Mohenjo-daro" },
          { en: "Ur and Babylon", fil: "Ur at Babylon" },
          { en: "Thebes and Memphis", fil: "Thebes at Memphis" },
          { en: "Anyang and Chang'an", fil: "Anyang at Chang'an" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Harappa and Mohenjo-daro showcased remarkably uniform urban planning across hundreds of kilometers.",
          fil: "Ang Harappa at Mohenjo-daro ang dalawang pinakatanyag at planadong lungsod ng Lambak ng Indus.",
        },
      },
      {
        id: "indus-valley-q2",
        prompt: {
          en: "What architectural feature made Indus Valley cities extraordinarily advanced for their era?",
          fil: "Anong katangiang pang-arkitektura ang nagpatingkad sa kaunlaran ng mga lungsod ng Indus?",
        },
        choices: [
          { en: "Right-angle grid streets with covered brick drainage and household wells", fil: "Grid pattern na kalsada, may takip na paagusan, at balon sa mga tahanan" },
          { en: "Tall marble colosseums", fil: "Matataas na marmol na koliseo" },
          { en: "Hanging terraced gardens", fil: "Mga nakabiting hardin" },
          { en: "Stone aqueduct arches across mountains", fil: "Mga batong akwedukto sa kabundukan" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Indus urban engineers built standardized baked-brick homes connected to covered civic sewers.",
          fil: "Gumawa ang mga inhinyero ng Indus ng planadong kalsada at maayos na sistemang pangkalinisan.",
        },
      },
      {
        id: "indus-valley-q3",
        prompt: {
          en: "What was the elevated, fortified district of an Indus city that housed granaries and the Great Bath?",
          fil: "Ano ang mataas at napapaderang bahagi ng lungsod ng Indus kung saan naroon ang Great Bath?",
        },
        choices: [
          { en: "The Citadel", fil: "Ang Citadel" },
          { en: "The Acropolis", fil: "Ang Acropolis" },
          { en: "The Forbidden City", fil: "Ang Forbidden City" },
          { en: "The Agora", fil: "Ang Agora" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Built on massive mud-brick platforms, the citadel protected civic structures from river floods.",
          fil: "Ang citadel ay nakatayo sa mataas na plataporma upang protektahan ang mahahalagang gusali laban sa baha.",
        },
      },
      {
        id: "indus-valley-q4",
        prompt: {
          en: "How did Indus Valley merchants authenticate shipments and ensure fair trade?",
          fil: "Paano tiniyak ng mga mangangalakal ng Indus ang patas at malinaw na kalakalan?",
        },
        choices: [
          { en: "Carved stone seals and standardized stone weights", fil: "Mga inukit na selyong bato at pantay-pantay na timbangan" },
          { en: "Printed paper banknotes", fil: "Mga nakaimprentang perang papel" },
          { en: "Gold coins stamped with emperors", fil: "Mga gintong barya ng emperador" },
          { en: "Silk banners", fil: "Mga bandilang seda" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Uniform cubic weights and intricate steatite seals have even been excavated in ancient Mesopotamian ports.",
          fil: "Natagpuan pa ang kanilang mga selyong bato at pamantayang timbangan hanggang sa Mesopotamia.",
        },
      },
      {
        id: "indus-valley-q5",
        prompt: {
          en: "What remains one of the biggest mysteries of the Indus Valley civilization today?",
          fil: "Ano ang nananatiling isa sa pinakamalaking misteryo ng kabihasnang Lambak ng Indus hanggang ngayon?",
        },
        choices: [
          { en: "Its pictographic script has still not been definitively deciphered", fil: "Hindi pa rin lubos na nababasa o naisasalin ang sistema ng pagsulat nito" },
          { en: "No buildings have ever been excavated", fil: "Wala pang gusaling nahuhukay" },
          { en: "It had no access to any rivers", fil: "Wala itong anumang ilog" },
          { en: "It lasted less than 50 years", fil: "Tumagal lamang ito nang wala pang 50 taon" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Because inscriptions are short and no bilingual key like the Rosetta Stone has been found, Indus script remains undeciphered.",
          fil: "Maikli lamang ang mga inskripsyon at walang katumbas na Rosetta Stone kaya hindi pa ito lubos na nababasa.",
        },
      },
    ],
  },

  "ancient-china": {
    lessonSlug: "ancient-china",
    themeTitle: {
      en: "Silk Road Expedition",
      fil: "Ekspedisyon sa Silk Road",
    },
    themeTagline: {
      en: "Guide your imperial caravan safely through 5 historic dynasty checkpoints.",
      fil: "Gabayan ang iyong karaban sa 5 makasaysayang himpilan ng mga dinastiya.",
    },
    mechanicBadge: { en: "Caravan Route · 5 Checkpoints", fil: "Ruta ng Karaban · 5 Himpilan" },
    questions: [
      {
        id: "ancient-china-q1",
        prompt: {
          en: "Along which major river did China's earliest dynasties—the Shang and Zhou—flourish?",
          fil: "Sa pampang ng aling pangunahing ilog umusbong ang mga unang dinastiya ng Tsina (Shang at Zhou)?",
        },
        choices: [
          { en: "Huang He (Yellow River)", fil: "Huang He (Ilog Dilaw)" },
          { en: "Euphrates River", fil: "Ilog Euphrates" },
          { en: "Nile River", fil: "Ilog Nilo" },
          { en: "Indus River", fil: "Ilog Indus" },
        ],
        correctIndex: 0,
        explanation: {
          en: "The Huang He deposited fertile yellowish loess soil across the North China Plain.",
          fil: "Nag-iwan ang Huang He ng matabang dilaw na lupang loess na nagbunsod ng agrikultura sa Tsina.",
        },
      },
      {
        id: "ancient-china-q2",
        prompt: {
          en: "What political principle introduced by the Zhou Dynasty justified a ruler's right to govern based on virtue?",
          fil: "Anong prinsipyong pampolitika mula sa Dinastiyang Zhou ang nagpapatunay na dapat maging makatarungan ang pinuno?",
        },
        choices: [
          { en: "The Mandate of Heaven", fil: "Ang Mandate of Heaven" },
          { en: "The Code of Hammurabi", fil: "Ang Kodigo ni Hammurabi" },
          { en: "The Caste System", fil: "Ang Sistemang Caste" },
          { en: "Direct Democracy", fil: "Direktang Demokrasya" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Under the Mandate of Heaven, unjust or corrupt rulers lost divine approval and could be replaced by a new dynasty.",
          fil: "Ayon sa Mandate of Heaven, nawawalan ng basbas ng langit ang pinunong tiwali o malupit.",
        },
      },
      {
        id: "ancient-china-q3",
        prompt: {
          en: "Which ancient Chinese philosophy emphasized respect for family, education, and moral leadership?",
          fil: "Aling sinaunang pilosopiyang Tsino ang nagbigay-diin sa paggalang sa pamilya, edukasyon, at marangal na pamumuno?",
        },
        choices: [
          { en: "Confucianism", fil: "Confucianism" },
          { en: "Stoicism", fil: "Stoicism" },
          { en: "Epicureanism", fil: "Epicureanism" },
          { en: "Mercantilism", fil: "Merkantilismo" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Confucius taught that social harmony grows from ethical relationships, filial piety, and lifelong learning.",
          fil: "Itinuro ni Confucius na ang kaayusan ng lipunan ay nagmumula sa mabuting asal, paggalang sa magulang, at edukasyon.",
        },
      },
      {
        id: "ancient-china-q4",
        prompt: {
          en: "Which dynasty unified China under Emperor Qin Shi Huang and standardized currency, weights, and script?",
          fil: "Aling dinastiya ang nag-isa sa Tsina sa ilalim ni Qin Shi Huang at nagtakda ng iisang salapi at pagsulat?",
        },
        choices: [
          { en: "Qin Dynasty", fil: "Dinastiyang Qin" },
          { en: "Shang Dynasty", fil: "Dinastiyang Shang" },
          { en: "Ming Dynasty", fil: "Dinastiyang Ming" },
          { en: "Tang Dynasty", fil: "Dinastiyang Tang" },
        ],
        correctIndex: 0,
        explanation: {
          en: "Though brief (221–206 BCE), the Qin Dynasty unified warring states and began linking the Great Wall.",
          fil: "Pinag-isa ng Dinastiyang Qin ang mga naglalabang estado at sinimulan ang pagdurugtong ng Great Wall.",
        },
      },
      {
        id: "ancient-china-q5",
        prompt: {
          en: "What overland trade network linked Han China with Central Asia, India, Persia, and the Mediterranean?",
          fil: "Anong malawak na ruta ng kalakalan ang nag-ugnay sa Tsina patungong Gitnang Asya, India, at Europa?",
        },
        choices: [
          { en: "The Silk Road", fil: "Ang Silk Road" },
          { en: "The Amber Highway", fil: "Ang Amber Highway" },
          { en: "The Royal Canal", fil: "Ang Royal Canal" },
          { en: "The Spice Strait", fil: "Ang Spice Strait" },
        ],
        correctIndex: 0,
        explanation: {
          en: "The Silk Road carried silk, paper, spices, philosophies, and technologies across Eurasia for centuries.",
          fil: "Dinala ng Silk Road ang seda, papel, pampalasa, at iba't ibang kultura sa buong Eurasia.",
        },
      },
    ],
  },
};
