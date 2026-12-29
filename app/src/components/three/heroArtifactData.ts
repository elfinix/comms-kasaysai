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
      en: "Fertile Crescent, early irrigation canals, mudbrick city-states & stepped ziggurats.",
      fil: "Fertile Crescent, mga kanal ng irigasyon, lungsod-estado na yari sa putik at mga ziggurat.",
    },
    color: 0x8c5c47,
    hex: "#8C5C47",
  },
  {
    id: "indus-valley",
    name: { en: "Indus Valley", fil: "Lambak Indus" },
    shortName: { en: "Indus", fil: "Indus" },
    era: "2600 BCE",
    region: { en: "Mohenjo-Daro & Harappa", fil: "Mohenjo-Daro at Harappa" },
    fact: {
      en: "Planned grid-pattern streets, uniform baked bricks & advanced urban drainage systems.",
      fil: "Planadong grid ng kalsada, pare-parehong lutong ladrilyo at maunlad na sistema ng kanal.",
    },
    color: 0x4a8cb0,
    hex: "#4A8CB0",
  },
  {
    id: "ancient-china",
    name: { en: "Ancient China", fil: "Sinaunang Tsina" },
    shortName: { en: "China", fil: "Tsina" },
    era: "2000 BCE",
    region: { en: "Huang He (Yellow River)", fil: "Ilog Huang He" },
    fact: {
      en: "Fertile loess plains, flood-control dikes, irrigation & organized farming settlements.",
      fil: "Matabang lupang loess, mga dike laban sa baha, irigasyon at organisadong pamayanang agrikultural.",
    },
    color: 0x6d3a2a,
    hex: "#6D3A2A",
  },
  {
    id: "ancient-egypt",
    name: { en: "Ancient Egypt", fil: "Sinaunang Ehipto" },
    shortName: { en: "Egypt", fil: "Ehipto" },
    era: "3100 BCE",
    region: { en: "Nile River & Delta", fil: "Ilog Nile at Delta" },
    fact: {
      en: "Predictable Nile floods, rich agricultural silt, protective deserts & monumental pyramids.",
      fil: "Regular na pagbaha ng Nile, matabang banlik sa pagsasaka, nakapalibot na disyerto at mga piramide.",
    },
    color: 0xb8843c,
    hex: "#B8843C",
  },
];
