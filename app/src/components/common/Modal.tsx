import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl";
  children: ReactNode;
}

const WIDTH_CLASS = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

function Modal({
  open,
  onClose,
  title,
  subtitle,
  maxWidth = "md",
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-[#2A160B]/65 backdrop-blur-sm ks-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`w-full ${WIDTH_CLASS[maxWidth]} rounded-3xl bg-[#FDF9F6] shadow-2xl overflow-hidden max-h-[86vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative shrink-0 overflow-hidden flex items-start justify-between gap-4 px-6 py-5 text-[#F8EDE5]"
          style={{
            background:
              "linear-gradient(135deg, #2A160B 0%, #3F2313 55%, #5B3521 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-14 -right-10 w-44 h-44 rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
            }}
          />
          <div className="relative z-10 min-w-0">
            <h3 className="font-display text-xl font-bold leading-snug text-[#FBF4EE] truncate">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs font-mono text-[#E3B261] mt-1">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="relative z-10 w-9 h-9 rounded-full text-[#F8EDE5]/80 hover:text-white bg-white/10 hover:bg-white/20 inline-flex items-center justify-center shrink-0 transition"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5 sm:p-6 overflow-y-auto">{children}</div>
      </div>
    </div>,
    document.body
  );
}

export default Modal;
