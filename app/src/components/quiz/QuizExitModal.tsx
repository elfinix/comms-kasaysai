import { AlertTriangle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import Modal from "../common/Modal";

interface QuizExitModalProps {
  open: boolean;
  onStay: () => void;
  onLeave: () => void;
}

function QuizExitModal({ open, onStay, onLeave }: QuizExitModalProps) {
  const { t } = useLanguage();

  return (
    <Modal open={open} onClose={onStay} title={t.quiz.exitTitle} maxWidth="sm">
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl bg-[#FDF2E3] border border-[#B86B19]/30 p-3.5 text-[#4C2C17]">
          <AlertTriangle size={22} className="text-[#B86B19] shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed">{t.quiz.exitMessage}</p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onStay}
            className="rounded-xl bg-[#016180] hover:bg-[#4A8CB0] text-[#F8EDE5] px-4 py-2 text-xs sm:text-sm font-bold transition"
          >
            {t.quiz.stayInQuiz}
          </button>
          <button
            type="button"
            onClick={onLeave}
            className="rounded-xl border border-[#B83B3B]/40 bg-[#FCEAEA] hover:bg-[#B83B3B] text-[#B83B3B] hover:text-white px-4 py-2 text-xs sm:text-sm font-bold transition"
          >
            {t.quiz.leaveQuiz}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default QuizExitModal;
