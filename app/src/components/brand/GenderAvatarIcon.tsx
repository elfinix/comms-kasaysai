import { User } from "lucide-react";
import type { Gender } from "../../services/types";

interface GenderAvatarIconProps {
  gender: Gender;
  size?: "sm" | "md" | "lg";
}

const GENDER_STYLE: Record<Gender, { bg: string; fg: string; ring: string }> = {
  male: {
    bg: "bg-blue-100",
    fg: "text-blue-600",
    ring: "ring-blue-300/70",
  },
  female: {
    bg: "bg-pink-100",
    fg: "text-pink-600",
    ring: "ring-pink-300/70",
  },
  "non-binary": {
    bg: "bg-purple-100",
    fg: "text-purple-600",
    ring: "ring-purple-300/70",
  },
};

const SIZE_MAP = {
  sm: { box: "w-9 h-9", icon: 18 },
  md: { box: "w-11 h-11", icon: 22 },
  lg: { box: "w-16 h-16", icon: 32 },
};

function GenderAvatarIcon({ gender, size = "md" }: GenderAvatarIconProps) {
  const palette = GENDER_STYLE[gender];
  const dims = SIZE_MAP[size];

  return (
    <div
      className={`${dims.box} ${palette.bg} ${palette.fg} ring-2 ${palette.ring} rounded-full inline-flex items-center justify-center shrink-0 shadow-xs`}
      aria-label={`Avatar (${gender})`}
    >
      <User size={dims.icon} strokeWidth={2.2} />
    </div>
  );
}

export default GenderAvatarIcon;
