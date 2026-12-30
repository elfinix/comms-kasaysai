import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Check, GraduationCap, Loader2 } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import type { Gender } from "../../../services/types";
import PasswordInput from "../../../components/common/PasswordInput";
import AuthShell from "../components/AuthShell";
import { registerStyles } from "../register/Register.styles";

function InstructorRegister() {
  const { registerAsInstructor } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [suffix, setSuffix] = useState("");
  const [instructorId, setInstructorId] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [department, setDepartment] = useState("Araling Panlipunan");
  const [subject, setSubject] = useState("Grade 8 World History");
  const [gender, setGender] = useState<Gender>("female");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const expectedCode = (
      import.meta.env.VITE_INSTRUCTOR_ACCESS_CODE as string | undefined
    )?.trim();

    if (!expectedCode) {
      setError(
        language === "fil"
          ? "Hindi naka-configure ang Role Access Code sa server."
          : "Instructor registration is currently disabled (missing access code configuration)."
      );
      return;
    }

    if (accessCode.trim() !== expectedCode) {
      setError(
        language === "fil"
          ? "Mali ang Role Access Code. Mangyaring makipag-ugnayan sa administrator."
          : "Invalid Role Access Code. Only authorized instructors may register."
      );
      return;
    }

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
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell maxWidthClass="max-w-2xl">
      <div className={registerStyles.card}>
        <div
          className={registerStyles.headerInstructor}
          style={{
            background:
              "linear-gradient(135deg, #2A160B 0%, #3F2313 52%, #5B3521 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
            }}
          />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#E3B261]/20 text-[#E3B261] border border-[#E3B261]/30 px-3 py-1 rounded-full">
              <GraduationCap size={14} />
              {t.common.instructor}
            </span>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold leading-tight text-[#FBF4EE]">
              {language === "fil" ? (
                <>
                  Rehistrasyon ng Guro sa{" "}
                  <span>
                    KASAYS<span className="text-[#E3B261]">AI</span>
                  </span>
                </>
              ) : (
                <>
                  Instructor Portal{" "} | {" "}
                  <span>
                    KASAYS<span className="text-[#E3B261]">AI</span>
                  </span>
                </>
              )}
            </h1>
            <p className="text-xs sm:text-sm text-[#F8EDE5]/80 mt-1.5">
              {language === "fil"
                ? "Gumawa ng educator account upang pamahalaan ang progreso at report ng klase."
                : "Create an educator account to track student progress, quiz results, and reports."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-5">
          {error && <div className={registerStyles.errorBanner}>{error}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={registerStyles.label}>{t.auth.firstName} *</label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Elena"
                className={registerStyles.inputInstructor}
              />
            </div>
            <div>
              <label className={registerStyles.label}>{t.auth.middleName}</label>
              <input
                type="text"
                value={middleName}
                onChange={(e) => setMiddleName(e.target.value)}
                placeholder="Cruz"
                className={registerStyles.inputInstructor}
              />
            </div>
            <div>
              <label className={registerStyles.label}>{t.auth.lastName} *</label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Reyes"
                className={registerStyles.inputInstructor}
              />
            </div>
            <div>
              <label className={registerStyles.label}>{t.auth.suffix}</label>
              <input
                type="text"
                value={suffix}
                onChange={(e) => setSuffix(e.target.value)}
                placeholder="Jr., III"
                className={registerStyles.inputInstructor}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={registerStyles.label}>
                {t.auth.instructorId} *
              </label>
              <input
                type="text"
                required
                value={instructorId}
                onChange={(e) => setInstructorId(e.target.value)}
                placeholder="INST-2026-003"
                className={`${registerStyles.inputInstructor} font-mono`}
              />
            </div>
            <div>
              <PasswordInput
                id="inst-access-code"
                label={
                  language === "fil"
                    ? "Role Access Code *"
                    : "Role Access Code *"
                }
                value={accessCode}
                onChange={setAccessCode}
                placeholder="••••••••••••"
                autoComplete="off"
                accent="gold"
              />
            </div>
            <div>
              <label className={registerStyles.label}>
                {t.auth.department} *
              </label>
              <input
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className={registerStyles.inputInstructor}
              />
            </div>
            <div>
              <label className={registerStyles.label}>{t.auth.subject} *</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={registerStyles.inputInstructor}
              />
            </div>
          </div>

          <div>
            <label className={registerStyles.label}>{t.auth.gender} *</label>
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
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 ${
                    gender === opt.value
                      ? "bg-[#4C2C17] text-[#F8EDE5] border-[#4C2C17] shadow-xs"
                      : "bg-[#FDF9F6] text-[#4C2C17] border-[#4C2C17]/18 hover:border-[#8C5C47]/60 hover:bg-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PasswordInput
              id="inst-reg-password"
              label={`${t.auth.password} *`}
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              accent="gold"
            />
            <div>
              <PasswordInput
                id="inst-reg-confirm-password"
                label={`${t.auth.confirmPassword} *`}
                value={confirmPassword}
                onChange={setConfirmPassword}
                autoComplete="new-password"
                accent="gold"
              />
              {passwordsMatch && (
                <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#8C5C47] ks-fade-in">
                  <Check size={13} />
                  {language === "fil"
                    ? "Magkatugma ang password"
                    : "Passwords match"}
                </p>
              )}
            </div>
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className={`${registerStyles.submitInstructor} disabled:opacity-80 disabled:cursor-wait`}
            >
              <span>
                {submitting
                  ? language === "fil"
                    ? "Gumagawa ng account..."
                    : "Creating account..."
                  : t.auth.createAccount}
              </span>
              <span className="w-7 h-7 rounded-full bg-[#2A160B] text-[#FBF4EE] inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                {submitting ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <ArrowRight size={15} />
                )}
              </span>
            </button>
          </div>

          <p className="text-center text-xs text-[#4C2C17]/75 pt-1">
            {t.auth.haveAccount}{" "}
            <Link
              to="/login/instructor"
              className="font-bold text-[#8C5C47] hover:underline underline-offset-4"
            >
              {t.auth.signIn}
            </Link>
          </p>
        </form>
      </div>
    </AuthShell>
  );
}

export default InstructorRegister;
