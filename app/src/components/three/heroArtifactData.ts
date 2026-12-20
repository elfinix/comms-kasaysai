import type { LocalizedText } from "../../services/types";

export interface CivilizationFacet {
  id: string;
  name: LocalizedText;
  shortName: LocalizedText;
  era: string;
  region: LocalizedText;
  fact: LocalizedText;
  color: number;
  hex: string;
}

export const CIVILIZATION_FACETS: CivilizationFacet[] = [
  {
    id: "mesopotamia",
    name: { en: "Mesopotamia", fil: "Mesopotamia" },
    shortName: { en: "Mesopotamia", fil: "Mesopotamia" },
    era: "3500 BCE",
    region: { en: "Tigris & Euphrates", fil: "Tigris at Euphrates" },
    fact: {
      en: "Cuneiform clay tablets, Hammurabi's Code & the Great Ziggurat of Ur.",
      fil: "Tabletang cuneiform, Kodigo ni Hammurabi at ang Dakilang Ziggurat ng Ur.",
    },
    color: 0x8c5c47,
    hex: "#8C5C47",
  },
  {
    id: "indus-valley",
    name: { en: "Indus Valley", fil: "Lambak ng Indus" },
    shortName: { en: "Indus", fil: "Indus" },
    era: "2600 BCE",
    region: { en: "Harappa & Mohenjo-daro", fil: "Harappa at Mohenjo-daro" },
    fact: {
      en: "Master-planned grid streets, covered brick drainage & carved trade seals.",
      fil: "Planadong grid ng kalsada, may takip na paagusan at mga selyong pangkalakalan.",
    },
    color: 0x4a8cb0,
    hex: "#4A8CB0",
  },
  {
    id: "ancient-china",
    name: { en: "Ancient China", fil: "Sinaunang Tsina" },
    shortName: { en: "China", fil: "Tsina" },
    era: "1600 BCE",
    region: { en: "Huang He & Silk Road", fil: "Huang He at Silk Road" },
    fact: {
      en: "Yellow River dynasties, papermaking, compasses & the Silk Road network.",
      fil: "Mga dinastiya ng Huang He, paggawa ng papel, kompas at ang Silk Road.",
    },
    color: 0x016180,
    hex: "#016180",
  },
  {
    id: "ancient-egypt",
    name: { en: "Ancient Egypt", fil: "Sinaunang Ehipto" },
    shortName: { en: "Egypt", fil: "Ehipto" },
    era: "3100 BCE",
    region: { en: "Nile River Valley", fil: "Lambak ng Nilo" },
    fact: {
      en: "Pyramids of Giza, sacred hieroglyphs, papyrus scrolls & solar calendars.",
      fil: "Mga Piramide ng Giza, hieroglyphics, papyrus at kalendaryong solar.",
    },
    color: 0xb8843c,
    hex: "#B8843C",
  },
];
