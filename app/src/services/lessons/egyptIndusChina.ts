import type { LessonContent } from "../types";

export const EGYPT_LESSON: LessonContent = {
  slug: "ancient-egypt",
  order: 2,
  title: {
    en: "Across Ancient Egypt",
    fil: "Sa Kabila ng Sinaunang Ehipto",
  },
  subtitle: {
    en: "Gift of the Nile: pharaohs, hieroglyphs, and eternal monuments",
    fil: "Handog ng Nilo: mga paraon, hieroglyphics, at walang-kupas na monumento",
  },
  era: { en: "c. 3100 BCE – 30 BCE", fil: "c. 3100 BCE – 30 BCE" },
  region: { en: "Nile River Valley (Northeast Africa)", fil: "Lambak ng Ilog Nilo (Hilagang-Silangang Aprika)" },
  estimatedMinutes: 15,
  hasQuiz: true,
  accentColor: "#B37A3A",
  introduction: {
    en: "The Greek historian Herodotus famously called Egypt the \"Gift of the Nile.\" Surrounded by protective deserts and nourished by predictable annual floods, Egyptian civilization endured for over three millennia under unified dynasties.",
    fil: "Tinawag ng Griyegong mananalaysay na si Herodotus ang Ehipto na \"Handog ng Nilo.\" Napapalibutan ng mga disyerto at binibiyayaan ng regular na pagbaha, tumagal ang kabihasnang Ehipto nang mahigit tatlong milenyo.",
  },
  objectives: [
    {
      en: "Analyze why the predictable flooding of the Nile made Egypt uniquely stable.",
      fil: "Masuri kung bakit naging matatag ang Ehipto dahil sa regular na pagbaha ng Ilog Nilo.",
    },
    {
      en: "Describe the roles of pharaohs, hieroglyphics, papyrus, mummification, and the pyramids.",
      fil: "Mailarawan ang papel ng mga paraon, hieroglyphics, papyrus, mummification, at mga piramide.",
    },
    {
      en: "Connect Egyptian engineering and medicine to scientific knowledge today.",
      fil: "Maiugnay ang inhenyeriya at medisina ng Ehipto sa makabagong kaalamang pang-agham.",
    },
  ],
  sections: [
    {
      id: "egypt-s1",
      heading: {
        en: "Pharaohs, Kingdoms & the Rhythm of the Nile",
        fil: "Mga Paraon, Kaharian, at Ritmo ng Nilo",
      },
      paragraphs: [
        {
          en: "Around 3100 BCE, King Menes (Narmer) united Upper and Lower Egypt into a single kingdom. Egyptians viewed the pharaoh as both political ruler and living deity responsible for maintaining Ma'at—cosmic order and harmony.",
          fil: "Noong humigit-kumulang 3100 BCE, pinag-isa ni Haring Menes (Narmer) ang Mataas at Mababang Ehipto. Itinuring ang paraon bilang pinunong pampolitika at buhay na diyos na nagpapanatili ng Ma'at o kaayusan.",
        },
        {
          en: "Egyptians developed a 365-day solar calendar aligned with the Nile's flood, planting, and harvest seasons, enabling disciplined taxation and grand state projects.",
          fil: "Bumuo ang mga Ehipsyo ng 365-araw na kalendaryong solar batay sa panahon ng baha, pagtatanim, at pag-aani sa Nilo.",
        },
      ],
      keyTakeaway: {
        en: "Natural barriers—the Sahara Desert and the Mediterranean Sea—shielded Egypt from frequent invasions and fostered cultural continuity.",
        fil: "Ang mga natural na hangganan tulad ng Disyerto ng Sahara ang nagprotekta sa Ehipto laban sa madalas na pananakop.",
      },
    },
    {
      id: "egypt-s2",
      heading: {
        en: "Hieroglyphs, Papyrus & Pyramid Engineering",
        fil: "Hieroglyphics, Papyrus, at Inhenyeriya ng Piramide",
      },
      paragraphs: [
        {
          en: "Egyptian scribes wrote sacred texts using hieroglyphs—pictorial symbols carved on temple walls or brushed onto papyrus reed scrolls. Centuries later, the Rosetta Stone unlocked the ability to translate them.",
          fil: "Gumamit ang mga eskriba ng hieroglyphics—mga sagradong larawang-titik na inukit sa templo o isinulat sa papyrus. Kalaunan, ang Rosetta Stone ang naging susi sa pag-unawa rito.",
        },
        {
          en: "The Great Pyramid of Giza, built for Pharaoh Khufu, showcased astonishing geometry, quarry logistics, and belief in the afterlife preserved through mummification.",
          fil: "Ang Dakilang Piramide ng Giza para kay Paraon Khufu ay nagpapakita ng pambihirang heometriya, organisasyon, at paniniwala sa kabilang-buhay sa pamamagitan ng mummification.",
        },
      ],
    },
  ],
  panoramas: [
    {
      id: "pano-egypt-1",
      title: {
        en: "360° Giza Plateau & Nile Horizon",
        fil: "360° Talampas ng Giza at Tanawin ng Nilo",
      },
      caption: {
        en: "Rotate around the monumental pyramids and click each marker to uncover Egyptian breakthroughs.",
        fil: "Iikot ang tanawin sa mga piramide at pindutin ang mga marka upang matuklasan ang mga ambag ng Ehipto.",
      },
      panoCoolUrl: { en: "", fil: "" },
      themePreset: "ancient-egypt",
      hotspots: [
        {
          id: "hs-egypt-1",
          yaw: 50,
          pitch: 22,
          title: { en: "Great Pyramid of Khufu", fil: "Dakilang Piramide ni Khufu" },
          description: {
            en: "Constructed from over two million limestone blocks aligned with true north.",
            fil: "Itinayo gamit ang mahigit dalawang milyong bloke ng batong-apog na nakahanay sa hilaga.",
          },
        },
        {
          id: "hs-egypt-2",
          yaw: 190,
          pitch: 5,
          title: { en: "Temple Hieroglyph Wall", fil: "Pader ng Hieroglyphics" },
          description: {
            en: "Combined phonetic sounds and pictograms to record royal decrees and prayers.",
            fil: "Pinagsama ang tunog at larawan upang itala ang mga utos ng hari at panalangin.",
          },
        },
        {
          id: "hs-egypt-3",
          yaw: 310,
          pitch: -6,
          title: { en: "Nile Papyrus Marshes", fil: "Latian ng Papyrus sa Nilo" },
          description: {
            en: "Papyrus reeds were woven into lightweight writing sheets, sandals, and river skiffs.",
            fil: "Ginamit ang halamang papyrus bilang papel, sandalyas, at maliliit na bangka.",
          },
        },
      ],
    },
  ],
  references: [
    "DepEd Grade 8 Araling Panlipunan Learning Module — Kabihasnang Ehipto.",
    "Wilkinson, T. (2010). The Rise and Fall of Ancient Egypt. Random House.",
    "British Museum — Ancient Egypt & The Rosetta Stone Collection.",
  ],
  kaiGuideQuestion: {
    en: "What does the building of the Great Pyramids reveal about how Ancient Egyptians organized labor, science, and religious beliefs?",
    fil: "Ano ang ipinapakita ng pagtatayo ng mga Dakilang Piramide tungkol sa organisasyon ng paggawa, agham, at paniniwala ng mga Sinaunang Ehipsyo?",
  },
};

