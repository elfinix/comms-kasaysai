import { Link } from "react-router-dom";
import { BookOpenCheck, Bot, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { LESSONS_LIST } from "../../../services/lessonsData";
import { TRAILBLAZERS } from "../../../services/mockdata";
import KasaysaiLogo from "../../../components/brand/KasaysaiLogo";
import KaiMascotCanvas from "../../../components/three/KaiMascotCanvas";
import { LANDING_PILLARS } from "../Landing.constants";
import { landingStyles } from "../Landing.styles";

function LandingSections() {
  const { t, pick, language } = useLanguage();

  return (
    <>
      <section id="about" className={landingStyles.sectionLight}>
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
              {language === "fil" ? "Tungkol sa Proyekto" : "About the Project"}
            </span>
            <h2 className={landingStyles.sectionHeading}>{t.landing.aboutTitle}</h2>
            <p className="mt-3 text-[#4C2C17]/75 leading-relaxed">
              {t.landing.aboutSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LANDING_PILLARS.map((pillar) => (
              <div
                key={pillar.title.en}
                data-anime
                className={`${landingStyles.flatCard} p-5 flex flex-col gap-3 hover:-translate-y-1`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#016180] text-[#F8EDE5] flex items-center justify-center">
                  {pillar.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-[#4C2C17]">
                  {pick(pillar.title)}
                </h3>
                <p className="text-sm text-[#4C2C17]/75 leading-relaxed">
                  {pick(pillar.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cradles" className={landingStyles.sectionCream}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#016180]">
                {language === "fil" ? "Paglalakbay sa Kurikulum" : "Curriculum Roadmap"}
              </span>
              <h2 className={landingStyles.sectionHeading}>{t.landing.cradlesTitle}</h2>
              <p className="mt-2 text-[#4C2C17]/75">{t.landing.cradlesSubtitle}</p>
            </div>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-[#8C5C47] text-[#F8EDE5] px-4 py-2.5 text-sm font-semibold hover:bg-[#4C2C17] transition self-start"
            >
              <BookOpenCheck size={17} />
              <span>{t.auth.createAccount}</span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LESSONS_LIST.map((lesson, index) => (
              <div
                key={lesson.slug}
                data-anime
                className={`${landingStyles.flatCard} p-4 flex flex-col justify-between gap-3 relative overflow-hidden`}
              >
                <div
                  className="h-1.5 w-full absolute top-0 left-0"
                  style={{ backgroundColor: lesson.accentColor }}
                />
                <div className="pt-1">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8C5C47]">
                    {index === 0 ? "00 · Intro" : `0${index} · Chapter`}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#4C2C17]">
                    {pick(lesson.title)}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#4C2C17]/70 leading-relaxed">
                    {pick(lesson.subtitle)}
                  </p>
                </div>
                <p className="text-[11px] font-mono text-[#016180] font-semibold">
                  {pick(lesson.era)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="meet-kai" className={landingStyles.sectionTeal}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-[#F8EDE5]">
              <Bot size={14} />
              AI Reflection Companion
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">
              {t.landing.meetKaiTitle}
            </h2>
            <p className="text-[#F8EDE5]/85 leading-relaxed text-base">
              {t.landing.meetKaiSubtitle}
            </p>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-2.5 text-sm">
              <p className="font-semibold text-[#F8EDE5]">
                {language === "fil"
                  ? "Paano tumutulong si KAI sa bawat aralin:"
                  : "How KAI guides every chapter:"}
              </p>
              <ul className="space-y-1.5 text-[#F8EDE5]/85 list-disc list-inside text-xs sm:text-sm">
                <li>
                  {language === "fil"
                    ? "Nagbibigay ng natatanging gabay na tanong sa bawat kabihasnan."
                    : "Asks a custom historical guide question tailored to each civilization."}
                </li>
                <li>
                  {language === "fil"
                    ? "Hinihikayat ang malalim na sagot (50+ karakter) nang may puna sa Ingles o Filipino."
                    : "Encourages thoughtful 50+ character reflections with bilingual constructive feedback."}
                </li>
                <li>
                  {language === "fil"
                    ? "Ligtas, pang-mag-aaral, at nakatuon sa Grade 8 Araling Panlipunan."
                    : "Safe, encouraging, and aligned to Grade 8 Araling Panlipunan competencies."}
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-[#F8EDE5] rounded-3xl p-4 sm:p-6 border border-white/20 hover:shadow-2xl transition">
            <KaiMascotCanvas />
          </div>
        </div>
      </section>

      <section id="trailblazers" className="py-16 sm:py-20 px-4 sm:px-6 bg-white/65">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
              {language === "fil" ? "Pangkat ng Proyekto" : "Behind the Platform"}
            </span>
            <h2 className={landingStyles.sectionHeading}>
              {t.landing.trailblazersTitle}
            </h2>
            <p className="mt-2 text-[#4C2C17]/75">{t.landing.trailblazersSubtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRAILBLAZERS.map((member) => (
              <div
                key={member.id}
                data-anime
                className={`${landingStyles.flatCard} p-5 flex flex-col items-center text-center gap-3 hover:-translate-y-1`}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center font-display text-2xl font-bold text-[#F8EDE5] ring-4 ring-[#F8EDE5]"
                  style={{ backgroundColor: member.accentBg }}
                >
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#4C2C17]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#016180] mt-0.5">
                    {pick(member.role)}
                  </p>
                </div>
                <p className="text-xs text-[#4C2C17]/75 leading-relaxed flex-1">
                  {pick(member.bio)}
                </p>
                <div className="flex items-center gap-2 pt-2 border-t border-[#4C2C17]/10 w-full justify-center">
                  <a
                    href={`mailto:${member.email}`}
                    title={member.email}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#F8EDE5] px-2.5 py-1.5 text-xs font-semibold text-[#4C2C17] hover:bg-[#016180] hover:text-[#F8EDE5] transition"
                  >
                    <Mail size={14} />
                    <span>Email</span>
                  </a>
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#4A8CB0]/15 px-2.5 py-1.5 text-xs font-semibold text-[#016180] hover:bg-[#016180] hover:text-[#F8EDE5] transition"
                  >
                    <Linkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#4C2C17] text-[#F8EDE5] py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <KasaysaiLogo variant="dark" size="md" />
            <p className="text-xs text-[#F8EDE5]/75 max-w-md">
              {t.common.tagline} —{" "}
              {language === "fil"
                ? "Gamified na pagkatuto para sa mga Sinaunang Kabihasnan ng Daigdig."
                : "Gamified learning platform for Grade 8 World History & Ancient Civilizations."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#F8EDE5]/85">
            <Link to="/login/student" className="hover:text-white transition">
              {t.landing.letsLearn}
            </Link>
            <Link to="/login/instructor" className="hover:text-white transition">
              {t.landing.instructors}
            </Link>
            <Link to="/register" className="hover:text-white transition">
              {t.auth.createAccount}
            </Link>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#F8EDE5]/65">
          <span>© {new Date().getFullYear()} KASAYSAI. All rights reserved.</span>
          <span>Grade 8 Araling Panlipunan · Powered by 360° Panoramas & KAI</span>
        </div>
      </footer>
    </>
  );
}

export default LandingSections;
