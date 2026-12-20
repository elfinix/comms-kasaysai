import type { LessonContent } from "../types";

export const INTRO_LESSON: LessonContent = {
  slug: "introduction",
  order: 0,
  title: {
    en: "A Civil Introduction",
    fil: "Isang Panimulang Sibilisasyon",
  },
  subtitle: {
    en: "How river valleys sparked humanity's earliest organized societies",
    fil: "Paano nagsimula ang mga unang kabihasnan sa mga lambak-ilog",
  },
  era: { en: "c. 8000 BCE – 3000 BCE", fil: "c. 8000 BCE – 3000 BCE" },
  region: { en: "Ancient River Valleys", fil: "Mga Sinaunang Lambak-Ilog" },
  estimatedMinutes: 8,
  hasQuiz: false,
  accentColor: "#016180",
  introduction: {
    en: "Welcome to KASAYSAI! Before exploring Mesopotamia, Ancient Egypt, the Indus Valley, and Ancient China, let's understand why early humans settled near rivers and how villages grew into thriving civilizations.",
    fil: "Maligayang pagdating sa KASAYSAI! Bago natin lakbayin ang Mesopotamia, Sinaunang Ehipto, Lambak ng Indus, at Sinaunang Tsina, alamin muna natin kung bakit nanirahan malapit sa ilog ang mga sinaunang tao at paano lumago ang mga pamayanan bilang kabihasnan.",
  },
  sections: [
    {
      id: "intro-s1",
      heading: {
        en: "From Nomadic Life to River Settlements",
        fil: "Mula Paglalakbay Patungong Permanenteng Paninirahan",
      },
      paragraphs: [
        {
          en: "During the Neolithic Revolution, humans learned to domesticate crops and animals. Instead of constantly moving to hunt and gather food, families established permanent farming villages near fertile riverbanks.",
          fil: "Noong Rebolusyong Neolitiko, natutong magtanim at mag-alaga ng hayop ang mga tao. Sa halip na palaging lumipat-lipat upang mangaso, nagtayo sila ng permanenteng pamayanan malapit sa matabang pampang ng mga ilog.",
        },
        {
          en: "Annual river floods left behind rich silt that renewed farmland every season. With food surpluses, communities grew larger and people specialized into artisans, traders, builders, and scribes.",
          fil: "Ang taunang pagbaha ng mga ilog ay nag-iwan ng matabang banlik na nagpabunga sa sakahan. Dahil sa sobrang ani, lumaki ang populasyon at nagkaroon ng iba't ibang hanapbuhay tulad ng manggagawa, mangangalakal, at eskriba.",
        },
      ],
      keyTakeaway: {
        en: "Geography shaped history: reliable freshwater and fertile soil were the twin engines behind every cradle of civilization.",
        fil: "Hinubog ng heograpiya ang kasaysayan: ang malinis na tubig at matabang lupa ang naging haligi ng bawat sinaunang kabihasnan.",
      },
    },
    {
      id: "intro-s2",
      heading: {
        en: "The Five Pillars of an Ancient Civilization",
        fil: "Ang Limang Haligi ng Sinaunang Kabihasnan",
      },
      paragraphs: [
        {
          en: "Historians identify five defining traits shared by ancient civilizations: organized cities, specialized workers, complex institutions (government and religion), systems of writing and record-keeping, and advanced technology.",
          fil: "Tinutukoy ng mga mananalaysay ang limang katangian ng kabihasnan: organisadong lungsod, espesyalisadong manggagawa, kumplikadong institusyon (pamahalaan at relihiyon), sistema ng pagsulat, at maunlad na teknolohiya.",
        },
      ],
    },
  ],
  panoramas: [
    {
      id: "pano-intro-1",
      title: {
        en: "360° Cradle of Civilizations Overview",
        fil: "360° Tanawin ng mga Duyan ng Kabihasnan",
      },
      caption: {
        en: "Explore the four major ancient river valleys—Tigris-Euphrates, Nile, Indus, and Huang He—and click hotspots to preview your journey.",
        fil: "Galugarin ang apat na pangunahing lambak-ilog—Tigris-Euphrates, Nilo, Indus, at Huang He—at pindutin ang mga hotspot upang silipin ang iyong paglalakbay.",
      },
      panoCoolUrl: { en: "", fil: "" },
      themePreset: "introduction",
      hotspots: [
        {
          id: "hs-intro-1",
          yaw: 20,
          pitch: 6,
          title: { en: "Fertile Riverbanks", fil: "Matabang Pampang ng Ilog" },
          description: {
            en: "Seasonal flooding deposited nutrient-rich silt that sustained early grain farming.",
            fil: "Ang pana-panahong pagbaha ay nagdala ng matabang banlik para sa pagsasaka.",
          },
        },
        {
          id: "hs-intro-2",
          yaw: 140,
          pitch: 12,
          title: { en: "Early Trade Routes", fil: "Sinaunang Ruta ng Kalakalan" },
          description: {
            en: "Rivers acted as natural highways linking neighboring villages and distant city-states.",
            fil: "Nagsilbing natural na daanan ang mga ilog na nag-uugnay sa mga pamayanan at lungsod-estado.",
          },
        },
        {
          id: "hs-intro-3",
          yaw: 260,
          pitch: -4,
          title: { en: "Granaries & Storage", fil: "Bodega ng Ani" },
          description: {
            en: "Surplus harvests stored in granaries sparked the need for counting and early writing.",
            fil: "Ang pag-iimbak ng sobrang ani ang nagbunsod ng pangangailangan sa pagbilang at pagsulat.",
          },
        },
      ],
    },
  ],
  kaiGuideQuestion: {
    en: "If you lived 5,000 years ago, why would settling near a river be both an opportunity and a challenge for your community?",
    fil: "Kung nabuhay ka 5,000 taon na ang nakalipas, bakit parehong oportunidad at hamon para sa iyong pamayanan ang paninirahan malapit sa ilog?",
  },
};

