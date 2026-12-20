import { BookOpenCheck, Languages, MessageSquareHeart, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import KaiMascotCanvas from "../../../components/three/KaiMascotCanvas";

const KAI_HIGHLIGHTS = [
  {
    icon: <MessageSquareHeart size={18} />,
    accent: "#62A9CE",
    title: { en: "Chapter-Specific Guide Prompts", fil: "Gabay na Tanong Bawat Kabanata" },
    desc: {
      en: "Every civilization features its own historical reflection question tailored to Grade 8 competencies.",
      fil: "May natatanging tanong sa bawat kabihasnan na akma sa Grade 8 Araling Panlipunan.",
    },
  },
  {
    icon: <Languages size={18} />,
    accent: "#E3B261",
    title: { en: "Bilingual Constructive Feedback", fil: "Bilingguwal na Nakabubuong Puna" },
    desc: {
      en: "Write 50+ characters in English or Filipino and receive encouraging, age-appropriate feedback.",
      fil: "Magsulat ng 50+ karakter sa Ingles o Filipino upang makatanggap ng makabuluhang puna.",
    },
  },
  {
    icon: <ShieldCheck size={18} />,
    accent: "#DF9A7E",
    title: { en: "Safe, Optional & Privacy-First", fil: "Ligtas, Opsyonal, at Pribado" },
    desc: {
      en: "Your personal details stay private—nothing sensitive is ever sent to AI, and feedback still works even offline.",
      fil: "Mananatiling pribado ang iyong impormasyon—walang sensitibong detalye na ipinapadala sa AI, at gumagana pa rin ito kahit offline.",
    },
  },
];

function MeetKaiSection() {
  const { t, pick, language } = useLanguage();

  return (
    <section
      id="meet-kai"
      className="relative overflow-hidden py-18 sm:py-24 px-4 sm:px-6 text-[#F8EDE5]"
      style={{
        background:
          "linear-gradient(145deg, #014258 0%, #016180 55%, #165B75 100%)",
      }}
    >
      {/* Subtle atmospheric glow & heritage dot overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #62A9CE 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-18 blur-3xl"
        style={{ background: "radial-gradient(circle, #E3B261 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage: "radial-gradient(#F8EDE5 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Editorial Copy + Interactive Feature Cards */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E3B261]">
              <span className="w-6 h-[2px] bg-[#E3B261]/80 rounded-full" />
              {language === "fil" ? "Kasamang AI sa Pagninilay" : "AI Reflection Companion"}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.6rem] font-display font-bold text-[#FBF4EE] leading-tight">
              {language === "fil" ? "Kilalanin si K" : "Meet K"}
              <span className="text-[#E3B261]">AI</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F8EDE5]/88 leading-relaxed">
              {t.landing.meetKaiSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            {KAI_HIGHLIGHTS.map((item) => (
              <div
                key={item.title.en}
                data-anime
                className="group rounded-2xl bg-[#013243]/45 border border-[#F8EDE5]/16 p-4 flex items-start gap-3.5 transition-all duration-500 ease-out hover:bg-[#013243]/68 hover:border-[#F8EDE5]/35 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/20"
              >
                <div
                  className="w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 text-[#013243] transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#FBF4EE]">
                    {pick(item.title)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F8EDE5]/82 leading-relaxed mt-0.5">
                    {pick(item.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#F8EDE5]/75">
            <BookOpenCheck size={15} className="text-[#E3B261]" />
            <span>
              {language === "fil"
                ? "I-hover o pindutin si KAI upang magbago ang kanyang ekspresyon at kumaway!"
                : "Hover or click KAI to make him wave and switch to a random mood!"}
            </span>
          </p>
        </div>

        {/* Right: Warm Parchment Stage for 3D Salakot KAI */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#FBF4EE] to-[#F3E2D2] border border-white/25 p-5 sm:p-6 transition-shadow duration-500 hover:shadow-2xl hover:shadow-black/25">
            <KaiMascotCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}

export default MeetKaiSection;
