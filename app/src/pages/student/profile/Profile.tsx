import { useState, type FormEvent } from "react";
import {
  Check,
  Circle,
  FileDown,
  Languages,
  LayoutGrid,
  List,
  Pencil,
  X,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import {
  exportStudentProgressPdf,
  formatFullName,
} from "../../../services/pdfExportService";
import type { Gender } from "../../../services/types";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import ProfileKaiBanner3D from "../../../components/three/ProfileKaiBanner3D";
import PrivacyPolicyCard from "../../../components/common/PrivacyPolicyCard";
import { studentProfileStyles } from "./Profile.styles";

function Profile() {
  const { studentUser } = useAuth();
  const { getStudentProgress, updateUserProfile } = useData();
  const { t, language } = useLanguage();
  const {
    defaultLayout,
    langToggleStyle,
    setDefaultLayout,
    setLangToggleStyle,
  } = usePreferences();

  const [isEditing, setIsEditing] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [suffix, setSuffix] = useState("");
  const [gender, setGender] = useState<Gender>("male");
  const [formError, setFormError] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);

  const openEditor = () => {
    setFirstName(studentUser.firstName);
    setMiddleName(studentUser.middleName);
    setLastName(studentUser.lastName);
    setSuffix(studentUser.suffix);
    setGender(studentUser.gender);
    setFormError("");
    setSavedNotice(false);
    setIsEditing(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!firstName.trim() || !lastName.trim()) {
      setFormError(
        language === "fil"
          ? "Kinakailangan ang Unang Pangalan at Apelyido."
          : "First name and last name are required."
      );
      return;
    }

    const res = await updateUserProfile(studentUser.id, "student", {
      firstName,
      middleName,
      lastName,
      suffix,
      gender,
    });

    if (!res.ok) {
      setFormError(res.error ?? "Failed to update profile.");
      return;
    }

    setIsEditing(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-6 ks-fade-in">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
          {language === "fil" ? "Account at Mga Setting" : "Account & Settings"}
        </span>
        <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
          {t.student.profileTitle}
        </h1>
      </div>

      {/* Unified Espresso Identity Card */}
      <section className="rounded-3xl bg-white border border-[#4C2C17]/12 overflow-hidden">
        <div
          className={studentProfileStyles.heroBanner}
          style={{
            background:
              "linear-gradient(135deg, #2A160B 0%, #3F2313 52%, #5B3521 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-12 w-72 h-72 rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage: "radial-gradient(#F8EDE5 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />

          <div className="relative z-10 flex items-center gap-4 min-w-0">
            <div className="rounded-full p-1 bg-[#F8EDE5]/95 shadow-md shrink-0">
              <GenderAvatarIcon gender={studentUser.gender} size="lg" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E3B261]">
                {t.common.student}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FBF4EE] mt-0.5 truncate">
                {formatFullName(studentUser)}
              </h2>
              <p className="text-xs font-mono text-[#F8EDE5]/80 mt-1">
                LRN: {studentUser.lrn}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              exportStudentProgressPdf(studentUser, progress, language)
            }
            className={`relative z-10 sm:mr-40 lg:mr-44 ${studentProfileStyles.downloadBtn}`}
          >
            <FileDown size={17} />
            <span>{t.student.downloadReport}</span>
          </button>

          <ProfileKaiBanner3D />
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C5C47]">
                {language === "fil"
                  ? "Personal na Impormasyon"
                  : "Personal Details"}
              </h3>
              {savedNotice && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F5EE] text-[#1E7A56] px-2.5 py-0.5 text-[11px] font-bold ks-fade-in">
                  <Check size={12} />
                  {language === "fil" ? "Na-save na!" : "Profile updated!"}
                </span>
              )}
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={openEditor}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#4C2C17]/20 bg-[#FDF9F6] hover:border-[#016180] hover:text-[#016180] px-3.5 py-1.5 text-xs font-bold text-[#4C2C17] transition-colors"
              >
                <Pencil size={13} />
                <span>
                  {language === "fil" ? "I-edit ang Profile" : "Edit Profile"}
                </span>
              </button>
            )}
          </div>

          {!isEditing ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-xs">
              <div className={studentProfileStyles.detailTile}>
                <p className="text-[11px] uppercase tracking-wider text-[#4C2C17]/55 font-bold">
                  {t.auth.firstName}
                </p>
                <p className="text-sm font-bold text-[#4C2C17] mt-1">
                  {studentUser.firstName}
                </p>
              </div>
              <div className={studentProfileStyles.detailTile}>
                <p className="text-[11px] uppercase tracking-wider text-[#4C2C17]/55 font-bold">
                  {t.auth.middleName}
                </p>
                <p className="text-sm font-bold text-[#4C2C17] mt-1">
                  {studentUser.middleName || "—"}
                </p>
              </div>
              <div className={studentProfileStyles.detailTile}>
                <p className="text-[11px] uppercase tracking-wider text-[#4C2C17]/55 font-bold">
                  {t.auth.lastName}
                </p>
                <p className="text-sm font-bold text-[#4C2C17] mt-1">
                  {studentUser.lastName} {studentUser.suffix}
                </p>
              </div>
              <div className={studentProfileStyles.detailTile}>
                <p className="text-[11px] uppercase tracking-wider text-[#4C2C17]/55 font-bold">
                  {t.auth.gender}
                </p>
                <p className="text-sm font-bold text-[#4C2C17] mt-1 capitalize">
                  {studentUser.gender}
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4 ks-fade-in">
              {formError && (
                <div className="rounded-xl bg-[#FCEAEA] border border-[#B83B3B]/30 px-3.5 py-2.5 text-xs font-semibold text-[#B83B3B]">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4C2C17]/65 mb-1.5">
                    {t.auth.firstName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full rounded-xl border border-[#4C2C17]/18 bg-[#FDF9F6] px-3.5 py-2 text-sm text-[#4C2C17] focus:bg-white focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/30 transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4C2C17]/65 mb-1.5">
                    {t.auth.middleName}
                  </label>
                  <input
                    type="text"
                    value={middleName}
                    onChange={(e) => setMiddleName(e.target.value)}
                    className="w-full rounded-xl border border-[#4C2C17]/18 bg-[#FDF9F6] px-3.5 py-2 text-sm text-[#4C2C17] focus:bg-white focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/30 transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4C2C17]/65 mb-1.5">
                    {t.auth.lastName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full rounded-xl border border-[#4C2C17]/18 bg-[#FDF9F6] px-3.5 py-2 text-sm text-[#4C2C17] focus:bg-white focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/30 transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4C2C17]/65 mb-1.5">
                    {t.auth.suffix}
                  </label>
                  <input
                    type="text"
                    value={suffix}
                    onChange={(e) => setSuffix(e.target.value)}
                    placeholder="Jr., III"
                    className="w-full rounded-xl border border-[#4C2C17]/18 bg-[#FDF9F6] px-3.5 py-2 text-sm text-[#4C2C17] focus:bg-white focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/30 transition"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4C2C17]/65 mb-1.5">
                    {t.auth.gender} *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { value: "male", label: t.common.male },
                        { value: "female", label: t.common.female },
                        { value: "non-binary", label: t.common.nonBinary },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setGender(opt.value)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                          gender === opt.value
                            ? "bg-[#016180] text-[#FBF4EE] border-[#016180]"
                            : "bg-[#FDF9F6] text-[#4C2C17] border-[#4C2C17]/18 hover:border-[#016180]/60"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#4C2C17]/20 bg-white px-4 py-2 text-xs font-bold text-[#4C2C17] hover:bg-[#F8EDE5] transition-colors"
                  >
                    <X size={14} />
                    <span>{t.common.cancel}</span>
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#016180] hover:bg-[#0E7A9C] px-5 py-2 text-xs font-bold text-[#FBF4EE] transition-colors"
                  >
                    <Check size={14} />
                    <span>
                      {language === "fil" ? "I-save" : "Save Changes"}
                    </span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Layout Preferences */}
      <section className="rounded-3xl bg-white border border-[#4C2C17]/12 p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[#4C2C17]">
            {t.student.layoutPrefs}
          </h3>
          <p className="text-xs text-[#4C2C17]/65 mt-0.5">
            {language === "fil"
              ? "Piliin ang nais mong hitsura ng nabigasyon at mga listahan."
              : "Customize how navigation and lesson lists are displayed across your workspace."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={studentProfileStyles.prefGroup}>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#016180]">
                {language === "fil" ? "Translation Toggle" : "Translation Toggle"}
              </p>
              <p className="text-[11px] text-[#4C2C17]/60 mt-0.5">
                {language === "fil"
                  ? "Pill-shaped button o bilog na icon"
                  : "Pill-shaped bar or compact circle icon"}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLangToggleStyle("pill")}
                className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold border transition-all duration-200 cursor-pointer ${
                  langToggleStyle === "pill"
                    ? "bg-[#016180] text-[#F8EDE5] border-[#016180]"
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/18 hover:border-[#016180]"
                }`}
              >
                <Languages size={15} />
                <span>Pill-shaped</span>
              </button>
              <button
                type="button"
                onClick={() => setLangToggleStyle("icon")}
                className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold border transition-all duration-200 cursor-pointer ${
                  langToggleStyle === "icon"
                    ? "bg-[#016180] text-[#F8EDE5] border-[#016180]"
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/18 hover:border-[#016180]"
                }`}
              >
                <Circle size={15} />
                <span>Icon</span>
              </button>
            </div>
          </div>

          <div className={studentProfileStyles.prefGroup}>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#016180]">
                {t.student.defaultLayout}
              </p>
              <p className="text-[11px] text-[#4C2C17]/60 mt-0.5">
                {language === "fil"
                  ? "Grid ng cards o malinis na rows"
                  : "Visual card grid or compact list rows"}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDefaultLayout("card")}
                className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold border transition-all duration-200 ${
                  defaultLayout === "card"
                    ? "bg-[#016180] text-[#F8EDE5] border-[#016180]"
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/18 hover:border-[#016180]"
                }`}
              >
                <LayoutGrid size={15} />
                <span>Card</span>
              </button>
              <button
                type="button"
                onClick={() => setDefaultLayout("rows")}
                className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold border transition-all duration-200 ${
                  defaultLayout === "rows"
                    ? "bg-[#016180] text-[#F8EDE5] border-[#016180]"
                    : "bg-white text-[#4C2C17] border-[#4C2C17]/18 hover:border-[#016180]"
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
