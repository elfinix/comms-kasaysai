import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Bot, FileText, Lock, ShieldCheck, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

interface PolicySection {
  number: string;
  title: { en: string; fil: string };
  paragraphs: { en: string[]; fil: string[] };
}

const POLICY_SECTIONS: PolicySection[] = [
  {
    number: "1",
    title: {
      en: "Scope & Purpose",
      fil: "Saklaw at Layunin",
    },
    paragraphs: {
      en: [
        "KASAYSAI is an interactive educational web platform designed for Grade 8 Araling Panlipunan learners and faculty instructors. This Privacy Policy & AI Usage Notice explains how personal and academic information is collected, processed, protected, and used within the platform in alignment with the Philippine Data Privacy Act of 2012 (Republic Act No. 10173) and its Implementing Rules and Regulations.",
        "By creating an account or accessing KASAYSAI learning modules, you acknowledge the practices described in this policy.",
      ],
      fil: [
        "Ang KASAYSAI ay isang interaktibong platapormang pang-edukasyon para sa mga mag-aaral at guro sa Baitang 8 Araling Panlipunan. Ipinapaliwanag ng Patakaran sa Privacy at Paggamit ng AI na ito kung paano kinokolekta, pinoproseso, pinoprotektahan, at ginagamit ang impormasyon alinsunod sa Philippine Data Privacy Act of 2012 (Republic Act No. 10173).",
        "Sa paggawa ng account o paggamit ng mga modyul ng KASAYSAI, kinikilala mo ang mga kasanayang nakasaad sa patakarang ito.",
      ],
    },
  },
  {
    number: "2",
    title: {
      en: "Information We Collect",
      fil: "Impormasyong Kinokolekta Namin",
    },
    paragraphs: {
      en: [
        "We follow strict data minimization principles and collect only information necessary to deliver and evaluate coursework:",
        "• Identity & Account Records: Full name, optional suffix, declared gender (used solely for aggregate demographic summaries and avatar selection), and role-specific identifier (12-digit DepEd Student LRN or Instructor ID).",
        "• Academic & Engagement Records: Chapter completions, quiz answers, scores, completion timestamps, quiz durations, unlocked achievements, and layout/language preferences.",
        "• Optional Reflection Entries: Written responses voluntarily submitted inside KAI's Reflection Journal and the feedback generated in reply.",
        "KASAYSAI does not collect sensitive personal financial information, home addresses, phone numbers, precise geolocation, or biometric records.",
      ],
      fil: [
        "Sumusunod kami sa prinsipyo ng data minimization at kinokolekta lamang ang impormasyong kailangan para sa pagkatuto:",
        "• Impormasyon ng Account: Buong pangalan, opsyonal na suffix, kasarian (para sa buod na report demograpiko at avatar), at pagkakakilanlan (12-digit na DepEd Student LRN o Instructor ID).",
        "• Tala ng Pagkatuto: Mga natapos na kabanata, sagot at marka sa pagsusulit, oras ng pagtatapos, mga nakuhang Achievements, at piniling wika o layout.",
        "• Opsyonal na Repleksyon: Mga isinulat na sagot na boluntaryong ipinasa sa KAI Reflection Journal at ang kaugnay na puna.",
        "Hindi kumokolekta ang KASAYSAI ng impormasyong pinansyal, tirahan, numero ng telepono, lokasyon, o biometric na datos.",
      ],
    },
  },
  {
    number: "3",
    title: {
      en: "How We Use Your Information",
      fil: "Paano Namin Ginagamit ang Impormasyon",
    },
    paragraphs: {
      en: [
        "Collected academic information is used exclusively for legitimate educational purposes: authenticating role-specific access (Student vs. Instructor portals), unlocking sequential chapters, computing quiz results and achievements, displaying historical progress reports, enabling downloadable PDF summaries, and supporting aggregate instructor insights (gender distribution, performance tiers, completion cohorts, and reflection participation).",
        "Personal information is never sold, rented, or used for commercial advertising, behavioral profiling, or unrelated marketing.",
      ],
      fil: [
        "Ginagamit lamang ang nakolektang impormasyon para sa mga lehitimong layuning pang-edukasyon: pag-authenticate ng account, sunod-sunod na pagbubukas ng kabanata, pagkalkula ng marka at Achievements, pagpapakita at pag-export ng PDF na report, at pagbuo ng buod na pagsusuri para sa guro.",
        "Ang iyong personal na datos ay hindi kailanman ibinebenta, pinauupahan, o ginagamit sa komersyal na patalastas.",
      ],
    },
  },
  {
    number: "4",
    title: {
      en: "KAI AI Reflection & Automated Feedback Transparency",
      fil: "Paggamit ng KAI AI at Transparency sa Puna",
    },
    paragraphs: {
      en: [
        "Reflections submitted to KAI are strictly optional and never block chapter unlocking, quizzes, or grading. KAI is designed as a formative learning companion that encourages critical thinking—never a replacement for your teacher's academic judgment or your own intellectual independence.",
        "When live AI integration (Groq API) is enabled, only the student's first name, lesson topic, guide question, language preference, and submitted reflection text are transmitted to generate constructive feedback and an expressive reaction. Sensitive identifiers—such as your 12-digit Student LRN, full name, Instructor ID, or password—are never sent to external AI providers.",
        "When no live API key is configured, or if the external service is unavailable, KASAYSAI automatically operates an offline Smart-Feedback fallback engine and clearly labels the source on the feedback card.",
      ],
      fil: [
        "Ang pagsusumite ng repleksyon kay KAI ay opsyonal at hindi kailanman pumipigil sa pagbubukas ng kabanata o pagsusulit. Si KAI ay gabay lamang sa mapanuring pag-iisip at hindi kapalit ng iyong guro o sariling pagkatuto.",
        "Kapag aktibo ang AI API, tanging unang pangalan, pamagat ng aralin, gabay na tanong, wika, at teksto ng repleksyon ang ipinapadala upang makabuo ng puna. Ang iyong 12-digit na Student LRN, buong pangalan, Instructor ID, at password ay hindi kailanman ipinapadala sa labas.",
        "Kapag walang aktibong API key o hindi maabot ang serbisyo, gumagamit ang KASAYSAI ng offline Smart-Feedback fallback na may malinaw na label sa puna.",
      ],
    },
  },
  {
    number: "5",
    title: {
      en: "Storage, Security & Retention",
      fil: "Pag-iimbak, Seguridad at Tagal ng Datos",
    },
    paragraphs: {
      en: [
        "In the current interactive prototype build, session data operates in local in-memory state seeded with demonstration records and resets upon full page refresh. No passwords or personal reflections are permanently stored on external servers by this preview environment.",
        "For production classroom deployments (e.g., Supabase integration), data will be protected through HTTPS/TLS encryption in transit, row-level access control separating Student and Instructor permissions, password hashing, and school-defined academic retention policies. Records will be retained only for the duration of the instructional term or as required by institutional guidelines.",
      ],
      fil: [
        "Sa kasalukuyang prototype build, ang datos ng session ay tumatakbo lamang sa lokal na memory ng browser at bumabalik sa simula kapag nag-refresh ng pahina. Walang password o personal na repleksyon ang permanenteng itinatago sa labas na server.",
        "Para sa pormal na deployment sa paaralan (hal., Supabase), poprotektahan ang datos gamit ang encryption (HTTPS/TLS), role-based access control sa pagitan ng Mag-aaral at Guro, password hashing, at takdang panahon ng pag-iingat ng paaralan.",
      ],
    },
  },
  {
    number: "6",
    title: {
      en: "Third-Party Services & Embedded Content",
      fil: "Mga Third-Party na Serbisyo at Naka-embed na Nilalaman",
    },
    paragraphs: {
      en: [
        "KASAYSAI may integrate external educational tools strictly to enhance learning quality: Groq API (optional AI feedback generation), Pano.cool (embedded 360° panoramic scenes), and Google Fonts (web typography). Each third-party service operates under its own respective privacy policy.",
        "No third-party advertising networks, cross-site trackers, or social media data brokers are embedded in KASAYSAI.",
      ],
      fil: [
        "Maaaring gumamit ang KASAYSAI ng mga piling panlabas na serbisyo para sa pagkatuto: Groq API (opsyonal na AI feedback), Pano.cool (360° panoramic scenes), at Google Fonts (typography). Ang bawat serbisyo ay may sariling patakaran sa privacy.",
        "Walang third-party advertising network o tracker na nakapaloob sa KASAYSAI.",
      ],
    },
  },
  {
    number: "7",
    title: {
      en: "Student & Minor Privacy Safeguards",
      fil: "Pangangalaga sa Privacy ng mga Mag-aaral",
    },
    paragraphs: {
      en: [
        "Because KASAYSAI serves Grade 8 learners, extra care is taken to minimize exposure of student identities. Student LRNs are never displayed on public pages or shared peer leaderboards. Only authenticated faculty instructors assigned to the platform may inspect individual learner progress for academic support and reporting.",
        "Registration flows for Students and Instructors are intentionally separated to maintain clear role security.",
      ],
      fil: [
        "Dahil ang KASAYSAI ay para sa mga mag-aaral sa Baitang 8, pinapangalagaan namin ang kanilang pagkakakilanlan. Hindi ipinapakita ang Student LRN sa pampublikong pahina o peer leaderboard. Tanging mga awtorisadong guro lamang ang maaaring tumingin ng indibidwal na progreso.",
        "Magkahiwalay ang rehistrasyon ng Mag-aaral at Guro upang mapanatili ang seguridad ng bawat papel.",
      ],
    },
  },
  {
    number: "8",
    title: {
      en: "Your Rights as a Data Subject (RA 10173)",
      fil: "Iyong mga Karapatan sa Ilalim ng RA 10173",
    },
    paragraphs: {
      en: [
        "Under Republic Act No. 10173, learners, parents/guardians, and instructors are entitled to: the Right to be Informed, Right to Access personal academic records, Right to Object to unauthorized processing, Right to Rectify inaccurate information, Right to Erasure or Blocking upon valid request, Right to Data Portability (e.g., downloadable PDF Progress Reports), and the Right to File a Complaint with the National Privacy Commission (NPC).",
      ],
      fil: [
        "Sa ilalim ng RA 10173, may karapatan ang mga mag-aaral, magulang/tagapag-alaga, at guro na: Malaman kung paano ginagamit ang datos, Ma-access ang personal na tala, Tumutol sa hindi awtorisadong pagproseso, Maitama ang maling impormasyon, Mapabura o ma-block ang datos kung kinakailangan, Makakuha ng kopya (hal., PDF Progress Report), at Magsampa ng reklamo sa National Privacy Commission (NPC).",
      ],
    },
  },
  {
    number: "9",
    title: {
      en: "Policy Updates & Contact Information",
      fil: "Mga Pagbabago sa Patakaran at Pakikipag-ugnayan",
    },
    paragraphs: {
      en: [
        "We may update this Privacy Policy & AI Usage Notice periodically to reflect new curriculum features, legal requirements, or security enhancements. Material changes will be accompanied by an updated Effective Date at the top of this notice.",
        "For questions, data correction requests, or privacy concerns regarding KASAYSAI, please contact your Grade 8 Araling Panlipunan instructor or the KASAYSAI project team.",
      ],
      fil: [
        "Maaari naming i-update ang patakarang ito paminsan-minsan upang tumugma sa mga bagong tampok, batas, o pagpapahusay sa seguridad. Ipapakita sa itaas ng dokumento ang petsa ng huling pagbabago.",
        "Para sa mga katanungan o hiling tungkol sa iyong datos sa KASAYSAI, mangyaring makipag-ugnayan sa iyong guro sa Baitang 8 Araling Panlipunan o sa koponan ng KASAYSAI.",
      ],
    },
  },
];

