import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Check, Loader2 } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import type { Gender } from "../../../services/types";
import PasswordInput from "../../../components/common/PasswordInput";
import AuthShell from "../components/AuthShell";
import { registerStyles } from "./Register.styles";

function Register() {
  const { registerAsStudent } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [suffix, setSuffix] = useState("");
  const [lrn, setLrn] = useState("");
  const [section] = useState("Section A");
  const [gender, setGender] = useState<Gender>("male");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (lrn.length !== 12) {
      setError(
        language === "fil"
          ? "Ang Student LRN ay dapat binubuo ng eksaktong 12 digit."
          : "Student LRN must be exactly 12 digits."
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
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell maxWidthClass="max-w-2xl">
      <div className={registerStyles.card}>
        <div
          className={registerStyles.headerStudent}
          style={{
            background:
              "linear-gradient(135deg, #4C2C17 0%, #6D4230 55%, #8C5C47 100%)",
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
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/15 text-[#FBF4EE] px-3 py-1 rounded-full">
              <BookOpen size={13} />
              {t.common.student}
            </span>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold leading-tight text-[#FBF4EE]">
              {language === "fil" ? (
                <>
                  Gumawa ng Account sa{" "}
                  <span>
                    KASAYS<span className="text-[#E3B261]">AI</span>
                  </span>
                </>
              ) : (
                <>
                  Create Your{" "}
                  <span>
                    KASAYS<span className="text-[#E3B261]">AI</span>
                  </span>{" "}
                  Account
                </>
              )}
            </h1>
            <p className="text-xs sm:text-sm text-[#F8EDE5]/85 mt-1.5">
              {language === "fil"
                ? "Magpatala bilang mag-aaral sa Baitang 8 Araling Panlipunan."
                : "Register as a learner to start your journey."}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs sm:text-sm font-semibold text-[#4C2C17]">
                  {t.auth.lrn} *
                </label>
                <span
                  className={`text-[11px] font-mono font-semibold ${
                    lrn.length === 12 ? "text-[#016180]" : "text-[#4C2C17]/45"
                  }`}
                >
                  {lrn.length}/12
                </span>
              </div>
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
                className={`${registerStyles.input} bg-[#F8EDE5]/70 cursor-not-allowed text-[#4C2C17]/70`}
              >
                <option value="Section A">Section A</option>
              </select>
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
                      ? "bg-[#016180] text-[#F8EDE5] border-[#016180] shadow-xs"
                      : "bg-[#FDF9F6] text-[#4C2C17] border-[#4C2C17]/18 hover:border-[#016180]/60 hover:bg-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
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
            <div>
              <PasswordInput
                id="reg-confirm-password"
                label={`${t.auth.confirmPassword} *`}
                value={confirmPassword}
                onChange={setConfirmPassword}
                autoComplete="new-password"
              />
              {passwordsMatch && (
                <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#016180] ks-fade-in">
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
              className={`${registerStyles.submitStudent} disabled:opacity-80 disabled:cursor-wait`}
            >
              <span>
                {submitting
                  ? language === "fil"
                    ? "Gumagawa ng account..."
                    : "Creating account..."
                  : t.auth.createAccount}
              </span>
              <span className="w-7 h-7 rounded-full bg-white/18 inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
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
              to="/login/student"
              className="font-bold text-[#016180] hover:underline underline-offset-4"
            >
              {t.auth.signIn}
            </Link>
          </p>
        </form>
      </div>
    </AuthShell>
  );
}

export default Register;
