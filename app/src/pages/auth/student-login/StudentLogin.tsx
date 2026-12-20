import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import KasaysaiLogo from "../../../components/brand/KasaysaiLogo";
import PasswordInput from "../../../components/common/PasswordInput";
import FloatingLangToggle from "../../../components/layout/FloatingLangToggle";
import { DEMO_STUDENTS } from "./StudentLogin.constants";

function StudentLogin() {
  const { loginAsStudent } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [lrn, setLrn] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showDemo, setShowDemo] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await loginAsStudent(lrn, password);
    if (!res.ok) {
      setError(res.error ?? "Login failed.");
      return;
    }
    navigate("/student/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F8EDE5] ks-heritage-pattern py-8 px-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-md">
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

        <div className="ks-card rounded-3xl overflow-hidden">
          <div className="bg-[#016180] text-[#F8EDE5] px-6 py-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-full">
              <Sparkles size={13} />
              {t.common.student}
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold">
              {t.auth.studentLoginTitle}
            </h1>
            <p className="text-xs text-[#F8EDE5]/80 mt-1">
              {t.auth.studentLoginSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="rounded-xl bg-[#FCEAEA] border border-[#B83B3B]/30 px-3.5 py-2.5 text-xs font-semibold text-[#B83B3B]">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="student-lrn"
                className="block text-sm font-semibold text-[#4C2C17] mb-1.5"
              >
                {t.auth.lrn}
              </label>
              <input
                id="student-lrn"
                type="text"
                required
                inputMode="numeric"
                value={lrn}
                onChange={(e) =>
                  setLrn(e.target.value.replace(/\D/g, "").slice(0, 12))
                }
                placeholder="109876543210"
                className="w-full rounded-xl border border-[#4C2C17]/20 bg-white px-3.5 py-2.5 text-sm font-mono text-[#4C2C17] focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/35"
              />
            </div>

            <PasswordInput
              id="student-password"
              label={t.auth.password}
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-[#016180] hover:bg-[#4A8CB0] text-[#F8EDE5] font-bold py-3 text-sm shadow-lg shadow-[#016180]/20 transition"
            >
              {t.auth.signIn}
            </button>

            <div className="rounded-xl border border-[#4C2C17]/12 bg-[#F8EDE5]/60 p-3">
              <button
                type="button"
                onClick={() => setShowDemo((p) => !p)}
                className="w-full flex items-center justify-between text-xs font-bold text-[#8C5C47]"
              >
                <span>{t.auth.demoAccounts}</span>
                {showDemo ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {showDemo && (
                <div className="mt-2.5 space-y-1.5">
                  {DEMO_STUDENTS.map((demo) => (
                    <button
                      key={demo.lrn}
                      type="button"
                      onClick={() => {
                        setLrn(demo.lrn);
                        setPassword(demo.password);
                        setError("");
                      }}
                      className="w-full text-left rounded-lg bg-white px-3 py-2 border border-[#4C2C17]/10 hover:border-[#016180] transition"
                    >
                      <p className="text-xs font-bold text-[#4C2C17]">{demo.label}</p>
                      <p className="text-[11px] font-mono text-[#016180]">
                        LRN: {demo.lrn} · Pass: {demo.password}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-col items-center gap-2 text-xs text-[#4C2C17]/75">
              <p>
                {t.auth.noAccount}{" "}
                <Link
                  to="/register"
                  className="font-bold text-[#016180] hover:underline"
                >
                  {t.auth.createAccount}
                </Link>
              </p>
              <Link
                to="/login/instructor"
                className="font-semibold text-[#8C5C47] hover:underline"
              >
                {t.auth.switchToInstructor}
              </Link>
            </div>
          </form>
        </div>
      </div>

      <FloatingLangToggle />
    </div>
  );
}

export default StudentLogin;
