import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
}

interface CustomDropdownProps<T extends string = string> {
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
  align?: "left" | "right";
  icon?: ReactNode;
}

function CustomDropdown<T extends string = string>({
  value,
  options,
  onChange,
  ariaLabel,
  className = "",
  align = "left",
  icon,
}: CustomDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full inline-flex items-center justify-between gap-2.5 rounded-full border bg-[#FDF9F6] px-4 py-2 text-xs sm:text-sm font-semibold text-[#4C2C17] transition-all duration-200 whitespace-nowrap ${
          open
            ? "border-[#016180] bg-white ring-2 ring-[#4A8CB0]/25"
            : "border-[#4C2C17]/18 hover:border-[#016180]/60 hover:bg-white"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          {icon && (
            <span className="shrink-0 text-[#8C5C47]/80">{icon}</span>
          )}
          <span className="truncate">{selected?.label}</span>
        </span>
        <ChevronDown
          size={15}
          className={`shrink-0 text-[#8C5C47] transition-transform duration-200 ${
            open ? "rotate-180 text-[#016180]" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute top-full mt-2 z-40 min-w-[168px] rounded-2xl bg-white border border-[#4C2C17]/12 shadow-xl shadow-[#4C2C17]/12 p-1.5 ks-fade-in ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-left transition-colors ${
                    isSelected
                      ? "bg-[#016180]/10 text-[#016180]"
                      : "text-[#4C2C17] hover:bg-[#F8EDE5]"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check size={14} className="shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default CustomDropdown;