export const MESOPOTAMIA_LESSON: LessonContent = {
  slug: "mesopotamia",
  order: 1,
  title: {
    en: "Marvels in Mesopotamia",
    fil: "Mga Kababalaghan sa Mesopotamia",
  },
  subtitle: {
    en: "The land between the Tigris and Euphrates rivers",
    fil: "Ang lupain sa pagitan ng mga ilog Tigris at Euphrates",
  },
  era: { en: "c. 3500 BCE – 539 BCE", fil: "c. 3500 BCE – 539 BCE" },
  region: { en: "Fertile Crescent (Modern Iraq)", fil: "Fertile Crescent (Kasalukuyang Iraq)" },
  estimatedMinutes: 14,
  hasQuiz: true,
  accentColor: "#8C5C47",
  introduction: {
    en: "Known as the \"Cradle of Civilization,\" Mesopotamia flourished between the Tigris and Euphrates rivers. Its city-states—such as Ur, Uruk, and Babylon—pioneered writing, codified laws, astronomy, and monumental temple architecture.",
    fil: "Kilala bilang \"Duyan ng Kabihasnan,\" umusbong ang Mesopotamia sa pagitan ng mga ilog Tigris at Euphrates. Ang mga lungsod-estado nito tulad ng Ur, Uruk, at Babylon ang nanguna sa pagsulat, nakasulat na batas, astronomiya, at arkitektura ng templo.",
  },
  objectives: [
    {
      en: "Explain how the Tigris and Euphrates rivers shaped Sumerian and Babylonian society.",
      fil: "Maipaliwanag kung paano hinubog ng mga ilog Tigris at Euphrates ang lipunang Sumerian at Babylonian.",
    },
    {
      en: "Identify landmark Mesopotamian innovations including cuneiform, ziggurats, the wheel, and Hammurabi's Code.",
      fil: "Matukoy ang mga pangunahing ambag ng Mesopotamia tulad ng cuneiform, ziggurat, gulong, at Kodigo ni Hammurabi.",
    },
    {
      en: "Reflect on how written laws and record-keeping continue to influence modern communities.",
      fil: "Mapagnilayan kung paano patuloy na nakakaimpluwensya ang mga nakasulat na batas sa makabagong lipunan.",
    },
  ],
  sections: [
    {
      id: "meso-s1",
      heading: {
        en: "Sumerian City-States & Ziggurats",
        fil: "Mga Lungsod-Estado ng Sumer at Ziggurat",
      },
      paragraphs: [
        {
          en: "Around 3500 BCE, the Sumerians engineered irrigation canals to tame the unpredictable flooding of the Tigris and Euphrates. At the center of each city stood a towering stepped mud-brick temple called a ziggurat, honoring the city's patron deity.",
          fil: "Noong humigit-kumulang 3500 BCE, gumawa ang mga Sumerian ng mga kanal ng irigasyon upang kontrolin ang pagbaha ng Tigris at Euphrates. Sa gitna ng bawat lungsod nakatayo ang mataas na templong tinatawag na ziggurat bilang parangal sa kanilang diyos.",
        },
      ],
      keyTakeaway: {
        en: "Ziggurats served not only as religious sanctuaries but also as civic hubs for grain distribution and administration.",
        fil: "Ang mga ziggurat ay nagsilbi hindi lamang bilang templo kundi sentro rin ng pamamahala at pamamahagi ng ani.",
      },
    },
    {
      id: "meso-s2",
      heading: {
        en: "Cuneiform Writing & Hammurabi's Code",
        fil: "Pagsulat na Cuneiform at Kodigo ni Hammurabi",
      },
      paragraphs: [
        {
          en: "Sumerian scribes pressed reed styluses into wet clay tablets to form wedge-shaped marks known as cuneiform—humanity's earliest writing system. Later, King Hammurabi of Babylon carved 282 laws onto a basalt stele so citizens knew the standards of justice.",
          fil: "Gumamit ang mga eskribang Sumerian ng patpat na tambo sa basang luwad upang bumuo ng mga hugis-kalso na tinawag na cuneiform—ang pinakaunang sistema ng pagsulat. Kalaunan, iniukit ni Haring Hammurabi ng Babylon ang 282 batas sa batong stele.",
        },
        {
          en: "Mesopotamians also invented the wheeled chariot, bronze metallurgy, and a base-60 number system that still gives us 60-minute hours and 360-degree circles today.",
          fil: "Inimbento rin ng mga taga-Mesopotamia ang gulong, paggamit ng tanso, at ang sistemang base-60 na pinagmulan ng 60 minuto sa isang oras at 360 digri ng bilog.",
        },
      ],
    },
  ],
  panoramas: [
    {
      id: "pano-meso-1",
      title: {
        en: "360° Great Ziggurat of Ur Courtyard",
        fil: "360° Patyo ng Dakilang Ziggurat ng Ur",
      },
      caption: {
        en: "Pan around the terraced mud-brick temple complex and inspect key architectural and cultural hotspots.",
        fil: "Iikot ang tanawin sa templong gawa sa luwad at siyasatin ang mahahalagang detalye ng arkitektura at kultura.",
      },
      panoCoolUrl: { en: "", fil: "" },
      themePreset: "mesopotamia",
      hotspots: [
        {
          id: "hs-meso-1",
          yaw: 35,
          pitch: 18,
          title: { en: "Stepped Ziggurat Summit", fil: "Tuktok ng Ziggurat" },
          description: {
            en: "Priests ascended grand staircases to perform rituals closest to the heavens.",
            fil: "Umakyat ang mga pari sa malalawak na hagdan upang magsagawa ng ritwal.",
          },
        },
        {
          id: "hs-meso-2",
          yaw: 170,
          pitch: -2,
          title: { en: "Scribe's Tablet Workshop", fil: "Pagawaan ng Tabletang Luwad" },
          description: {
            en: "Clay tablets baked in the sun preserved contracts, epics like Gilgamesh, and tax ledgers.",
            fil: "Ang mga tabletang luwad na pinatuyo sa araw ay nag-ingat ng mga kontrata at epiko tulad ng Gilgamesh.",
          },
        },
        {
          id: "hs-meso-3",
          yaw: 290,
          pitch: 4,
          title: { en: "Irrigation Canals", fil: "Mga Kanal ng Irigasyon" },
          description: {
            en: "Networked ditches directed river water into barley and wheat fields across arid plains.",
            fil: "Naghatid ng tubig mula sa ilog patungo sa mga taniman ng sebada at trigo.",
          },
        },
      ],
    },
  ],
  references: [
    "DepEd Grade 8 Araling Panlipunan Learning Module — Kasaysayan ng Daigdig (Quarter 1).",
    "Kramer, S. N. (1981). History Begins at Sumer. University of Pennsylvania Press.",
    "World History Encyclopedia — Mesopotamia & Code of Hammurabi.",
  ],
  kaiGuideQuestion: {
    en: "Which Mesopotamian invention—cuneiform writing, irrigation canals, or written laws—do you think had the biggest lasting impact on our daily lives today, and why?",
    fil: "Alin sa mga imbensyon ng Mesopotamia—pagsulat na cuneiform, kanal ng irigasyon, o nakasulat na batas—ang may pinakamalaking epekto sa ating buhay ngayon, at bakit?",
  },
};
