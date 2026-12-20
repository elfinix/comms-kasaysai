import { Link } from "react-router-dom";
import { Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { TRAILBLAZERS } from "../../../services/mockdata";
import KasaysaiLogo from "../../../components/brand/KasaysaiLogo";
import { landingStyles } from "../Landing.styles";
import AboutSection from "./AboutSection";
import ChaptersSection from "./ChaptersSection";
import MeetKaiSection from "./MeetKaiSection";

function LandingSections() {
  const { t, pick, language } = useLanguage();

  return (
    <>
      <AboutSection />

      <ChaptersSection />

      <MeetKaiSection />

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
