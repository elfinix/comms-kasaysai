import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, GraduationCap, UserPlus } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import type { Gender, UserRole } from "../../../services/types";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import KasaysaiLogo from "../../../components/brand/KasaysaiLogo";
import PasswordInput from "../../../components/common/PasswordInput";
import FloatingLangToggle from "../../../components/layout/FloatingLangToggle";
import { registerStyles } from "./Register.styles";

function Register() {
  const { registerAsStudent, registerAsInstructor } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [role, setRole] = useState<UserRole>("student");
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [suffix, setSuffix] = useState("");
  const [lrn, setLrn] = useState("");
  const [section] = useState("Section A");
  const [instructorId, setInstructorId] = useState("");
  const [department, setDepartment] = useState("Araling Panlipunan");
  const [subject, setSubject] = useState("Grade 8 World History");
  const [gender, setGender] = useState<Gender>("male");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError(
        language === "fil"
          ? "Ang password ay dapat may hindi bababa sa 6 na karakter."
          : "Password must be at least 6 characters long."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        language === "fil"
          ? "Hindi magkatugma ang password at kumpirmasyon."
          : "Passwords do not match."
      );
      return;
    }

    setSubmitting(true);
    try {
      if (role === "student") {
        const res = await registerAsStudent({
          firstName,
          middleName,
          lastName,
          suffix,
          lrn,
          section,
          gender,
          password,
        });
        if (!res.ok) {
          setError(res.error ?? "Registration failed.");
          return;
        }
        navigate("/student/dashboard");
      } else {
        const res = await registerAsInstructor({
          firstName,
          middleName,
          lastName,
          suffix,
          instructorId,
          department,
          subject,
          gender,
          password,
        });
        if (!res.ok) {
          setError(res.error ?? "Registration failed.");
          return;
        }
        navigate("/instructor/dashboard");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={registerStyles.shell}>
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-5">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#016180] hover:underline"
          >
            <ArrowLeft size={15} />
            <span>{t.nav.backToHome}</span>
          </Link>
          <KasaysaiLogo variant="light" size="sm" />
        </div>

        <div className={registerStyles.card}>
          <div className={registerStyles.header}>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              {t.auth.registerTitle}
            </h1>
            <p className="text-xs sm:text-sm text-[#F8EDE5]/80 mt-1">
              {t.auth.registerSubtitle}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-white/12 p-1">
              <button
                type="button"
                onClick={() => {
                  setRole("student");
                  setError("");
                }}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs sm:text-sm font-bold transition ${
                  role === "student"
                    ? "bg-[#F8EDE5] text-[#016180] shadow-xs"
                    : "text-[#F8EDE5]/85 hover:bg-white/10"
                }`}
              >
                <UserPlus size={16} />
                <span>{t.common.student}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole("instructor");
                  setError("");
                }}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs sm:text-sm font-bold transition ${
                  role === "instructor"
                    ? "bg-[#F8EDE5] text-[#016180] shadow-xs"
                    : "text-[#F8EDE5]/85 hover:bg-white/10"
                }`}
              >
                <GraduationCap size={16} />
                <span>{t.common.instructor}</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {error && <div className={registerStyles.errorBanner}>{error}</div>}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={registerStyles.label}>{t.auth.firstName} *</label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Juan"
                  className={registerStyles.input}
                />
              </div>
              <div>
                <label className={registerStyles.label}>{t.auth.middleName}</label>
                <input
                  type="text"
                  value={middleName}
                  onChange={(e) => setMiddleName(e.target.value)}
                  placeholder="Santos"
                  className={registerStyles.input}
                />
              </div>
              <div>
                <label className={registerStyles.label}>{t.auth.lastName} *</label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Dela Cruz"
                  className={registerStyles.input}
                />
              </div>
              <div>
                <label className={registerStyles.label}>{t.auth.suffix}</label>
                <input
                  type="text"
                  value={suffix}
                  onChange={(e) => setSuffix(e.target.value)}
                  placeholder="Jr., III"
                  className={registerStyles.input}
                />
              </div>
            </div>

            {role === "student" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={registerStyles.label}>{t.auth.lrn} *</label>
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    maxLength={12}
                    value={lrn}
                    onChange={(e) =>
                      setLrn(e.target.value.replace(/\D/g, "").slice(0, 12))
                    }
                    placeholder="109876543299"
                    className={`${registerStyles.input} font-mono`}
                  />
                </div>
                <div>
                  <label className={registerStyles.label}>{t.auth.section}</label>
                  <select
                    value={section}
                    disabled
                    className={`${registerStyles.input} bg-[#F8EDE5]/70`}
                  >
                    <option value="Section A">Section A</option>
                  </select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={registerStyles.label}>{t.auth.instructorId} *</label>
                  <input
                    type="text"
                    required
                    value={instructorId}
                    onChange={(e) => setInstructorId(e.target.value)}
                    placeholder="INST-2026-003"
                    className={`${registerStyles.input} font-mono`}
                  />
                </div>
                <div>
                  <label className={registerStyles.label}>{t.auth.department} *</label>
                  <input
                    type="text"
                    required
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className={registerStyles.input}
                  />
                </div>
                <div>
                  <label className={registerStyles.label}>{t.auth.subject} *</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={registerStyles.input}
                  />
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-[#F8EDE5]/70 border border-[#4C2C17]/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-[#4C2C17] mb-2">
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
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                        gender === opt.value
                          ? "bg-[#016180] text-[#F8EDE5] border-[#016180]"
                          : "bg-white text-[#4C2C17] border-[#4C2C17]/20 hover:border-[#016180]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5 self-start sm:self-center">
                <GenderAvatarIcon gender={gender} size="md" />
                <span className="text-xs font-semibold text-[#4C2C17]/70">
                  {language === "fil" ? "Avatar mo" : "Profile Icon"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PasswordInput
                id="reg-password"
                label={`${t.auth.password} *`}
                value={password}
                onChange={setPassword}
                autoComplete="new-password"
              />
              <PasswordInput
                id="reg-confirm-password"
                label={`${t.auth.confirmPassword} *`}
                value={confirmPassword}
                onChange={setConfirmPassword}
                autoComplete="new-password"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={registerStyles.submitBtn}
            >
              {submitting ? t.common.loading : t.auth.createAccount}
            </button>

            <p className="text-center text-xs text-[#4C2C17]/75">
              {t.auth.haveAccount}{" "}
              <Link
                to={role === "student" ? "/login/student" : "/login/instructor"}
                className="font-bold text-[#016180] hover:underline"
              >
                {t.auth.signIn}
              </Link>
            </p>
          </form>
        </div>
      </div>

      <FloatingLangToggle />
    </div>
  );
}

export default Register;