export const INDUS_LESSON: LessonContent = {
  slug: "indus-valley",
  order: 3,
  title: {
    en: "Revolutionary Indus Valley",
    fil: "Rebolusyonaryong Lambak ng Indus",
  },
  subtitle: {
    en: "Master urban planners of Harappa and Mohenjo-daro",
    fil: "Mga dalubhasang tagaplano ng lungsod ng Harappa at Mohenjo-daro",
  },
  era: { en: "c. 2600 BCE – 1900 BCE", fil: "c. 2600 BCE – 1900 BCE" },
  region: { en: "Indus River Basin (Pakistan & NW India)", fil: "Lambak ng Ilog Indus (Pakistan at Hilagang-Kanlurang India)" },
  estimatedMinutes: 14,
  hasQuiz: true,
  accentColor: "#4A8CB0",
  introduction: {
    en: "Along the fertile banks of the Indus River rose two remarkably modern-looking ancient cities: Harappa and Mohenjo-daro. Unlike other ancient empires focused on royal tombs, the Indus Valley excelled in civic engineering, sanitation, and standardized trade.",
    fil: "Sa matabang pampang ng Ilog Indus umusbong ang dalawang maunlad na lungsod: ang Harappa at Mohenjo-daro. Kilala ang Lambak ng Indus sa mahusay na pagpaplano ng lungsod, kalinisan, at pamantayang kalakalan.",
  },
  objectives: [
    {
      en: "Examine the grid street plans, citadels, and drainage systems of Harappa and Mohenjo-daro.",
      fil: "Masuri ang grid pattern ng kalsada, citadel, at sistemang paagusan ng Harappa at Mohenjo-daro.",
    },
    {
      en: "Identify Indus trade artifacts including standardized weights and carved steatite seals.",
      fil: "Matukoy ang mga kagamitang pangkalakalan tulad ng pantay na timbangan at mga selyong bato.",
    },
    {
      en: "Evaluate theories explaining the decline of the Indus Valley civilization.",
      fil: "Masuri ang mga teorya tungkol sa paghina ng kabihasnang Lambak ng Indus.",
    },
  ],
  sections: [
    {
      id: "indus-s1",
      heading: {
        en: "Planned Grid Cities & Public Sanitation",
        fil: "Planadong Lungsod at Sistemang Pangkalinisan",
      },
      paragraphs: [
        {
          en: "Harappa and Mohenjo-daro were built using uniform baked bricks arranged along wide north-south and east-west avenues meeting at right angles. Almost every home connected to covered street drains and wells.",
          fil: "Ang Harappa at Mohenjo-daro ay itinayo gamit ang magkakasukat na ladrilyo sa mga tuwid na kalsadang nakadisenyo sa grid pattern. Halos bawat tahanan ay may koneksyon sa maayos na paagusan at balon.",
        },
        {
          en: "Perched atop a fortified mud-brick platform called the citadel stood public granaries and the famous Great Bath of Mohenjo-daro, likely used for ritual purification.",
          fil: "Sa mataas na bahagi na tinatawag na citadel matatagpuan ang mga bodega ng butil at ang tanyag na Great Bath ng Mohenjo-daro.",
        },
      ],
      keyTakeaway: {
        en: "The Indus Valley civilization prioritized everyday public infrastructure—drainage, uniform bricks, and clean water—millennia before modern urban planning.",
        fil: "Pinahalagahan ng kabihasnang Indus ang imprastrakturang pampubliko tulad ng malinis na tubig at paagusan libong taon bago ang makabagong panahon.",
      },
    },
    {
      id: "indus-s2",
      heading: {
        en: "Trade Seals, Weights & Unsolved Mysteries",
        fil: "Selyong Pangkalakalan, Timbangan, at Misteryo",
      },
      paragraphs: [
        {
          en: "Indus artisans carved miniature stone seals depicting bulls, unicorns, and undeciphered script to stamp cotton and bead shipments traded as far away as Mesopotamia.",
          fil: "Nag-ukit ang mga manggagawa ng maliliit na selyong bato na may larawan ng hayop at hindi pa nababasang sulat upang tatakan ang kanilang mga kalakal hanggang Mesopotamia.",
        },
        {
          en: "Around 1900 BCE, the major cities gradually declined. Archaeologists point to shifting river courses, prolonged monsoon droughts, and disrupted trade rather than a single sudden catastrophe.",
          fil: "Noong humigit-kumulang 1900 BCE, unti-unting humina ang mga lungsod dahil sa pagbabago ng daloy ng ilog, tagtuyot, at paghina ng kalakalan.",
        },
      ],
    },
  ],
  panoramas: [
    {
      id: "pano-indus-1",
      title: {
        en: "360° Mohenjo-daro Great Bath & Lower Town",
        fil: "360° Great Bath at Mababang Lungsod ng Mohenjo-daro",
      },
      caption: {
        en: "Inspect the baked-brick civic engineering and ancient drainage channels of Mohenjo-daro.",
        fil: "Siyasatin ang mga gawa sa ladrilyong imprastraktura at sinaunang paagusan ng Mohenjo-daro.",
      },
      panoCoolUrl: { en: "", fil: "" },
      themePreset: "indus-valley",
      hotspots: [
        {
          id: "hs-indus-1",
          yaw: 15,
          pitch: 8,
          title: { en: "The Great Bath", fil: "Ang Great Bath" },
          description: {
            en: "Waterproofed with natural bitumen tar, this sunken brick pool likely hosted community rituals.",
            fil: "Sinelyuhan ng natural na bitumen upang hindi tumagas ang tubig para sa mga ritwal.",
          },
        },
        {
          id: "hs-indus-2",
          yaw: 145,
          pitch: -5,
          title: { en: "Covered Brick Drains", fil: "May Takip na Paagusan" },
          description: {
            en: "Inspection stones allowed workers to clean underground drainage channels regularly.",
            fil: "May mga batong takip na madaling buksan upang linisin ang kanal ng lungsod.",
          },
        },
        {
          id: "hs-indus-3",
          yaw: 270,
          pitch: 12,
          title: { en: "Citadel Granary", fil: "Bodega sa Citadel" },
          description: {
            en: "Elevated airflow ducts kept stored wheat and barley dry during humid monsoon months.",
            fil: "May daluyan ng hangin upang manatiling tuyo ang imbakan ng trigo at sebada.",
          },
        },
      ],
    },
  ],
  references: [
    "DepEd Grade 8 Araling Panlipunan Learning Module — Kabihasnang Indus.",
    "Kenoyer, J. M. (1998). Ancient Cities of the Indus Valley Civilization. Oxford University Press.",
    "UNESCO World Heritage Centre — Archaeological Ruins at Moenjodaro.",
  ],
  kaiGuideQuestion: {
    en: "What modern city-planning lessons can Filipino towns and cities still learn from the sanitation and grid design of Mohenjo-daro?",
    fil: "Anong mga aral sa pagpaplano ng lungsod ang maaari pa ring matutunan ng mga bayan at lungsod sa Pilipinas mula sa Mohenjo-daro?",
  },
};

