import { ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function PrivacyPolicyCard() {
  const { language, t } = useLanguage();

  return (
    <section className="ks-card rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-[#016180]/10 text-[#016180] flex items-center justify-center">
          <ShieldCheck size={20} />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-[#4C2C17]">
            {t.student.privacyPolicy}
          </h3>
          <p className="text-xs text-[#4C2C17]/65">
            Republic Act No. 10173 (Philippine Data Privacy Act of 2012) & Responsible AI
          </p>
        </div>
      </div>

      <div className="space-y-3 text-xs sm:text-sm text-[#4C2C17]/85 leading-relaxed">
        <div className="rounded-xl bg-[#F8EDE5]/70 p-3.5 space-y-1">
          <p className="font-bold text-[#016180]">
            {language === "fil"
              ? "1. Proteksyon ng Datos (Data Privacy Act — RA 10173)"
              : "1. Data Minimization & Protection (RA 10173)"}
          </p>
          <p>
            {language === "fil"
              ? "Kinokolekta lamang ng KASAYSAI ang kinakailangang impormasyong pang-edukasyon (Pangalan, Student LRN o Instructor ID, Seksyon, Kasarian, at mga marka sa aralin) para sa pagsubaybay ng pagkatuto sa Grade 8 Araling Panlipunan. Hindi ibinabahagi sa labas ng paaralan ang iyong personal na datos."
              : "KASAYSAI collects only the minimal academic details required for Grade 8 Araling Panlipunan progress tracking (Name, Student LRN or Instructor ID, Section, Gender, lesson completions, and quiz scores). Personal records are never sold or shared with third-party advertisers."}
          </p>
        </div>

        <div className="rounded-xl bg-[#016180]/6 border border-[#016180]/15 p-3.5 space-y-1">
          <p className="font-bold text-[#8C5C47] inline-flex items-center gap-1.5">
            <Sparkles size={14} />
            <span>
              {language === "fil"
                ? "2. Paggamit ng KAI (AI Reflection Assistant)"
                : "2. KAI AI Reflection Usage & Transparency"}
            </span>
          </p>
          <p>
            {language === "fil"
              ? "Ang iyong pagninilay kay KAI ay opsyonal at ginagamit lamang upang magbigay ng nakabubuong puna. Walang sensitibong impormasyon (tulad ng LRN o password) ang ipinapadala sa Groq AI. Kapag walang aktibong API key, gumagamit ang sistema ng malinaw na markadong Smart-Feedback fallback."
              : "Reflections sent to KAI are optional and used exclusively to generate constructive educational feedback. Sensitive identifiers (such as Student LRN or passwords) are never transmitted to Groq AI. When no live API key is active, KAI runs a clearly labeled Smart-Feedback fallback mode locally."}
          </p>
        </div>
      </div>
    </section>
  );
}

export default PrivacyPolicyCard;
