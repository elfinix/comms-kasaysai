import { FileDown, LayoutGrid, List, Monitor, Smartphone } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import {
  exportStudentProgressPdf,
  formatFullName,
} from "../../../services/pdfExportService";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import PrivacyPolicyCard from "../../../components/common/PrivacyPolicyCard";
import { studentProfileStyles } from "./Profile.styles";

function Profile() {
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  const { t, language } = useLanguage();
  const { defaultView, defaultLayout, setDefaultView, setDefaultLayout } =
    usePreferences();

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);

  return (
    <div className="space-y-6 ks-fade-in">
      <h1 className="font-display text-3xl font-bold text-[#4C2C17]">
        {t.student.profileTitle}
      </h1>

      <section className="ks-card rounded-3xl overflow-hidden">
        <div className={studentProfileStyles.bannerGrad} />
        <div className="px-6 pb-6 -mt-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-end gap-4">
            <div className="rounded-full p-1 bg-[#F8EDE5] shadow-md">
              <GenderAvatarIcon gender={studentUser.gender} size="lg" />
            </div>
            <div className="pb-1">
              <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
                {formatFullName(studentUser)}
              </h2>
              <p className="text-xs font-mono text-[#016180] font-semibold">
                Student LRN: {studentUser.lrn} · {studentUser.section}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => exportStudentProgressPdf(studentUser, progress, language)}
            className={studentProfileStyles.downloadBtn}
          >
            <FileDown size={17} />
            <span>{t.student.downloadReport}</span>
          </button>
        </div>

        <div className="px-6 pb-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className={studentProfileStyles.detailTile}>
            <p className="text-[#4C2C17]/60 font-semibold">{t.auth.firstName}</p>
            <p className="font-bold text-[#4C2C17] mt-0.5">{studentUser.firstName}</p>
          </div>
          <div className={studentProfileStyles.detailTile}>
            <p className="text-[#4C2C17]/60 font-semibold">{t.auth.middleName}</p>
            <p className="font-bold text-[#4C2C17] mt-0.5">
              {studentUser.middleName || "—"}
            </p>
          </div>
          <div className={studentProfileStyles.detailTile}>
            <p className="text-[#4C2C17]/60 font-semibold">{t.auth.lastName}</p>
            <p className="font-bold text-[#4C2C17] mt-0.5">
              {studentUser.lastName} {studentUser.suffix}
            </p>
          </div>
          <div className={studentProfileStyles.detailTile}>
            <p className="text-[#4C2C17]/60 font-semibold">{t.auth.gender}</p>
            <p className="font-bold text-[#4C2C17] mt-0.5 capitalize">
              {studentUser.gender}
            </p>
          </div>
        </div>
      </section>

      <section className="ks-card rounded-2xl p-5 sm:p-6 space-y-4">
        <h3 className="font-display text-lg font-bold text-[#4C2C17]">
          {t.student.layoutPrefs}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={studentProfileStyles.prefGroup}>
            <p className="text-xs font-bold uppercase tracking-wider text-[#016180]">
              {t.student.defaultView}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDefaultView("desktop")}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold border transition ${
                  defaultView === "desktop"
                    ? "bg-[#016180] text-[#F8EDE5] border-[#016180]"
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/15 hover:border-[#016180]"
                }`}
              >
                <Monitor size={15} />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setDefaultView("mobile")}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold border transition ${
                  defaultView === "mobile"
                    ? "bg-[#016180] text-[#F8EDE5] border-[#016180]"
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/15 hover:border-[#016180]"
                }`}
              >
                <Smartphone size={15} />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div className={studentProfileStyles.prefGroup}>
            <p className="text-xs font-bold uppercase tracking-wider text-[#016180]">
              {t.student.defaultLayout}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDefaultLayout("card")}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold border transition ${
                  defaultLayout === "card"
                    ? "bg-[#016180] text-[#F8EDE5] border-[#016180]"
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/15 hover:border-[#016180]"
                }`}
              >
                <LayoutGrid size={15} />
                <span>Card</span>
              </button>
              <button
                type="button"
                onClick={() => setDefaultLayout("rows")}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold border transition ${
                  defaultLayout === "rows"
                    ? "bg-[#016180] text-[#F8EDE5] border-[#016180]"
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/15 hover:border-[#016180]"
                }`}
              >
                <List size={15} />
                <span>Rows</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <PrivacyPolicyCard />
    </div>
  );
}

export default Profile;