export const CHINA_LESSON: LessonContent = {
  slug: "ancient-china",
  order: 4,
  title: {
    en: "Ancient China and Beyond",
    fil: "Sinaunang Tsina at Higit Pa",
  },
  subtitle: {
    en: "Yellow River dynasties, philosophies, and the Silk Road",
    fil: "Mga dinastiya ng Ilog Dilaw, pilosopiya, at ang Silk Road",
  },
  era: { en: "c. 1600 BCE – 220 CE", fil: "c. 1600 BCE – 220 CE" },
  region: { en: "Huang He & Yangtze River Basins (East Asia)", fil: "Lambak ng Huang He at Yangtze (Silangang Asya)" },
  estimatedMinutes: 15,
  hasQuiz: true,
  accentColor: "#016180",
  introduction: {
    en: "Cradled by the Huang He (Yellow River) and Yangtze River, Ancient China developed one of the world's longest continuous civilizations. Across the Shang, Zhou, Qin, and Han dynasties, Chinese thinkers and inventors reshaped global trade, science, and governance.",
    fil: "Sa paligid ng Ilog Huang He at Yangtze umusbong ang isa sa pinakamatagal na tuloy-tuloy na kabihasnan sa mundo. Mula sa Dinastiyang Shang, Zhou, Qin, hanggang Han, binago ng Sinaunang Tsina ang kalakalan, agham, at pamamahala.",
  },
  objectives: [
    {
      en: "Trace the succession of the Shang, Zhou, Qin, and Han dynasties and the Mandate of Heaven.",
      fil: "Matunton ang pagkakasunod ng mga Dinastiyang Shang, Zhou, Qin, at Han at ang Mandate of Heaven.",
    },
    {
      en: "Compare core philosophies—Confucianism, Daoism, and Legalism—and their influence on society.",
      fil: "Maihambing ang Confucianism, Daoism, at Legalism at ang impluwensya nito sa lipunan.",
    },
    {
      en: "Recognize enduring Chinese inventions including papermaking, silk, the compass, and the Silk Road.",
      fil: "Makilala ang mga ambag ng Tsina tulad ng papel, seda, kompas, at ang Silk Road.",
    },
  ],
  sections: [
    {
      id: "china-s1",
      heading: {
        en: "Dynasties & the Mandate of Heaven",
        fil: "Mga Dinastiya at ang Mandate of Heaven",
      },
      paragraphs: [
        {
          en: "The Shang Dynasty mastered bronze casting and oracle bone calligraphy—the ancestor of modern Chinese characters. The Zhou Dynasty introduced the Mandate of Heaven, teaching that rulers keep authority only while governing justly.",
          fil: "Naging dalubhasa ang Dinastiyang Shang sa tanso at pagsulat sa oracle bones. Ipinakilala naman ng Dinastiyang Zhou ang Mandate of Heaven—ang paniniwalang mananatili lamang sa kapangyarihan ang pinuno kung siya ay makatarungan.",
        },
        {
          en: "Emperor Qin Shi Huang unified China in 221 BCE, standardizing currency, weights, and script while linking northern border fortifications into the early Great Wall.",
          fil: "Pinag-isa ni Emperador Qin Shi Huang ang Tsina noong 221 BCE, nagtakda ng iisang salapi at pagsulat, at pinagdugtong ang mga pader na naging simula ng Great Wall.",
        },
      ],
      keyTakeaway: {
        en: "The Dynastic Cycle linked natural disasters or corruption to the loss of moral legitimacy, encouraging accountable rule.",
        fil: "Iniuugnay ng Dynastic Cycle ang katiwalian o sakuna sa pagkawala ng basbas ng langit sa isang pinuno.",
      },
    },
    {
      id: "china-s2",
      heading: {
        en: "Philosophies, Inventions & the Silk Road",
        fil: "Mga Pilosopiya, Imbensyon, at ang Silk Road",
      },
      paragraphs: [
        {
          en: "Confucius taught filial piety, education, and ethical leadership; Laozi's Daoism emphasized harmony with nature. Under the Han Dynasty, scholar-officials earned government posts through civil service exams.",
          fil: "Itinuro ni Confucius ang paggalang sa pamilya, edukasyon, at marangal na pamumuno; itinuro ng Daoism ang pakikiisa sa kalikasan. Sa Dinastiyang Han, ipinatupad ang civil service exams.",
        },
        {
          en: "Han innovations—paper, the magnetic compass, seismoscopes, and fine silk—traveled along the Silk Road, connecting East Asia to India, Persia, and the Roman Empire.",
          fil: "Ang mga imbensyon tulad ng papel, kompas, at seda ay kumalat sa pamamagitan ng Silk Road na nag-ugnay sa Silangang Asya hanggang Europa.",
        },
      ],
    },
  ],
  panoramas: [
    {
      id: "pano-china-1",
      title: {
        en: "360° Northern Watchtower & Silk Road Pass",
        fil: "360° Bantayang Tore at Daang Silk Road",
      },
      caption: {
        en: "Look across the mountain frontier and explore hotspots from the Qin and Han eras.",
        fil: "Tanawin ang hangganan ng kabundukan at galugarin ang mga hotspot mula sa panahon ng Qin at Han.",
      },
      panoCoolUrl: { en: "", fil: "" },
      themePreset: "ancient-china",
      hotspots: [
        {
          id: "hs-china-1",
          yaw: 30,
          pitch: 16,
          title: { en: "Beacon Watchtower", fil: "Toreng Hudyat ng Usok" },
          description: {
            en: "Guards used smoke signals by day and fire beacons by night to relay messages rapidly along the frontier.",
            fil: "Gumamit ang mga bantay ng usok sa araw at apoy sa gabi upang magpadala ng mabilis na mensahe.",
          },
        },
        {
          id: "hs-china-2",
          yaw: 160,
          pitch: 2,
          title: { en: "Silk Road Caravan", fil: "Karaban ng Silk Road" },
          description: {
            en: "Merchants exchanged Chinese silk, tea, and paper for glass, spices, and new ideas from across Eurasia.",
            fil: "Nagpalitan ang mga mangangalakal ng seda, tsaa, at papel kapalit ng pampalasa at bagong kaalaman.",
          },
        },
        {
          id: "hs-china-3",
          yaw: 280,
          pitch: -3,
          title: { en: "Han Paper & Woodblock Scroll", fil: "Papel at Kaligrapiya ng Han" },
          description: {
            en: "Cai Lun's papermaking technique made books affordable and accelerated education worldwide.",
            fil: "Pinadali ng paggawa ng papel ni Cai Lun ang pagpapalaganap ng kaalaman sa buong mundo.",
          },
        },
      ],
    },
  ],
  references: [
    "DepEd Grade 8 Araling Panlipunan Learning Module — Kabihasnang Tsino.",
    "Ebrey, P. B. (2010). The Cambridge Illustrated History of China. Cambridge University Press.",
    "UNESCO Silk Roads Programme — Historical Routes & Cultural Exchange.",
  ],
  kaiGuideQuestion: {
    en: "How did the Silk Road do more than move physical goods—and how do ideas like Confucian ethics or papermaking still shape Asia today?",
    fil: "Paano naging higit pa sa palitan ng produkto ang Silk Road—at paano pa rin nakakaimpluwensya ngayon ang mga ideya tulad ng Confucianism at paggawa ng papel?",
  },
};
