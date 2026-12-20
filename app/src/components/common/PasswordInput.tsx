import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  accent?: "teal" | "gold";
}

function PasswordInput({
  id,
  label,
  value,
  onChange,
  placeholder = "••••••••",
  required = true,
  autoComplete,
  accent = "teal",
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  const focusClass =
    accent === "gold"
      ? "focus:border-[#B8823A] focus:ring-[#E3B261]/35"
      : "focus:border-[#016180] focus:ring-[#4A8CB0]/35";
  const eyeHoverClass =
    accent === "gold"
      ? "hover:text-[#9E6B24] hover:bg-[#FDF2E3]"
      : "hover:text-[#016180] hover:bg-[#F8EDE5]";

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#4C2C17] mb-1.5"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className={`w-full rounded-xl border border-[#4C2C17]/20 bg-white px-3.5 py-2.5 pr-11 text-sm text-[#4C2C17] placeholder:text-[#4C2C17]/40 focus:outline-none focus:ring-2 transition ${focusClass}`}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#4C2C17]/60 transition ${eyeHoverClass}`}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export default PasswordInput;
