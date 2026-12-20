import { LayoutGrid, List, Monitor, Smartphone } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { formatFullName } from "../../../services/pdfExportService";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import PrivacyPolicyCard from "../../../components/common/PrivacyPolicyCard";
import { instructorProfileStyles } from "./Profile.styles";

function Profile() {
  const { instructorUser } = useAuth();
  const { t } = useLanguage();
  const { defaultView, defaultLayout, setDefaultView, setDefaultLayout } =
    usePreferences();

  if (!instructorUser) return null;

  return (
    <div className="space-y-6 ks-fade-in">
      <h1 className="font-display text-3xl font-bold text-[#4C2C17]">
        {t.instructor.profileTitle}
      </h1>

      <section className="ks-card rounded-3xl overflow-hidden">
        <div className={instructorProfileStyles.bannerGrad} />
        <div className="px-6 pb-6 -mt-9 flex items-end gap-4">
          <div className="rounded-full p-1 bg-[#F8EDE5] shadow-md">
            <GenderAvatarIcon gender={instructorUser.gender} size="lg" />
          </div>
          <div className="pb-1">
            <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
              {formatFullName(instructorUser)}
            </h2>
            <p className="text-xs font-mono text-[#016180] font-semibold">
              ID: {instructorUser.instructorId} · {instructorUser.department}
            </p>
          </div>
        </div>

        <div className="px-6 pb-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className={instructorProfileStyles.detailTile}>
            <p className="text-[#4C2C17]/60 font-semibold">{t.auth.department}</p>
            <p className="font-bold text-[#4C2C17] mt-0.5">
              {instructorUser.department}
            </p>
          </div>
          <div className={instructorProfileStyles.detailTile}>
            <p className="text-[#4C2C17]/60 font-semibold">{t.auth.subject}</p>
            <p className="font-bold text-[#4C2C17] mt-0.5">
              {instructorUser.subject}
            </p>
          </div>
          <div className={instructorProfileStyles.detailTile}>
            <p className="text-[#4C2C17]/60 font-semibold">{t.auth.instructorId}</p>
            <p className="font-mono font-bold text-[#016180] mt-0.5">
              {instructorUser.instructorId}
            </p>
          </div>
          <div className={instructorProfileStyles.detailTile}>
            <p className="text-[#4C2C17]/60 font-semibold">{t.auth.gender}</p>
            <p className="font-bold text-[#4C2C17] mt-0.5 capitalize">
              {instructorUser.gender}
            </p>
          </div>
        </div>
      </section>

      <section className="ks-card rounded-2xl p-5 sm:p-6 space-y-4">
        <h3 className="font-display text-lg font-bold text-[#4C2C17]">
          {t.student.layoutPrefs}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={instructorProfileStyles.prefGroup}>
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
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/15"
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
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/15"
                }`}
              >
                <Smartphone size={15} />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div className={instructorProfileStyles.prefGroup}>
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
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/15"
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
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/15"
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
