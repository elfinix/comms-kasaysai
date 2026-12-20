import type { ReactNode } from "react";
import { Award, BookOpen, Bot, Compass, Globe2, Trophy } from "lucide-react";
import type { Language, LocalizedText } from "../../services/types";

export interface LandingPillar {
  icon: ReactNode;
  title: LocalizedText;
  desc: LocalizedText;
}

export const HERO_TYPEWRITER_WORDS: Record<Language, readonly string[]> = {
  en: ["Civilizations", "Mesopotamia", "Egypt", "Indus Valley", "China"],
  fil: ["Kabihasnan", "Mesopotamia", "Ehipto", "Lambak ng Indus", "Tsina"],
};

export const LANDING_PILLARS: LandingPillar[] = [
  {
    icon: <Compass size={22} />,
    title: { en: "360° Panoramic Exploration", fil: "360° Panoramic na Paglalakbay" },
    desc: {
      en: "Step inside ancient courtyards, pyramids, and citadels via interactive Pano.cool hotspots.",
      fil: "Pumasok sa mga sinaunang templo, piramide, at citadel gamit ang interaktibong 360° hotspots.",
    },
  },
  {
    icon: <Globe2 size={22} />,
    title: { en: "Seamless Bilingual EN / FIL", fil: "Bilingguwal na Ingles at Filipino" },
    desc: {
      en: "Switch smoothly between English and Filipino anytime, including localized panorama scenes.",
      fil: "Lumipat anumang oras mula Ingles patungong Filipino kasama ang mga lokal na eksena.",
    },
  },
  {
    icon: <Bot size={22} />,
    title: { en: "KAI Guided Reflections", fil: "Pagninilay kasama si KAI" },
    desc: {
      en: "Deepen historical thinking with thoughtful chapter prompts and student-friendly AI feedback.",
      fil: "Palalimin ang pag-unawa sa kasaysayan gamit ang mga gabay na tanong at puna ni KAI.",
    },
  },
  {
    icon: <Award size={22} />,
    title: { en: "Gamified Quizzes & 12 Achievements", fil: "Gamified na Pagsusulit at 12 Parangal" },
    desc: {
      en: "Unlock civilizations progressively, conquer themed quiz trials, and collect mastery badges.",
      fil: "Buksan ang bawat kabihasnan nang sunod-sunod at kolektahin ang 12 parangal.",
    },
  },
];

export interface HeroStatItem {
  value: string;
  color: string;
  accentHex: string;
  iconBg: string;
  icon: ReactNode;
  label: LocalizedText;
  href?: string;
}

export const HERO_STATS: HeroStatItem[] = [
  {
    value: "5",
    color: "text-[#016180]",
    accentHex: "#016180",
    iconBg: "bg-[#016180]/10 text-[#016180]",
    icon: <BookOpen size={15} />,
    label: { en: "Chapters", fil: "Kabanata" },
    href: "#cradles",
  },
  {
    value: "360°",
    color: "text-[#8C5C47]",
    accentHex: "#8C5C47",
    iconBg: "bg-[#8C5C47]/12 text-[#8C5C47]",
    icon: <Globe2 size={15} />,
    label: { en: "Panoramas", fil: "Panorama" },
  },
  {
    value: "12",
    color: "text-[#4A8CB0]",
    accentHex: "#4A8CB0",
    iconBg: "bg-[#4A8CB0]/15 text-[#016180]",
    icon: <Trophy size={15} />,
    label: { en: "Achievements", fil: "Achievements" },
  },
];
