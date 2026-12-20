import type { ReactNode } from "react";
import { Award, Compass, Globe2, Sparkles } from "lucide-react";
import type { LocalizedText } from "../../services/types";

export interface LandingPillar {
  icon: ReactNode;
  title: LocalizedText;
  desc: LocalizedText;
}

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
    icon: <Sparkles size={22} />,
    title: { en: "KAI Guided Reflections", fil: "Pagninilay kasama si KAI" },
    desc: {
      en: "Deepen historical thinking with thoughtful chapter prompts and student-friendly AI feedback.",
      fil: "Palalimin ang pag-unawa sa kasaysayan gamit ang mga gabay na tanong at puna ni KAI.",
    },
  },
  {
    icon: <Award size={22} />,
    title: { en: "Gamified Quizzes & 12 Awards", fil: "Gamified na Pagsusulit at 12 Parangal" },
    desc: {
      en: "Unlock civilizations progressively, conquer themed quiz trials, and collect mastery badges.",
      fil: "Buksan ang bawat kabihasnan nang sunod-sunod at kolektahin ang 12 parangal.",
    },
  },
];

export const HERO_STATS = [
  { value: "5", color: "text-[#016180]", label: { en: "Chapters", fil: "Kabanata" } },
  { value: "360°", color: "text-[#8C5C47]", label: { en: "Panoramas", fil: "Panorama" } },
  { value: "12", color: "text-[#4A8CB0]", label: { en: "Awards", fil: "Parangal" } },
];
