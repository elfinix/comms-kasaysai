import type { ReactNode } from "react";
import { Award, BookOpen, Bot, Compass, Globe2, Trophy } from "lucide-react";
import type { Language, LocalizedText } from "../../services/types";

export interface LandingPillar {
  number: string;
  accentHex: string;
  iconBg: string;
  icon: ReactNode;
  title: LocalizedText;
  desc: LocalizedText;
  tag: LocalizedText;
}

export const HERO_TYPEWRITER_WORDS: Record<Language, readonly string[]> = {
  en: ["Civilizations", "Mesopotamia", "Indus Valley", "China", "Egypt"],
  fil: ["Kabihasnan", "Mesopotamia", "Lambak Indus", "Tsina", "Ehipto"],
};

export const LANDING_PILLARS: LandingPillar[] = [
  {
    number: "01",
    accentHex: "#62A9CE",
    iconBg: "bg-[#2C7DA0] text-[#FBF4EE]",
    icon: <Compass size={22} />,
    title: { en: "360° Panoramic Exploration", fil: "360° Panoramic na Paglalakbay" },
    desc: {
      en: "Step inside Mesopotamia, Mohenjo-Daro, Ancient China, and Ancient Egypt through interactive 360° panoramas.",
      fil: "Pasukin ang Mesopotamia, Mohenjo-Daro, Sinaunang Tsina, at Sinaunang Ehipto gamit ang mga 360° panorama.",
    },
    tag: { en: "Immersive Scenes", fil: "Interaktibong Eksena" },
  },
  {
    number: "02",
    accentHex: "#3E9DC1",
    iconBg: "bg-[#016180] text-[#FBF4EE]",
    icon: <Globe2 size={22} />,
    title: { en: "Seamless and Smoothly Bilingual", fil: "Bilingguwal na Ingles at Filipino" },
    desc: {
      en: "Switch smoothly between English and Filipino anytime, including localized panorama scenes.",
      fil: "Lumipat anumang oras mula Ingles patungong Filipino kasama ang mga lokal na eksena.",
    },
    tag: { en: "English & Filipino", fil: "Ingles at Filipino" },
  },
  {
    number: "03",
    accentHex: "#E3B261",
    iconBg: "bg-[#9E6B24] text-[#FBF4EE]",
    icon: <Bot size={22} />,
    title: { en: "Reflections with KAI's Guidance", fil: "Repleksyong kasama si KAI" },
    desc: {
      en: "Deepen historical thinking with thoughtful chapter questions and student-friendly AI feedback.",
      fil: "Palalimin ang pag-unawa sa kasaysayan gamit ang mga gabay na tanong at puna ni KAI.",
    },
    tag: { en: "AI Companion", fil: "Kasamang AI" },
  },
  {
    number: "04",
    accentHex: "#DF9A7E",
    iconBg: "bg-[#9C573E] text-[#FBF4EE]",
    icon: <Award size={22} />,
    title: { en: "Gamified Quizzes & Achievements", fil: "Gamified na Pagsusulit at 12 Achievements" },
    desc: {
      en: "Unlock civilizations progressively, conquer four distinct themed quiz trials, and collect 12 mastery badges.",
      fil: "Buksan ang bawat kabihasnan nang sunod-sunod, tapusin ang apat na natatanging pagsusulit, at kolektahin ang 12 Achievements.",
    },
    tag: { en: "Mastery Progress", fil: "Progreso at Achievements" },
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
    value: "360°",
    color: "text-[#016180]",
    accentHex: "#016180",
    iconBg: "bg-[#016180]/10 text-[#016180]",
    icon: <Globe2 size={15} />,
    label: { en: "Panoramas", fil: "Panorama" },
  },
  {
    value: "12",
    color: "text-[#8C5C47]",
    accentHex: "#8C5C47",
    iconBg: "bg-[#8C5C47]/12 text-[#8C5C47]",
    icon: <Trophy size={15} />,
    label: { en: "Achievements", fil: "Achievements" },
  },
  {
    value: "5",
    color: "text-[#4A8CB0]",
    accentHex: "#4A8CB0",
    iconBg: "bg-[#4A8CB0]/15 text-[#016180]",
    icon: <BookOpen size={15} />,
    label: { en: "Chapters", fil: "Kabanata" },
    href: "#cradles",
  },
];
