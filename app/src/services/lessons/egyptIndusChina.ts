import type { LessonContent } from "../types";

export const EGYPT_LESSON: LessonContent = {
  slug: "ancient-egypt",
  order: 4,
  title: {
    en: "Ancient Egypt and Beyond",
    fil: "Sinaunang Ehipto at Higit Pa",
  },
  subtitle: {
    en: "Settlement in the Nile River Valley",
    fil: "Pamayanan sa Lambak ng Ilog Nile",
  },
  era: { en: "c. 3100 BCE – 30 BCE", fil: "c. 3100 BCE – 30 BCE" },
  region: {
    en: "Northeastern Africa · Nile River Valley",
    fil: "Hilagang-Silangang Africa · Lambak ng Ilog Nile",
  },
  estimatedMinutes: 15,
  hasQuiz: true,
  accentColor: "#B8843C",
  introduction: {
    en: "Our final destination takes us to **Ancient Egypt**, a civilization that developed along the **Nile River** in **northeastern Africa**. Because the river was so important to the surrounding dry region, Egypt became known as **\"The Gift of the Nile.\"**",
    fil: "Ang huling destinasyon natin ay ang **Sinaunang Ehipto**, isang kabihasnang umusbong sa tabi ng **Ilog Nile** sa **hilagang-silangang bahagi ng Africa**. Napapaligiran ng malalawak na disyerto ngunit binibiyayaan ng pana-panahong pagbaha ng ilog, nakilala ang Ehipto bilang **\"Regalo ng Nile.\"**",
  },
  objectives: [
    {
      en: "Describe the **geographical location** and characteristics of the **Nile River Valley**.",
      fil: "Nailalarawan ang **lokasyong heograpikal** at mga katangian ng **Lambak ng Ilog Nile**.",
    },
    {
      en: "Explain how the **Nile River** and its **flooding** supported agriculture and permanent settlements.",
      fil: "Naipaliliwanag kung paano sinuportahan ng **Ilog Nile** at **pag-apaw nito** ang pagsasaka at mga permanenteng pamayanan.",
    },
    {
      en: "Identify the importance of the **Nile Delta** and the **deserts** surrounding the Nile Valley.",
      fil: "Natutukoy ang kahalagahan ng **Nile Delta** at mga **disyertong** nakapaligid sa Lambak ng Nile.",
    },
    {
      en: "Discuss the contributions of ancient Egyptians, particularly the **pyramids**, and their significance to Egyptian history and culture.",
      fil: "Natatalakay ang mga ambag ng mga sinaunang Ehipsiyo, lalo na ang mga **piramide**, at ang kahalagahan ng mga ito sa kasaysayan at kultura ng Ehipto.",
    },
  ],
  sections: [
    {
      id: "egypt-s1",
      heading: {
        en: "Discovering Ancient Egypt",
        fil: "Pagtuklas sa Sinaunang Ehipto",
      },
      spotlight: {
        label: { en: "Classic Expression", fil: "Kilalang Pahayag" },
        term: "The Gift of the Nile",
        meaning: {
          en: "Nile as Egypt's lifeline in a dry region",
          fil: "\"Regalo ng Nile\" — buhay ng Ehipto sa tuyong rehiyon",
        },
      },
      paragraphs: [
        {
          en: "Ancient Egypt developed along the **Nile River** in **northeastern Africa**, where the river served as the center of daily life.",
          fil: "Umusbong ang Sinaunang Ehipto sa tabi ng **Ilog Nile** sa **hilagang-silangang bahagi ng Africa**, na naging sentro ng pamumuhay.",
        },
      ],
      bullets: [
        {
          en: "Provided **water**, supported **agriculture**, and served as an important route for **transportation**.",
          fil: "Nagbigay ng **tubig**, sumuporta sa **pagsasaka**, at nagsilbing mahalagang daanan para sa **transportasyon**.",
        },
        {
          en: "Because much of the surrounding region was dry, the river became essential to the development and survival of communities—so Egypt became known as **\"The Gift of the Nile.\"**",
          fil: "Dahil tuyo ang malaking bahagi ng paligid, naging napakahalaga ng ilog kaya nakilala ito bilang **\"Regalo ng Nile.\"**",
        },
      ],
    },
    {
      id: "egypt-s2",
      heading: {
        en: "The Nile River and Its Flooding",
        fil: "Ang Ilog Nile at Pag-apaw Nito",
      },
      paragraphs: [
        {
          en: "The **Nile River** flows from **south to north** toward the **Mediterranean Sea**, sustaining life across the surrounding valley.",
          fil: "Dumadaloy ang **Ilog Nile** mula **timog patungong hilaga** hanggang sa **Mediterranean Sea**, na nagpapanatili ng buhay sa lambak.",
        },
      ],
      bullets: [
        {
          en: "Experienced **seasonal flooding** during ancient times.",
          fil: "Nakaranas ng **pana-panahong pagbaha** noong sinaunang panahon.",
        },
        {
          en: "As floodwaters receded, they left behind fertile **silt** that enriched the soil and made riverbanks suitable for growing crops.",
          fil: "Kapag humuhupa ang tubig-baha, nag-iiwan ito ng matabang **banlik** na nagpapayaman sa lupa para sa pagtatanim.",
        },
      ],
    },
    {
      id: "egypt-s3",
      heading: {
        en: "Agriculture and Irrigation",
        fil: "Pagsasaka at Irigasyon",
      },
      paragraphs: [
        {
          en: "**Agriculture** was an important part of ancient Egyptian life, using water provided by the Nile.",
          fil: "Naging mahalagang bahagi ng pamumuhay ng mga sinaunang Ehipsiyo ang **agrikultura** gamit ang tubig mula sa Nile.",
        },
      ],
      bullets: [
        {
          en: "Developed **irrigation channels** and **water-storage practices** to manage and distribute water across farmland.",
          fil: "Bumuo sila ng mga **daanang patubigan** at pamamaraan ng **pag-iimbak ng tubig** para sa mga sakahan.",
        },
        {
          en: "These helped bring water to agricultural areas and supported farming activities.",
          fil: "Nakatulong ang mga ito upang maihatid ang tubig sa mga sakahan at masuportahan ang tuloy-tuloy na pagtatanim.",
        },
      ],
    },
    {
      id: "egypt-s4",
      heading: {
        en: "The Nile Delta",
        fil: "Ang Nile Delta",
      },
      paragraphs: [
        {
          en: "The **Nile Delta** sits at the **mouth of the Nile River**, right where it meets the **Mediterranean Sea**.",
          fil: "Matatagpuan ang **Nile Delta** sa **bukana ng Ilog Nile**, kung saan ito dumadaloy patungo sa **Mediterranean Sea**.",
        },
      ],
      bullets: [
        {
          en: "Formed over time as the river deposited **silt and sediments** along its mouth.",
          fil: "Nabuo sa paglipas ng panahon dahil sa pagdedeposito ng **banlik at iba pang latak** ng ilog.",
        },
        {
          en: "Its fertile land and water resources supported plants, animals, **settlement**, and **economic activities**.",
          fil: "Naging mahalaga ang matabang lupa at tubig dito para sa mga halaman, hayop, **paninirahan**, at **gawaing pangkabuhayan**.",
        },
      ],
    },
    {
      id: "egypt-s5",
      heading: {
        en: "Deserts Surrounding the Nile",
        fil: "Mga Disyertong Nakapaligid sa Nile",
      },
      paragraphs: [
        {
          en: "Extensive **desert regions** surround the Nile Valley, shaping how and where ancient Egyptians lived.",
          fil: "Napapaligiran ang Lambak ng Nile ng malalawak na **rehiyong disyerto** na humubog sa paninirahan ng mga sinaunang Ehipsiyo.",
        },
      ],
      bullets: [
        {
          en: "Served as **natural geographical barriers**, making movement into and out of Egypt more difficult from certain directions.",
          fil: "Nagsilbing **likas na hadlang**, kaya naging mas mahirap ang paggalaw papasok at palabas ng Ehipto sa ilang direksiyon.",
        },
        {
          en: "In sharp contrast, the **narrow fertile strip** along the Nile concentrated settlement and agriculture right beside the river.",
          fil: "Sa kabilang banda, ang **makitid na matabang lupain** sa tabi ng Nile ang naging sentro ng paninirahan at pagsasaka.",
        },
      ],
    },
    {
      id: "egypt-s6",
      heading: {
        en: "The Pyramids of Ancient Egypt",
        fil: "Mga Piramide ng Sinaunang Ehipto",
      },
      paragraphs: [
        {
          en: "Among the most remarkable legacies of ancient Egyptian civilization are the **pyramids**.",
          fil: "Kabilang sa mga pinakakilalang pamana ng sinaunang kabihasnang Ehipto ang mga **piramide**.",
        },
      ],
      bullets: [
        {
          en: "Demonstrate the Egyptians' achievements in **architecture, planning, organization, and construction**.",
          fil: "Ipinakikita ng mga ito ang tagumpay ng mga Ehipsiyo sa **arkitektura, pagpaplano, organisasyon, at konstruksyon**.",
        },
        {
          en: "Reflect deep **cultural beliefs and traditions**, particularly practices concerning **death and burial**.",
          fil: "Sumasalamin sa mahahalagang **kultura at paniniwala**, lalo na sa mga kaugalian tungkol sa **kamatayan at paglilibing**.",
        },
      ],
      keyTakeaway: {
        en: "The **pyramids** stand as timeless reminders of ancient Egypt's architectural mastery and cultural heritage.",
        fil: "Nananatili ang mga **piramide** bilang mahahalagang paalala ng nagawa at pamanang kultural ng sinaunang Ehipto.",
      },
    },
  ],
  panoramas: [
    {
      id: "pano-egypt-1",
      title: {
        en: "Settlement in the Nile River Valley",
        fil: "Pamayanan sa Lambak ng Ilog Nile",
      },
      caption: {
        en: "Observe the Nile, agricultural fields, surrounding desert, and the pyramid landmark. Visit each hotspot to discover how the river supported life, how geography shaped settlement, and how ancient Egyptians built monumental structures.",
        fil: "Pagmasdan ang Nile, mga sakahan, nakapaligid na disyerto, at ang palatandaang piramide. Bisitahin ang bawat hotspot upang matuklasan kung paano sinuportahan ng ilog ang pamumuhay at pagtatayo ng mga estruktura.",
      },
      panoCoolUrl: {
        en: "https://pano.cool/@kasaysaiwebsitevQFpDMXb/ancient-egyptian-english?embed&fullscreen=true",
        fil: "https://pano.cool/@kasaysaiwebsitevQFpDMXb/ancient-egyptian-filipino?embed&fullscreen=true",
      },
      themePreset: "ancient-egypt",
      hotspots: [],
    },
  ],
  summary: [
    {
      en: "**Ancient Egypt** developed along the **Nile River** in northeastern Africa, which provided water, transportation, and fertile **silt** through seasonal flooding.",
      fil: "Umusbong ang **Sinaunang Ehipto** sa tabi ng **Ilog Nile** sa hilagang-silangang Africa, na nagbigay ng tubig, transportasyon, at matabang **banlik** mula sa pana-panahong pagbaha.",
    },
    {
      en: "The people also developed **irrigation** and water-management practices to support their fields.",
      fil: "Bumuo ang mga Ehipsiyo ng mga pamamaraan ng **irigasyon** at pamamahala ng tubig upang masuportahan ang kanilang mga sakahan.",
    },
    {
      en: "The **Nile Delta** became a rich hub for natural resources and economic life, while surrounding **deserts** served as natural barriers shaping settlement patterns.",
      fil: "Naging mahalagang lugar para sa likas na yaman ang **Nile Delta**, samantalang nagsilbing likas na hadlang ang mga nakapaligid na **disyerto**.",
    },
    {
      en: "The **pyramids** remain among the most remarkable architectural and cultural legacies of ancient Egyptian civilization.",
      fil: "Nananatili ang mga **piramide** bilang isa sa mga pinakakilalang ambag at pamanang kultural ng sinaunang kabihasnang Ehipto.",
    },
  ],
  keyTerms: [
    {
      term: { en: "Nile River", fil: "Ilog Nile" },
      definition: {
        en: "The major river that supported the development of ancient Egyptian civilization.",
        fil: "Pangunahing ilog na sumuporta sa pag-unlad ng sinaunang kabihasnang Ehipto.",
      },
    },
    {
      term: { en: "The Gift of the Nile", fil: "Regalo ng Nile" },
      definition: {
        en: "An expression describing the importance of the Nile to Egypt.",
        fil: "Pahayag na naglalarawan sa kahalagahan ng Nile sa Ehipto.",
      },
    },
    {
      term: { en: "Silt", fil: "Banlik (Silt)" },
      definition: {
        en: "Fine sediment deposited by river water.",
        fil: "Pinong latak na iniiwan ng tubig ng ilog.",
      },
    },
    {
      term: { en: "Irrigation", fil: "Irigasyon" },
      definition: {
        en: "The controlled supply of water to agricultural fields.",
        fil: "Kontroladong pagbibigay ng tubig sa mga lupang sakahan.",
      },
    },
    {
      term: { en: "Nile Delta", fil: "Nile Delta" },
      definition: {
        en: "The area at the mouth of the Nile where it flows into the Mediterranean Sea.",
        fil: "Lugar sa bukana ng Nile kung saan ito dumadaloy patungo sa Mediterranean Sea.",
      },
    },
    {
      term: { en: "Pyramids", fil: "Mga Piramide" },
      definition: {
        en: "Monumental structures that reflect the architectural and cultural achievements of ancient Egypt.",
        fil: "Malalaking estrukturang nagpapakita ng mga tagumpay ng sinaunang Ehipto sa arkitektura at kultura.",
      },
    },
  ],
  kaiGuideQuestion: {
    en: "How did the Nile River and the surrounding deserts influence the settlement and way of life of ancient Egyptians? Explain how these geographical features contributed to the development of their civilization.",
    fil: "Paano nakaimpluwensiya ang Ilog Nile at mga disyertong nakapaligid dito sa paninirahan at pamumuhay ng mga sinaunang Ehipsiyo? Ipaliwanag kung paano nakatulong ang mga katangiang heograpikal na ito sa pag-unlad ng kanilang kabihasnan.",
  },
};