function PrivacyPolicyCard() {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);

  // Close modal cleanly with Escape key & lock background scroll while open
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* Clean compact card on Profile */}
      <section className="rounded-3xl bg-white border border-[#4C2C17]/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-[#016180]/10 text-[#016180] flex items-center justify-center shrink-0">
            <ShieldCheck size={21} />
          </div>
          <div className="min-w-0 space-y-1.5">
            <div>
              <h3 className="font-display text-lg font-bold text-[#4C2C17]">
                {t.student.privacyPolicy}
              </h3>
              <p className="text-xs text-[#4C2C17]/65 mt-0.5">
                {language === "fil"
                  ? "Pinapahalagahan namin ang iyong datos, privacy, at malayang pagkatuto."
                  : "We care about your personal data, privacy, and intellectual independence."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F5EE] text-[#1E7A56] px-2.5 py-0.5">
                <Lock size={11} />
                RA 10173 Aligned
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#016180]/10 text-[#016180] px-2.5 py-0.5">
                <Bot size={11} />
                {language === "fil"
                  ? "Walang PII sa AI"
                  : "Zero PII Sent to AI"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#4C2C17]/[0.06] text-[#4C2C17]/70 px-2.5 py-0.5">
                <FileText size={11} />
                {language === "fil" ? "9 na Seksyon" : "9 Sections"}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-full border border-[#8C5C47]/35 bg-[#FDF9F6] hover:bg-[#4C2C17] hover:border-[#4C2C17] hover:text-[#FBF4EE] text-[#4C2C17] font-bold px-5 text-xs sm:text-sm transition-all duration-200 shrink-0 whitespace-nowrap"
        >
          <span>
            {language === "fil" ? "Basahin ang Patakaran" : "Read Full Policy"}
          </span>
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </button>
      </section>

      {/* Exhaustive Professional Privacy Policy & AI Usage Dialog (portaled to body so fixed overlay covers sidebar & full viewport) */}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-[#2A160B]/65 backdrop-blur-sm ks-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-dialog-title"
            onClick={() => setOpen(false)}
          >
            <div
              className="w-full max-w-3xl max-h-[84vh] flex flex-col rounded-3xl bg-white border border-[#4C2C17]/15 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Dialog Header */}
              <div
                className="shrink-0 px-6 py-5 text-[#F8EDE5] flex items-start justify-between gap-4"
                style={{
                  background:
                    "linear-gradient(135deg, #2A160B 0%, #3F2313 55%, #5B3521 100%)",
                }}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#E3B261]/20 border border-[#E3B261]/35 text-[#E3B261] flex items-center justify-center shrink-0">
                    <ShieldCheck size={22} />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="privacy-dialog-title"
                      className="font-display text-xl sm:text-2xl font-bold text-[#FBF4EE]"
                    >
                      {t.student.privacyPolicy}
                    </h2>
                    <p className="text-xs text-[#F8EDE5]/75 mt-1 font-mono">
                      {language === "fil"
                        ? "Bersyon 1.0 · Epektibo: Disyembre 2026 · RA 10173"
                        : "Version 1.0 · Effective Date: December 2026 · RA 10173"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close privacy policy dialog"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#F8EDE5] inline-flex items-center justify-center shrink-0 transition"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Legal Document Body */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-[#FDF9F6]">
                {POLICY_SECTIONS.map((sec) => (
                  <article
                    key={sec.number}
                    className="space-y-2 pb-5 border-b border-[#4C2C17]/10 last:border-b-0 last:pb-0"
                  >
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#4C2C17] flex items-baseline gap-2">
                      <span className="font-mono text-xs font-bold text-[#016180]">
                        0{sec.number}.
                      </span>
                      <span>{sec.title[language]}</span>
                    </h3>
                    <div className="space-y-2.5 text-xs sm:text-sm text-[#4C2C17]/88 leading-[1.7] max-w-[74ch]">
                      {sec.paragraphs[language].map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {/* Sticky Dialog Footer */}
              <div className="shrink-0 px-6 py-4 bg-white border-t border-[#4C2C17]/12 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-mono text-[#4C2C17]/55">
                  {language === "fil"
                    ? "Huling na-update: Disyembre 2026"
                    : "Last updated: December 2026"}
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-[#016180] hover:bg-[#0E7A9C] text-[#FBF4EE] font-bold px-6 py-2.5 text-xs sm:text-sm transition-colors"
                >
                  {language === "fil" ? "Isara" : "Close"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export default PrivacyPolicyCard;
