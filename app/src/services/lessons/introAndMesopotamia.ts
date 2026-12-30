import type { LessonContent } from "../types";

export const INTRO_LESSON: LessonContent = {
  slug: "introduction",
  order: 0,
  title: {
    en: "Preface: A Civil Introduction",
    fil: "Pambungad: Isang Panimulang Sibilisasyon",
  },
  subtitle: {
    en: "Exploring the context of Early Civilizations",
    fil: "Paggalugad sa mga Sinaunang Kabihasnan",
  },
  era: { en: "c. 8000 BCE – 3000 BCE", fil: "c. 8000 BCE – 3000 BCE" },
  region: { en: "Ancient River Valleys", fil: "Mga Sinaunang Lambak-Ilog" },
  estimatedMinutes: 8,
  hasQuiz: false,
  accentColor: "#016180",
  introduction: {
    en: "Imagine living in a time when there were no modern cities, roads, or technologies. People depended heavily on their surroundings for **food**, **water**, **shelter**, and other basic needs.",
    fil: "Isipin mong nabubuhay ka sa panahong wala pang mga makabagong lungsod, kalsada, at teknolohiya. Lubos na umaasa ang mga tao sa kanilang kapaligiran para sa **pagkain**, **tubig**, **tirahan**, at iba pang pangangailangan.",
  },
  introductionHighlights: {
    lead: {
      en: "As communities grew, people learned to:",
      fil: "Habang lumalaki ang mga pangkat ng tao, natutuhan nilang:",
    },
    points: [
      {
        en: "Work together and **establish permanent settlements**",
        fil: "**Magtulungan** at **magtatag ng kanilang mga pamayanan**",
      },
      {
        en: "Develop ways of **governing and organizing themselves**",
        fil: "Bumuo ng mga paraan ng **pamamahala at pag-oorganisa sa sarili**",
      },
      {
        en: "Create **shared practices** that shaped their societies",
        fil: "Lumikha ng mga **kaugaliang humubog sa kanilang lipunan**",
      },
    ],
    closing: {
      en: "These developments contributed to the rise of **early civilizations**.",
      fil: "Naging bahagi ang mga pagbabagong ito sa pag-usbong ng mga **sinaunang kabihasnan**.",
    },
  },
  objectives: [
    {
      en: "Demonstrate the importance of human interaction in the development of civilizations.",
      fil: "Napatutunayan ang kahalagahan ng pakikipag-ugnayan ng mga tao sa pag-unlad ng mga kabihasnan.",
    },
    {
      en: "Analyze the contributions of ancient civilizations and their effects on the present.",
      fil: "Nasusuri ang mga naging ambag ng sinaunang kabihasnan at ang epekto ng mga ito sa kasalukuyan.",
    },
    {
      en: "Discuss the implications of location and the effects of geography on people's lives.",
      fil: "Natatalakay ang mga implikasyon ng mga pagtukoy ng lokasyon at epekto ng heograpiya sa buhay ng mga mag-aaral.",
    },
  ],
  sections: [
    {
      id: "intro-s1",
      heading: {
        en: "The Meaning of Civilization",
        fil: "Ang Kahulugan ng Kabihasnan",
      },
      paragraphs: [],
      bullets: [
        {
          en: "Associated with the Latin word *civitas* (a city or community of citizens), originally described as *\"residence in a city.\"*",
          fil: "Iniuugnay sa salitang Latin na *civitas* (lungsod o pamayanan ng mga mamamayan), na may orihinal na kahulugang *\"paninirahan sa lungsod.\"*",
        },
        {
          en: "In this lesson, **civilization** refers to an **organized and developed way of life** shared by a community — shaping its language, customs, beliefs, arts, leadership, and social life.",
          fil: "Sa araling ito, ang **kabihasnan** ay tumutukoy sa **organisado at maunlad na paraan ng pamumuhay** ng isang pangkat — kabilang ang wika, kaugalian, paniniwala, sining, pamamahala, at buhay panlipunan.",
        },
      ],
    },
    {
      id: "intro-s2",
      heading: {
        en: "The Role of Geography & Rivers",
        fil: "Ang Papel ng Heograpiya at mga Ilog",
      },
      paragraphs: [
        {
          en: "One important factor in the development of early civilizations was **geography**.",
          fil: "Isa sa mahahalagang salik sa pag-unlad ng mga sinaunang kabihasnan ang **heograpiya**.",
        },
      ],
      bullets: [
        {
          en: "Many early communities settled near **rivers** for water, **fertile soil**, farming, transportation, and daily activities.",
          fil: "Maraming sinaunang pamayanan ang umusbong malapit sa mga **ilog** dahil sa tubig, **matabang lupa**, pagsasaka, transportasyon, at iba pang gawain.",
        },
        {
          en: "Over time, these settlements grew and developed into **more organized communities**.",
          fil: "Sa paglipas ng panahon, lumaki ang mga pamayanang ito at naging **mas organisadong lipunan**.",
        },
      ],
    },
    {
      id: "intro-s3",
      heading: {
        en: "Four River-Valley Civilizations Ahead",
        fil: "Apat na Kabihasnang Lambak-Ilog na Ating Lalakbayin",
      },
      paragraphs: [
        {
          en: "In this lesson, you will explore **four important river-valley civilizations**. Each developed in a distinct **geographical environment** and demonstrates how people adapted to and interacted with their surroundings.",
          fil: "Sa araling ito, bibisitahin mo ang **apat na mahahalagang kabihasnang lambak-ilog**. Bawat isa ay umunlad sa magkakaibang **kapaligirang heograpikal** at nagpapakita kung paano umangkop at nakipag-ugnayan ang mga tao sa kanilang kapaligiran.",
        },
      ],
      keyTakeaway: {
        en: "Get ready to travel back in time and discover how rivers, landforms, natural resources, and human activities helped shape the early civilizations of the world!",
        fil: "Humanda sa pagbabalik-tanaw sa nakaraan! Tuklasin kung paano hinubog ng mga ilog, anyong lupa, likas na yaman, at gawain ng tao ang mga sinaunang kabihasnan sa daigdig.",
      },
    },
  ],
  panoramas: [],
  kaiGuideQuestion: {
    en: "If you lived in a time with no modern cities, roads, or technologies, why would settling near a river be important for your community?",
    fil: "Kung nabuhay ka sa panahong wala pang makabagong lungsod, kalsada, o teknolohiya, bakit mahalaga para sa iyong pamayanan ang manirahan malapit sa ilog?",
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
    en: "Sumerian Settlement near the Tigris and Euphrates Rivers",
    fil: "Pamayanang Sumerian malapit sa Ilog Tigris at Euphrates",
  },
  era: { en: "c. 4000 BCE – 539 BCE", fil: "c. 4000 BCE – 539 BCE" },
  region: { en: "Western Asia · Fertile Crescent", fil: "Kanlurang Asya · Fertile Crescent" },
  estimatedMinutes: 14,
  hasQuiz: true,
  accentColor: "#8C5C47",
  introduction: {
    en: "Our first destination takes us to **Mesopotamia**, one of the earliest centers of civilization in the world. Situated in **Western Asia** between the **Tigris and Euphrates Rivers**, this fertile valley made permanent settlements, farming, and early writing possible.",
    fil: "Ang una nating destinasyon ay ang **Mesopotamia**, isa sa mga pinakaunang sentro ng kabihasnan sa daigdig. Matatagpuan sa **Kanlurang Asya** sa pagitan ng mga **Ilog Tigris at Euphrates**, ginawang posible ng matabang lambak na ito ang mga permanenteng pamayanan, pagsasaka, at sinaunang pagsulat.",
  },
  objectives: [
    {
      en: "Describe the **geographical location** and physical characteristics of Mesopotamia, particularly the **Tigris and Euphrates Rivers**.",
      fil: "Nailalarawan ang **lokasyong heograpikal** at mga katangiang pisikal ng Mesopotamia, lalo na ang mga **Ilog Tigris at Euphrates**.",
    },
    {
      en: "Explain how the rivers, **fertile land**, and **flooding** contributed to the development of permanent Sumerian settlements.",
      fil: "Naipaliliwanag kung paano nakatulong ang mga ilog, **matabang lupa**, at **pag-apaw ng tubig** sa pag-unlad ng mga permanenteng pamayanang Sumerian.",
    },
    {
      en: "Identify important characteristics and contributions of the **Sumerian civilization**, particularly **cuneiform** writing.",
      fil: "Natutukoy ang mahahalagang katangian at ambag ng **kabihasnang Sumerian**, lalo na ang sistema ng pagsulat na **cuneiform**.",
    },
    {
      en: "Explain how the **geographical environment** influenced the livelihood and development of the people of Mesopotamia.",
      fil: "Naipaliliwanag kung paano nakaimpluwensiya ang **kapaligirang heograpikal** sa kabuhayan at pag-unlad ng mga mamamayan ng Mesopotamia.",
    },
  ],
  sections: [
    {
      id: "meso-s1",
      heading: {
        en: "Discovering Mesopotamia",
        fil: "Pagtuklas sa Mesopotamia",
      },
      spotlight: {
        label: { en: "Greek", fil: "Griyego" },
        term: "meso + potamos",
        meaning: {
          en: "\"land between two rivers\"",
          fil: "\"lupain sa pagitan ng dalawang ilog\"",
        },
      },
      paragraphs: [
        {
          en: "Its name comes from the Greek words *meso* (\"between\") and *potamos* (\"river\").",
          fil: "Nagmula ang pangalan nito sa mga salitang Griyego na *meso* (\"gitna\") at *potamos* (\"ilog\").",
        },
      ],
      bullets: [
        {
          en: "Located in **Western Asia** between the **Tigris and Euphrates Rivers** — much of it lies in present-day **Iraq** and neighboring areas.",
          fil: "Matatagpuan sa **Kanlurang Asya** sa pagitan ng **Tigris at Euphrates** — karamihan ay nasa kasalukuyang **Iraq** at mga karatig na lugar.",
        },
        {
          en: "The rivers supplied essential water for **people, animals, and crops**, while serving as routes for **transportation** and the movement of goods.",
          fil: "Nagsilbi ang tubig para sa **tao, hayop, at pananim**, at naging daanan para sa **transportasyon** at pagdadala ng mga produkto.",
        },
      ],
    },
    {
      id: "meso-s2",
      heading: {
        en: "The Fertile Crescent",
        fil: "Ang Fertile Crescent",
      },
      paragraphs: [
        {
          en: "Mesopotamia formed part of a larger geographical region known as the **Fertile Crescent**.",
          fil: "Bahagi ang Mesopotamia ng mas malawak na rehiyong heograpikal na tinatawag na **Fertile Crescent**.",
        },
      ],
      bullets: [
        {
          en: "A **crescent-shaped area of fertile land** extending from the **Persian Gulf** toward the eastern coast of the **Mediterranean Sea**.",
          fil: "Isang **hugis-gasuklay na rehiyon ng matabang lupain** na umaabot mula sa **Persian Gulf** patungo sa silangang baybayin ng **Mediterranean Sea**.",
        },
        {
          en: "Rich soil and reliable water access encouraged people to **farm**, establish settlements, and build **more organized communities**.",
          fil: "Hinikayat ng matabang lupa at tubig ang mga tao na **magsaka**, magtatag ng pamayanan, at bumuo ng **mas organisadong komunidad**.",
        },
      ],
    },
    {
      id: "meso-s3",
      heading: {
        en: "The Tigris and Euphrates Rivers",
        fil: "Ang mga Ilog Tigris at Euphrates",
      },
      paragraphs: [
        {
          en: "The **Tigris and Euphrates** were central to daily life, agriculture, transportation, and trade across Mesopotamian communities.",
          fil: "Naging mahalagang bahagi ng pang-araw-araw na buhay, pagsasaka, transportasyon, at kalakalan ang mga **Ilog Tigris at Euphrates**.",
        },
      ],
      bullets: [
        {
          en: "Connected settlements through **water transport** and exchange of goods.",
          fil: "Nag-ugnay sa mga pamayanan sa pamamagitan ng **transportasyon at kalakalan**.",
        },
        {
          en: "Experienced **flooding** — when floodwaters receded, they left behind **silt** that enriched the surrounding soil for growing crops.",
          fil: "Nakaranas ng **pagbaha** — kapag humuhupa ang tubig-baha, nag-iiwan ito ng **banlik (silt)** na nagpapataba sa lupa para sa pagtatanim.",
        },
      ],
      keyTakeaway: {
        en: "Receding floodwaters deposited fertile **silt**, transforming riverbanks into productive farmland.",
        fil: "Ang paghupa ng tubig-baha ay nag-iwan ng matabang **banlik** na nagpaganda sa mga sakahan.",
      },
    },
    {
      id: "meso-s4",
      heading: {
        en: "The Rise of the Sumerians",
        fil: "Ang Pag-usbong ng mga Sumerian",
      },
      paragraphs: [
        {
          en: "Among the earliest peoples to build a civilization in Mesopotamia were the **Sumerians**, who flourished around **4000 BCE** near the Tigris and Euphrates.",
          fil: "Kabilang sa mga unang nagpaunlad ng kabihasnan sa Mesopotamia ang mga **Sumerian**, na umusbong noong humigit-kumulang **4000 BCE** malapit sa Tigris at Euphrates.",
        },
      ],
      bullets: [
        {
          en: "Established **permanent settlements** and organized ways to manage resources, agriculture, and community life.",
          fil: "Nagtatag ng **permanenteng pamayanan** at bumuo ng maayos na pamamahala sa likas na yaman, agrikultura, at komunidad.",
        },
        {
          en: "Developed **cuneiform**, an ancient writing system used to **record information** and **communicate ideas** — fueling organized societies.",
          fil: "Lumikha ng **cuneiform**, isang sinaunang sistema ng pagsulat upang **magtala ng impormasyon** at **magpahayag ng kaisipan**.",
        },
      ],
      keyTakeaway: {
        en: "**Cuneiform** enabled early communities to preserve records and coordinate complex social life.",
        fil: "Nakatulong ang **cuneiform** upang maitala ang impormasyon at mapalago ang organisadong lipunan.",
      },
    },
  ],
  panoramas: [
    {
      id: "pano-meso-1",
      title: {
        en: "Sumerian Settlement near the Tigris and Euphrates Rivers",
        fil: "Pamayanang Sumerian malapit sa Ilog Tigris at Euphrates",
      },
      caption: {
        en: "Explore the reconstructed Sumerian settlement. Observe the rivers, fertile land, settlement, agricultural activities, and writing-related objects—select each hotspot to discover how they shaped Mesopotamian civilization.",
        fil: "Galugarin ang muling binuong pamayanang Sumerian. Pagmasdan ang mga ilog, matabang lupain, pamayanan, gawaing agrikultural, at mga bagay na may kaugnayan sa pagsulat—piliin ang bawat hotspot.",
      },
      panoCoolUrl: {
        en: "https://pano.cool/@kasaysaiwebsitevQFpDMXb/mesopotamia-english?embed&fullscreen=true",
        fil: "https://pano.cool/p/01MAXZ1HDWQ0DJP1CNGRJB05YN?embed&fullscreen=true",
      },
      themePreset: "mesopotamia",
      hotspots: [],
    },
  ],
  summary: [
    {
      en: "**Mesopotamia** was an ancient region in Western Asia located between the **Tigris and Euphrates Rivers**, forming part of the **Fertile Crescent**.",
      fil: "Ang **Mesopotamia** ay isang sinaunang rehiyon sa Kanlurang Asya sa pagitan ng mga **Ilog Tigris at Euphrates**, na bahagi ng **Fertile Crescent**.",
    },
    {
      en: "The rivers supplied water for people, animals, and farming, while seasonal flooding deposited **silt** that enriched the soil and supported permanent settlements.",
      fil: "Nagbigay ang mga ilog ng tubig para sa tao, hayop, at pagsasaka, habang ang paghupa ng baha ay nag-iwan ng **banlik** na nagpataba sa lupa at nagtaguyod ng mga permanenteng pamayanan.",
    },
    {
      en: "The **Sumerians** developed one of the earliest civilizations around **4000 BCE**, contributing **cuneiform** — an early writing system for recording and sharing information.",
      fil: "Umusbong ang kabihasnang **Sumerian** noong humigit-kumulang **4000 BCE**, na nag-ambag ng **cuneiform** — isang sinaunang sistema ng pagsulat.",
    },
  ],
  keyTerms: [
    {
      term: { en: "Mesopotamia", fil: "Mesopotamia" },
      definition: {
        en: "Land between two rivers.",
        fil: "Lupain sa pagitan ng dalawang ilog.",
      },
    },
    {
      term: { en: "Tigris and Euphrates", fil: "Tigris at Euphrates" },
      definition: {
        en: "The two major rivers associated with Mesopotamia.",
        fil: "Dalawang pangunahing ilog na kaugnay ng Mesopotamia.",
      },
    },
    {
      term: { en: "Fertile Crescent", fil: "Fertile Crescent" },
      definition: {
        en: "A crescent-shaped region of fertile land.",
        fil: "Hugis-gasuklay na rehiyon ng matabang lupain.",
      },
    },
    {
      term: { en: "Silt", fil: "Banlik (Silt)" },
      definition: {
        en: "Fine sediment deposited by water.",
        fil: "Pinong latak na iniiwan ng tubig.",
      },
    },
    {
      term: { en: "Sumerians", fil: "Sumerian" },
      definition: {
        en: "An early people who developed a civilization in Mesopotamia.",
        fil: "Isa sa mga unang pangkat na nagpaunlad ng kabihasnan sa Mesopotamia.",
      },
    },
    {
      term: { en: "Cuneiform", fil: "Cuneiform" },
      definition: {
        en: "An ancient writing system used by the Sumerians.",
        fil: "Sinaunang sistema ng pagsulat na ginamit ng mga Sumerian.",
      },
    },
  ],
  kaiGuideQuestion: {
    en: "How did the presence of the Tigris and Euphrates Rivers influence the way of life and development of the Sumerians? Give two examples to support your answer.",
    fil: "Paano nakaimpluwensiya ang pagkakaroon ng Ilog Tigris at Euphrates sa pamumuhay at pag-unlad ng mga Sumerian? Magbigay ng dalawang halimbawa upang suportahan ang iyong sagot.",
  },
};