export const INDUS_LESSON: LessonContent = {
  slug: "indus-valley",
  order: 2,
  title: {
    en: "Revolutionary Indus Valley",
    fil: "Rebolusyonaryong Lambak ng Indus",
  },
  subtitle: {
    en: "Urban Planning & Water Engineering",
    fil: "Pagpaplano ng Lungsod at Pamamahala ng Tubig",
  },
  era: { en: "c. 2600 BCE – 1900 BCE", fil: "c. 2600 BCE – 1900 BCE" },
  region: { en: "South Asia · Indus River Valley", fil: "Timog Asya · Lambak ng Ilog Indus" },
  estimatedMinutes: 14,
  hasQuiz: true,
  accentColor: "#4A8CB0",
  introduction: {
    en: "Our next destination is the **Indus Valley** in **South Asia**, home to one of the most organized early civilizations of the ancient world. Nourished by the **Indus River** and framed by the **Himalayas** and **Tibetan Plateau**, its people built planned cities like **Harappa** and **Mohenjo-Daro**.",
    fil: "Ang susunod nating destinasyon ay ang **Lambak Indus** sa **Timog Asya**, tahanan ng isa sa pinaka-organisadong sinaunang kabihasnan sa daigdig. Binigyang-buhay ng **Ilog Indus** at napaliligiran ng **Kabundukang Himalayas** at **Talampas ng Tibet**, itinayo rito ang mga planadong lungsod ng **Harappa** at **Mohenjo-Daro**.",
  },
  objectives: [
    {
      en: "Describe the **geographical location** and characteristics of the **Indus River Valley**.",
      fil: "Nailalarawan ang **lokasyong heograpikal** at mga katangian ng **Lambak ng Ilog Indus**.",
    },
    {
      en: "Explain how the **Indus River** and **fertile land** supported agriculture and the development of settlements.",
      fil: "Naipaliliwanag kung paano nakatulong ang **Ilog Indus** at **matabang lupa** sa pagsasaka at pag-unlad ng mga pamayanan.",
    },
    {
      en: "Identify the important characteristics of Indus cities, particularly **Harappa** and **Mohenjo-Daro**.",
      fil: "Natutukoy ang mahahalagang katangian ng mga lungsod sa Kabihasnang Indus, lalo na ang **Harappa** at **Mohenjo-Daro**.",
    },
    {
      en: "Explain the importance of **urban planning**, **drainage systems**, and **water management** in Indus communities.",
      fil: "Naipaliliwanag ang kahalagahan ng **pagpaplano ng lungsod**, **sistema ng paagusan**, at **pamamahala ng tubig** sa mga pamayanan sa Indus.",
    },
  ],
  sections: [
    {
      id: "indus-s1",
      heading: {
        en: "Discovering the Indus Valley",
        fil: "Pagtuklas sa Lambak Indus",
      },
      paragraphs: [
        {
          en: "Located in **South Asia**, the Indus Valley became home to one of the most important early civilizations of the ancient world.",
          fil: "Matatagpuan sa **Timog Asya**, naging tahanan ang Lambak Indus ng isa sa mahahalagang sinaunang kabihasnan sa daigdig.",
        },
      ],
      bullets: [
        {
          en: "The **Indus River** provided water and deposited **fertile silt** along its banks, creating ideal conditions for agriculture.",
          fil: "Nagbigay ang **Ilog Indus** ng tubig at nag-iwan ng **matabang banlik** sa mga pampang nito para sa pagsasaka.",
        },
        {
          en: "The **Himalayan mountain system** and the **Tibetan Plateau** formed major physical features of the wider region.",
          fil: "Kabilang sa mahahalagang anyong lupa sa paligid nito ang **Kabundukang Himalayas** at **Talampas ng Tibet**.",
        },
      ],
    },
    {
      id: "indus-s2",
      heading: {
        en: "The Indus River and Agriculture",
        fil: "Ang Ilog Indus at Pagsasaka",
      },
      paragraphs: [
        {
          en: "The **Indus River** sustained daily needs and agricultural livelihoods across the valley.",
          fil: "Nakatulong ang **Ilog Indus** sa pang-araw-araw na pangangailangan at kabuhayan ng mga pamayanan.",
        },
      ],
      bullets: [
        {
          en: "Floodwaters deposited **silt** that enriched the surrounding soil, making parts of the valley suitable for growing crops.",
          fil: "Nag-iwan ang tubig-baha ng **banlik** na nagpataba sa lupa, kaya naging angkop sa pagtatanim ang lambak.",
        },
        {
          en: "Fertile land encouraged permanent settlements, and **farming** became essential to sustaining growing communities.",
          fil: "Hinikayat ng matabang lupa ang paninirahan, at naging mahalagang bahagi ng mga pamayanan ang **pagsasaka**.",
        },
      ],
    },
    {
      id: "indus-s3",
      heading: {
        en: "Harappa and Mohenjo-Daro",
        fil: "Harappa at Mohenjo-Daro",
      },
      paragraphs: [
        {
          en: "Two of the most well-known ancient cities of the Indus Valley Civilization were **Harappa** and **Mohenjo-Daro**.",
          fil: "Dalawa sa pinakakilalang sinaunang lungsod ng Kabihasnang Indus ang **Harappa** at **Mohenjo-Daro**.",
        },
      ],
      bullets: [
        {
          en: "These twin cities provide strong evidence of **organized urban communities** in the region.",
          fil: "Nagbibigay ang mga lungsod na ito ng katibayan ng **organisadong pamumuhay sa lungsod**.",
        },
        {
          en: "Their growth shows how communities evolved beyond simple villages into **structured living spaces**.",
          fil: "Ipinakikita nito kung paano lumawak ang mga pamayanan mula simpleng tirahan tungo sa **mas maayos na lungsod**.",
        },
      ],
    },
    {
      id: "indus-s4",
      heading: {
        en: "Systematic Streets and Urban Planning",
        fil: "Sistematikong mga Kalsada at Pagpaplano ng Lungsod",
      },
      paragraphs: [
        {
          en: "A standout feature of Indus cities was their **organized arrangement of streets and buildings**.",
          fil: "Isa sa mga kapansin-pansing katangian ng mga lungsod sa Indus ang **maayos na pagkakaayos ng mga kalsada at gusali**.",
        },
      ],
      bullets: [
        {
          en: "Demonstrates that inhabitants practiced careful **urban planning** when designing their settlements.",
          fil: "Ipinahihiwatig nito ang maingat na **pagpaplano ng lungsod** sa pagbuo ng kanilang mga pamayanan.",
        },
        {
          en: "Structured residential areas and streets reflected the importance of **organization** in maintaining a growing city.",
          fil: "Ipinakikita ng maayos na tirahan at kalsada ang kahalagahan ng **organisasyon** sa lumalaking komunidad.",
        },
      ],
      keyTakeaway: {
        en: "Careful **urban planning** turned Harappa and Mohenjo-Daro into models of ancient civic order.",
        fil: "Ginawa ng maingat na **pagpaplano ng lungsod** ang Harappa at Mohenjo-Daro na modelo ng kaayusan.",
      },
    },
    {
      id: "indus-s5",
      heading: {
        en: "Drainage Systems and Water Management",
        fil: "Sistema ng Paagusan at Pamamahala ng Tubig",
      },
      paragraphs: [
        {
          en: "The Indus Valley Civilization is renowned for its **drainage systems** and civic water engineering.",
          fil: "Kilala rin ang Kabihasnang Indus sa maunlad nitong **sistema ng paagusan** at pamamahala ng tubig.",
        },
      ],
      bullets: [
        {
          en: "**Drainage systems** carried away wastewater and helped maintain **cleanliness** across urban neighborhoods.",
          fil: "Nakatulong ang mga **sistema ng paagusan** sa pag-aalis ng maruming tubig at pagpapanatili ng **kalinisan** sa lungsod.",
        },
        {
          en: "Combined with **irrigation** and water management, these systems show how communities adapted to support an organized urban population.",
          fil: "Kasama ng **irigasyon** at pamamahala ng tubig, ipinakikita nito kung paano iniangkop ng mga tao ang kanilang lungsod sa lumalaking populasyon.",
        },
      ],
      keyTakeaway: {
        en: "Drainage systems and water management supported cleanliness within organized Indus urban settlements.",
        fil: "Nakasama mismo sa disenyo ng pang-araw-araw na buhay sa Indus ang kalinisan at pamamahala ng tubig.",
      },
    },
  ],
  panoramas: [
    {
      id: "pano-indus-1",
      title: {
        en: "Reconstructed Environment of Mohenjo-Daro",
        fil: "Muling Binuong Kapaligiran ng Mohenjo-Daro",
      },
      caption: {
        en: "Observe the systematic streets, buildings, drainage features, and surrounding landscape. Visit each hotspot to learn how the Indus River supported settlement and agriculture, and how urban planning organized daily life.",
        fil: "Pagmasdan ang mga kalsada, gusali, sistema ng paagusan, at kapaligiran. Bisitahin ang bawat hotspot upang matutuhan kung paano sinuportahan ng Ilog Indus ang paninirahan at pagpaplano ng lungsod.",
      },
      panoCoolUrl: {
        en: "https://pano.cool/@kasaysaiwebsitevQFpDMXb/indus-valley-english?embed&fullscreen=true",
        fil: "https://pano.cool/@kasaysaiwebsitevQFpDMXb/indus-valley-filipino?embed&fullscreen=true",
      },
      themePreset: "indus-valley",
      hotspots: [],
    },
  ],
  summary: [
    {
      en: "The **Indus Valley Civilization** developed in **South Asia**, where the **Indus River** provided water and deposited fertile **silt** supporting agriculture.",
      fil: "Umusbong ang **Kabihasnang Indus** sa **Timog Asya**, kung saan nagbigay ng tubig ang **Ilog Indus** at nag-iwan ng matabang **banlik** para sa pagsasaka.",
    },
    {
      en: "Two of its prominent ancient cities, **Harappa** and **Mohenjo-Daro**, demonstrated organized urban life through **systematic streets**, planned buildings, and **drainage systems**.",
      fil: "Ipinakita ng dalawang kilalang lungsod nito, ang **Harappa** at **Mohenjo-Daro**, ang organisadong pamumuhay sa pamamagitan ng **sistematikong kalsada**, planadong gusali, at **sistema ng paagusan**.",
    },
    {
      en: "These achievements reveal how the people of the Indus Valley applied **knowledge and natural resources** to sustain growing urban communities.",
      fil: "Ipinakikita ng mga katangiang ito kung paano ginamit ng mga mamamayan ng Lambak Indus ang kanilang **kaalaman at likas na yaman** para sa lumalaking pamayanan.",
    },
  ],
  keyTerms: [
    {
      term: { en: "Indus River", fil: "Ilog Indus" },
      definition: {
        en: "A major river in South Asia that supported the development of the Indus Valley Civilization.",
        fil: "Isang pangunahing ilog sa Timog Asya na nakatulong sa pag-unlad ng Kabihasnang Indus.",
      },
    },
    {
      term: { en: "Harappa", fil: "Harappa" },
      definition: {
        en: "One of the prominent ancient cities of the Indus Valley Civilization.",
        fil: "Isa sa mga kilalang sinaunang lungsod ng Kabihasnang Indus.",
      },
    },
    {
      term: { en: "Mohenjo-Daro", fil: "Mohenjo-Daro" },
      definition: {
        en: "Another prominent ancient city of the Indus Valley Civilization.",
        fil: "Isa pang kilalang sinaunang lungsod ng Kabihasnang Indus.",
      },
    },
    {
      term: { en: "Urban Planning", fil: "Pagpaplano ng Lungsod" },
      definition: {
        en: "The organized arrangement and development of a settlement.",
        fil: "Organisadong pagsasaayos at pagpapaunlad ng isang pamayanan.",
      },
    },
    {
      term: { en: "Drainage System", fil: "Sistema ng Paagusan" },
      definition: {
        en: "A system that carries away excess water and wastewater.",
        fil: "Sistemang nagdadala at nag-aalis ng sobrang tubig at maruming tubig.",
      },
    },
    {
      term: { en: "Irrigation", fil: "Irigasyon" },
      definition: {
        en: "The controlled supply of water to agricultural land.",
        fil: "Kontroladong pagbibigay ng tubig sa lupang sakahan.",
      },
    },
  ],
  kaiGuideQuestion: {
    en: "Why were organized urban planning and drainage systems important to a settlement like Mohenjo-Daro? How might these systems have helped improve the daily lives of its inhabitants?",
    fil: "Bakit mahalaga ang maayos na pagpaplano ng lungsod at sistema ng paagusan sa isang pamayanan tulad ng Mohenjo-Daro? Paano kaya nakatulong ang mga ito sa pang-araw-araw na pamumuhay ng mga tao?",
  },
};

