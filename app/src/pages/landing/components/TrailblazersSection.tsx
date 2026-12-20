import { Github, Linkedin, Mail, UserRound } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { TRAILBLAZERS } from "../../../services/mockdata";
import { landingStyles } from "../Landing.styles";

const FIZZ_BUBBLES = [
  { left: "14%", size: 7, fd: "1.9s", delay: "0s" },
  { left: "30%", size: 5, fd: "1.5s", delay: "0.3s" },
  { left: "52%", size: 9, fd: "2.1s", delay: "0.15s" },
  { left: "71%", size: 6, fd: "1.7s", delay: "0.45s" },
  { left: "86%", size: 8, fd: "2.0s", delay: "0.25s" },
];

function TrailblazersSection() {
  const { t, pick, language } = useLanguage();

  return (
    <section
      id="trailblazers"
      className="relative overflow-hidden py-18 sm:py-24 px-4 sm:px-6 bg-[#F8EDE5] ks-heritage-pattern"
    >
      <div className="max-w-6xl mx-auto">
        {/* Clean Editorial Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8C5C47]">
            <span className="w-6 h-[2px] bg-[#8C5C47]/70 rounded-full" />
            {language === "fil" ? "Pangkat ng Proyekto" : "Behind the Platform"}
            <span className="w-6 h-[2px] bg-[#8C5C47]/70 rounded-full" />
          </span>
          <h2 className={landingStyles.sectionHeading}>
            {t.landing.trailblazersTitle}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#4C2C17]/78 leading-relaxed">
            {language === "fil" ? (
              <>
                Kilalanin ang pangkat ng mga guro, inhinyero, at disenyador sa likod ng{" "}
                <span className="font-semibold text-[#016180]">
                  KASAYS<span className="text-[#8C5C47]">AI</span>
                </span>
                .
              </>
            ) : (
              <>
                Meet the team crafting{" "}
                <span className="font-semibold text-[#016180]">
                  KASAYS<span className="text-[#8C5C47]">AI</span>
                </span>
                .
              </>
            )}
          </p>
        </div>

        {/* 4 Trailblazer Cards with Soda-Fizz Liquid Fill Inversion */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRAILBLAZERS.map((member) => (
            <article
              key={member.id}
              data-anime
              className="group relative overflow-hidden rounded-2xl bg-white border border-[#4C2C17]/12 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-[#4C2C17]/20"
            >
              {/* Top member accent rule */}
              <div
                className="relative z-20 h-[4px] w-full"
                style={{ backgroundColor: member.accentBg }}
              />

              {/* Rising Soda-Fizz Liquid Wave Fill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[112%] z-0 translate-y-[95%] group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {/* Wide, smooth single-swell flowing wave */}
                <div className="w-full overflow-hidden h-5 -mb-[1px]">
                  <svg
                    viewBox="0 0 1280 28"
                    preserveAspectRatio="none"
                    className="ks-wave-flow block w-[200%] h-5 will-change-transform"
                    style={{ "--wd": "6.5s" } as React.CSSProperties}
                  >
                    <path
                      d="M0 14 Q160 1 320 14 T640 14 Q800 1 960 14 T1280 14 L1280 28 L0 28 Z"
                      fill={member.accentBg}
                    />
                  </svg>
                </div>
                <div
                  className="relative w-full h-full overflow-hidden"
                  style={{ backgroundColor: member.accentBg }}
                >
                  {FIZZ_BUBBLES.map((b, i) => (
                    <span
                      key={i}
                      className="ks-fizz-bubble absolute bottom-6 rounded-full bg-white/30 opacity-0"
                      style={
                        {
                          left: b.left,
                          width: `${b.size}px`,
                          height: `${b.size}px`,
                          "--fd": b.fd,
                          "--fdelay": b.delay,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Portrait Area */}
              <div className="relative z-10 p-5 pb-4 flex flex-col items-center text-center gap-3.5 flex-1">
                <div className="relative">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      className="w-28 h-28 rounded-full object-cover ring-4 ring-[#F8EDE5] group-hover:ring-white/30 transition-all duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="w-28 h-28 rounded-full flex items-center justify-center ring-4 ring-[#F8EDE5] bg-[#F8EDE5] group-hover:bg-white/18 group-hover:ring-white/30 transition-all duration-500 group-hover:scale-105"
                      style={{ color: member.accentBg }}
                    >
                      <UserRound
                        size={42}
                        strokeWidth={1.6}
                        className="group-hover:text-[#FBF4EE] transition-colors duration-300"
                      />
                    </div>
                  )}
                  <span
                    className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full text-[11px] font-sans font-bold leading-none tracking-tight text-[#FBF4EE] inline-flex items-center justify-center ring-2 ring-white group-hover:ring-white/90 transition-all duration-300"
                    style={{ backgroundColor: member.accentBg }}
                  >
                    {member.initials}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-base sm:text-[1.05rem] font-bold text-[#4C2C17] group-hover:text-[#FBF4EE] leading-snug transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p
                    className="text-xs font-semibold group-hover:!text-[#F3DEC5] transition-colors duration-300"
                    style={{ color: member.accentBg }}
                  >
                    {pick(member.role)}
                  </p>
                </div>

                <p className="text-xs text-[#4C2C17]/65 group-hover:text-[#F8EDE5]/85 leading-relaxed transition-colors duration-300">
                  {pick(member.bio)}
                </p>
              </div>

              {/* Action Footer with generous bottom leeway above the resting wave */}
              <div className="relative z-10 px-4 pt-3.5 pb-7 border-t border-[#4C2C17]/10 group-hover:border-white/20 grid grid-cols-2 gap-2 transition-colors duration-300">
                <a
                  href={`mailto:${member.email}`}
                  title={member.email}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#4C2C17]/15 bg-[#FDF9F6] px-2.5 py-2 text-xs font-semibold text-[#4C2C17] group-hover:bg-white/15 group-hover:border-white/30 group-hover:text-[#FBF4EE] hover:!bg-white hover:!text-[#4C2C17] transition-all duration-200"
                >
                  <Mail size={13} />
                  <span>Email</span>
                </a>
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#016180]/10 border border-[#016180]/20 px-2.5 py-2 text-xs font-semibold text-[#016180] group-hover:bg-white/20 group-hover:border-white/35 group-hover:text-[#FBF4EE] hover:!bg-white hover:!text-[#016180] transition-all duration-200"
                >
                  <Linkedin size={13} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Full-Width Balanced Developer Strip with Matching Fizz Inversion */}
        <div
          data-anime
          className="group relative overflow-hidden mt-6 rounded-2xl bg-white/95 border border-[#4C2C17]/12 px-5 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#4C2C17] hover:shadow-lg hover:shadow-[#4C2C17]/20"
        >
          {/* Left espresso accent bar (flush inside rounded edge, covered seamlessly on fizz hover) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-[#4C2C17] z-20"
          />

          {/* Rising espresso liquid fill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[1px] bottom-0 h-[125%] z-0 translate-y-[92%] group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <div className="w-full overflow-hidden h-4 -mb-[1px]">
              <svg
                viewBox="0 0 1280 18"
                preserveAspectRatio="none"
                className="ks-wave-flow block w-[200%] h-4 will-change-transform"
                style={{ "--wd": "8.5s" } as React.CSSProperties}
              >
                <path
                  d="M0 9 Q160 1 320 9 T640 9 Q800 1 960 9 T1280 9 L1280 18 L0 18 Z"
                  fill="#4C2C17"
                />
              </svg>
            </div>
            <div className="relative w-full h-full overflow-hidden bg-[#4C2C17]">
              {FIZZ_BUBBLES.map((b, i) => (
                <span
                  key={i}
                  className="ks-fizz-bubble absolute bottom-2 rounded-full bg-white/25 opacity-0"
                  style={
                    {
                      left: b.left,
                      width: `${b.size}px`,
                      height: `${b.size}px`,
                      "--fd": b.fd,
                      "--fdelay": b.delay,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3.5 min-w-0">
            <img
              src="https://avatars.githubusercontent.com/u/150649756?v=4"
              alt="@elfinix"
              className="w-12 h-12 rounded-full object-cover ring-2 ring-[#F8EDE5] group-hover:ring-white/30 shrink-0 transition-all duration-300"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                <p className="font-display text-base font-bold text-[#4C2C17] group-hover:text-[#FBF4EE] leading-tight transition-colors duration-300">
                  @elfinix
                </p>
                <span className="hidden sm:inline text-[#4C2C17]/30 group-hover:text-[#F8EDE5]/40 transition-colors">
                  ·
                </span>
                <p className="text-xs font-semibold text-[#016180] group-hover:text-[#E3B261] transition-colors duration-300">
                  {language === "fil"
                    ? "Inhinyerong Pangsolusyon"
                    : "Solutions Engineer"}
                </p>
              </div>
              <p className="text-xs text-[#4C2C17]/65 group-hover:text-[#F8EDE5]/80 mt-0.5 transition-colors duration-300">
                {language === "fil"
                  ? "Pagbuo at arkitektura ng KASAYSAI platform"
                  : "Platform engineering & technical architecture"}
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 shrink-0 self-end sm:self-center">
            <a
              href="mailto:alcoronel.tech@gmail.com"
              title="alcoronel.tech@gmail.com"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#4C2C17]/15 bg-[#FDF9F6] px-3.5 py-2 text-xs font-semibold text-[#4C2C17] group-hover:bg-white/15 group-hover:border-white/30 group-hover:text-[#FBF4EE] hover:!bg-white hover:!text-[#4C2C17] transition-all duration-200"
            >
              <Mail size={13} />
              <span>Email</span>
            </a>
            <a
              href="https://github.com/elfinix"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#4C2C17] px-3.5 py-2 text-xs font-semibold text-[#F8EDE5] group-hover:bg-white/20 group-hover:border group-hover:border-white/35 group-hover:text-[#FBF4EE] hover:!bg-white hover:!text-[#4C2C17] transition-all duration-200"
            >
              <Github size={13} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrailblazersSection;