export const CHINA_LESSON: LessonContent = {
  slug: "ancient-china",
  order: 3,
  title: {
    en: "Across Ancient China",
    fil: "Sa Kabila ng Sinaunang Tsina",
  },
  subtitle: {
    en: "Agricultural Settlement along the Huang He River",
    fil: "Pamayanang Agrikultural sa Tabi ng Ilog Huang He",
  },
  era: { en: "c. 2070 BCE – 220 CE", fil: "c. 2070 BCE – 220 CE" },
  region: { en: "East Asia · Huang He River Valley", fil: "Silangang Asya · Lambak ng Ilog Huang He" },
  estimatedMinutes: 15,
  hasQuiz: true,
  accentColor: "#6D3A2A",
  introduction: {
    en: "Our journey now takes us to **Ancient China**, particularly the fertile plains surrounding the **Huang He River** (also known as the **Yellow River**). Its waters and rich **loess** soil sustained early farming communities—yet its destructive floods also tested human ingenuity in **flood control** and **irrigation**.",
    fil: "Ang ating paglalakbay ay magpapatuloy sa **Sinaunang Tsina**, partikular sa matabang kapatagang nakapaligid sa **Ilog Huang He** (kilala rin bilang **Yellow River** o Dilaw na Ilog). Sinuportahan ng tubig at **loess** nito ang mga unang pamayanang agrikultural—ngunit sinubok din ng mapaminsalang pagbaha nito ang husay ng tao sa **pagkontrol sa baha** at **irigasyon**.",
  },
  objectives: [
    {
      en: "Describe the **geographical characteristics** of the **Huang He River Valley**.",
      fil: "Nailalarawan ang mga **katangiang heograpikal** ng **Lambak ng Ilog Huang He**.",
    },
    {
      en: "Explain the importance of **loess** and **fertile land** in supporting agricultural settlements.",
      fil: "Naipaliliwanag ang kahalagahan ng **loess** at **matabang lupa** sa pagsuporta sa mga pamayanang agrikultural.",
    },
    {
      en: "Discuss the effects of **flooding** along the Huang He River on the lives of ancient Chinese communities.",
      fil: "Natatalakay ang mga epekto ng **pagbaha** sa Ilog Huang He sa pamumuhay ng mga sinaunang pamayanang Tsino.",
    },
    {
      en: "Explain the importance of **flood-control** and **irrigation** practices in supporting agriculture and settlements.",
      fil: "Naipaliliwanag ang kahalagahan ng mga paraan ng **pagkontrol sa pagbaha** at **irigasyon** sa pagsuporta sa pagsasaka at mga pamayanan.",
    },
  ],
  sections: [
    {
      id: "china-s1",
      heading: {
        en: "Discovering Ancient China",
        fil: "Pagtuklas sa Sinaunang Tsina",
      },
      spotlight: {
        label: { en: "River Name", fil: "Ibang Tawag" },
        term: "Huang He",
        meaning: {
          en: "\"Yellow River\"",
          fil: "\"Yellow River / Dilaw na Ilog\"",
        },
      },
      paragraphs: [
        {
          en: "The **Huang He River** became a defining geographical feature in the development of early Chinese communities.",
          fil: "Naging mahalagang katangiang heograpikal ang **Ilog Huang He** sa pag-unlad ng mga sinaunang pamayanang Tsino.",
        },
      ],
      bullets: [
        {
          en: "Provided **water resources** and supported **agricultural activities** in the surrounding plains.",
          fil: "Nagbigay ng mga likas na yaman at sumuporta sa mga **gawaing agrikultural** sa nakapaligid na kapatagan.",
        },
        {
          en: "Also notorious for **destructive floods**, making life along its banks both **productive and challenging**.",
          fil: "Kilala rin sa **mapaminsalang pagbaha**, kaya naging kapwa **kapaki-pakinabang at mapanghamon** ang pamumuhay sa paligid nito.",
        },
      ],
    },
    {
      id: "china-s2",
      heading: {
        en: "The Huang He River and Loess",
        fil: "Ang Ilog Huang He at Loess",
      },
      paragraphs: [
        {
          en: "One distinctive feature of the Huang He region is **loess**—a fine, **yellowish sediment** deposited across the surrounding plains.",
          fil: "Isa sa natatanging katangian ng rehiyon ng Huang He ang **loess**—isang pinong **dilaw na banlik** na idinideposito sa mga nakapaligid na kapatagan.",
        },
      ],
      bullets: [
        {
          en: "Loess deposits enriched the soil, making the plains **fertile and well-suited for agriculture**.",
          fil: "Nakatulong ang mga latak na ito upang maging **mataba ang lupa at angkop sa pagsasaka**.",
        },
        {
          en: "Enabled early communities to **cultivate crops** and establish **permanent settlements** in the valley.",
          fil: "Dahil dito, nakapagtanim ng mga pananim at nakapagtatag ng **permanenteng pamayanan** ang mga tao sa rehiyon.",
        },
      ],
    },
    {
      id: "china-s3",
      heading: {
        en: "Agricultural Settlements",
        fil: "Mga Pamayanang Agrikultural",
      },
      paragraphs: [
        {
          en: "The fertile plains surrounding the Huang He encouraged early communities to practice organized **farming**.",
          fil: "Hinikayat ng matabang kapatagan sa paligid ng Huang He ang mga tao na magsagawa ng **pagsasaka**.",
        },
      ],
      bullets: [
        {
          en: "Reliable access to **water** and **suitable agricultural land** fueled the steady growth of settlements.",
          fil: "Nakatulong ang pagkakaroon ng **tubig** at **angkop na lupang sakahan** sa pag-unlad ng mga pamayanan.",
        },
        {
          en: "As people relied on environmental resources, **agriculture** became central to daily life and community expansion.",
          fil: "Dahil umaasa ang mga tao sa kapaligiran, naging mahalagang bahagi ng pang-araw-araw na buhay ang **agrikultura**.",
        },
      ],
    },
    {
      id: "china-s4",
      heading: {
        en: "Flooding and Flood Control",
        fil: "Pagbaha at Pagkontrol sa Tubig",
      },
      paragraphs: [
        {
          en: "Despite its agricultural gifts, the Huang He's overflowing waters could **damage settlements and farmland**.",
          fil: "Sa kabila ng mga pakinabang nito, maaaring **makasira ng mga pamayanan at lupang sakahan** ang pag-apaw ng Huang He.",
        },
      ],
      bullets: [
        {
          en: "Over time, communities developed ways to **manage the river's water** and reduce the effects of flooding.",
          fil: "Sa paglipas ng panahon, bumuo ang mga pamayanan ng mga paraan upang **pamahalaan ang tubig** at mabawasan ang epekto ng baha.",
        },
        {
          en: "Traditional Chinese accounts honor **Emperor Yu**, remembered for early **flood-control efforts** and building **dikes**.",
          fil: "Binabanggit sa mga tradisyonal na salaysay si **Emperador Yu**, na iniuugnay sa mga unang pagsisikap sa **pagkontrol sa baha** at pagtatayo ng mga **dike**.",
        },
      ],
      keyTakeaway: {
        en: "Traditional accounts credit **Emperor Yu** with taming the Yellow River through organized **dikes** and water control.",
        fil: "Iniuugnay sa mga tradisyonal na salaysay si **Emperador Yu** sa pagkontrol sa baha at pagtatayo ng mga **dike**.",
      },
    },
    {
      id: "china-s5",
      heading: {
        en: "Irrigation Systems",
        fil: "Sistema ng Irigasyon",
      },
      paragraphs: [
        {
          en: "Another important practice in agricultural communities was **irrigation**—the **controlled distribution of water** to fields.",
          fil: "Isa pang mahalagang gawain sa mga pamayanang agrikultural ang **irigasyon**—ang **kontroladong pagdaloy ng tubig** patungo sa mga sakahan.",
        },
      ],
      bullets: [
        {
          en: "Water-management practices helped provide water for crops and supported **agricultural activities**.",
          fil: "Nakatulong ang pamamahala ng tubig upang makapagbigay ng tubig sa mga pananim at masuportahan ang **pagsasaka**.",
        },
        {
          en: "Demonstrates how early Chinese communities **adapted to their environment** to protect and nourish their settlements.",
          fil: "Ipinakikita nito kung paano **umangkop ang mga tao sa kanilang kapaligiran** upang mapanatili ang kanilang mga pamayanan.",
        },
      ],
    },
  ],
  panoramas: [
    {
      id: "pano-china-1",
      title: {
        en: "Agricultural Settlement along the Huang He River",
        fil: "Pamayanang Agrikultural sa Tabi ng Ilog Huang He",
      },
      caption: {
        en: "Observe the river, fertile plains, agricultural activities, and water-management structures. Select each hotspot to discover how loess, flooding, dikes, and irrigation shaped early Chinese communities.",
        fil: "Pagmasdan ang ilog, matabang kapatagan, mga gawaing agrikultural, at mga estrukturang pang-tubig. Piliin ang bawat hotspot upang matuklasan ang papel ng loess, pagbaha, mga dike, at irigasyon.",
      },
      panoCoolUrl: {
        en: "https://pano.cool/@kasaysaiwebsitevQFpDMXb/ancient-chinese-english?embed&fullscreen=true",
        fil: "https://pano.cool/@kasaysaiwebsitevQFpDMXb/ancient-chinese-filipino?embed&fullscreen=true",
      },
      themePreset: "ancient-china",
      hotspots: [],
    },
  ],
  summary: [
    {
      en: "The **Huang He (Yellow River)** provided water and deposited **loess**—a fine yellowish sediment that made the surrounding plains fertile for agriculture.",
      fil: "Nagbigay ang **Huang He (Yellow River)** ng tubig at nagdeposito ng **loess**—isang pinong dilaw na banlik na nagpabunga sa mga kapatagan para sa pagsasaka.",
    },
    {
      en: "Although the river supported farming, its flooding also created serious challenges for nearby settlements. Communities developed water-management practices, including **flood-control measures** and **irrigation**.",
      fil: "Dahil nagdulot din ng malulubhang hamon ang pagbaha, bumuo ang mga tao ng mga hakbang sa **pagkontrol sa baha** at **irigasyon**.",
    },
    {
      en: "Traditional Chinese accounts associate **Emperor Yu** with early flood-control efforts and the construction of **dikes**.",
      fil: "Iniuugnay sa mga tradisyonal na salaysay si **Emperador Yu** sa mga unang pagsisikap na kontrolin ang pagbaha at pagtatayo ng mga **dike**.",
    },
  ],
  keyTerms: [
    {
      term: { en: "Huang He", fil: "Huang He" },
      definition: {
        en: "Also known as the Yellow River.",
        fil: "Kilala rin bilang Yellow River o Dilaw na Ilog.",
      },
    },
    {
      term: { en: "Loess", fil: "Loess" },
      definition: {
        en: "Fine, yellowish sediment deposited in the Huang He region.",
        fil: "Pinong dilaw na banlik na idineposito sa rehiyon ng Huang He.",
      },
    },
    {
      term: { en: "Flooding", fil: "Pagbaha" },
      definition: {
        en: "The overflow of water onto normally dry land.",
        fil: "Pag-apaw ng tubig patungo sa mga lugar na karaniwang tuyo.",
      },
    },
    {
      term: { en: "Dike", fil: "Dike" },
      definition: {
        en: "A structure built to help control or contain water.",
        fil: "Estrukturang itinayo upang makatulong sa pagkontrol o pagpigil sa tubig.",
      },
    },
    {
      term: { en: "Flood Control", fil: "Pagkontrol sa Baha" },
      definition: {
        en: "Measures used to reduce the effects of flooding.",
        fil: "Mga hakbang na ginagamit upang mabawasan ang epekto ng pagbaha.",
      },
    },
    {
      term: { en: "Irrigation", fil: "Irigasyon" },
      definition: {
        en: "The controlled distribution of water to agricultural fields.",
        fil: "Kontroladong pagdaloy ng tubig patungo sa mga lupang sakahan.",
      },
    },
  ],
  kaiGuideQuestion: {
    en: "The Huang He River provided fertile soil for farming but also caused destructive floods. If you were part of an ancient community living along the river, what measure would you suggest to benefit from the river while reducing the dangers of flooding? Explain your answer.",
    fil: "Ang Ilog Huang He ay nagbigay ng matabang lupa para sa pagsasaka ngunit nagdulot din ng mapaminsalang pagbaha. Kung ikaw ay kabilang sa isang sinaunang pamayanan sa tabi nito, anong paraan ang maaari mong imungkahi upang mapakinabangan ang ilog habang nababawasan ang panganib ng pagbaha? Ipaliwanag ang iyong sagot.",
  },
};
