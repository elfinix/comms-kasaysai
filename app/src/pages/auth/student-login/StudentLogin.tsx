import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, ChevronDown, GraduationCap } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import PasswordInput from "../../../components/common/PasswordInput";
import AuthShell from "../components/AuthShell";
import { registerStyles } from "../register/Register.styles";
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
    <AuthShell maxWidthClass="max-w-md">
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
            className="pointer-events-none absolute -top-14 -right-12 w-48 h-48 rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
            }}
          />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/15 text-[#FBF4EE] px-3 py-1 rounded-full">
              <BookOpen size={13} />
              {t.common.student}
            </span>
            <h1 className="mt-3 font-display text-2xl sm:text-[1.7rem] font-bold text-[#FBF4EE]">
              {t.auth.studentLoginTitle}
            </h1>
            <p className="text-xs sm:text-sm text-[#F8EDE5]/85 mt-1">
              {t.auth.studentLoginSubtitle}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className={registerStyles.errorBanner}>{error}</div>}

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="student-lrn"
                className="text-xs sm:text-sm font-semibold text-[#4C2C17]"
              >
                {t.auth.lrn}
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
              id="student-lrn"
              type="text"
              required
              inputMode="numeric"
              value={lrn}
              onChange={(e) =>
                setLrn(e.target.value.replace(/\D/g, "").slice(0, 12))
              }
              placeholder="109876543210"
              className={`${registerStyles.input} font-mono`}
            />
          </div>

          <PasswordInput
            id="student-password"
            label={t.auth.password}
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
          />

          <div className="pt-1">
            <button type="submit" className={registerStyles.submitStudent}>
              <span>{t.auth.signIn}</span>
              <span className="w-7 h-7 rounded-full bg-white/18 inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight size={15} />
              </span>
            </button>
          </div>

          <div className="rounded-2xl border border-[#4C2C17]/12 bg-[#F8EDE5]/55 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowDemo((p) => !p)}
              className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-[#8C5C47] hover:bg-[#F8EDE5] transition-colors"
            >
              <span>{t.auth.demoAccounts}</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${
                  showDemo ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                showDemo
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-1 space-y-1.5">
                  {DEMO_STUDENTS.map((demo) => (
                    <button
                      key={demo.lrn}
                      type="button"
                      onClick={() => {
                        setLrn(demo.lrn);
                        setPassword(demo.password);
                        setError("");
                      }}
                      className="w-full text-left rounded-xl bg-white px-3 py-2 border border-[#4C2C17]/10 hover:border-[#016180] hover:shadow-xs transition-all duration-200"
                    >
                      <p className="text-xs font-bold text-[#4C2C17]">
                        {demo.label}
                      </p>
                      <p className="text-[11px] font-mono text-[#016180]">
                        LRN: {demo.lrn} · Pass: {demo.password}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#4C2C17]/10 flex flex-col items-center gap-2.5 text-xs text-[#4C2C17]/75">
            <p>
              {t.auth.noAccount}{" "}
              <Link
                to="/register"
                className="font-bold text-[#016180] hover:underline underline-offset-4"
              >
                {t.auth.createAccount}
              </Link>
            </p>
            <Link
              to="/login/instructor"
              className="inline-flex items-center gap-1.5 font-semibold text-[#8C5C47] hover:text-[#4C2C17] transition-colors"
            >
              <GraduationCap size={14} />
              <span>{t.auth.switchToInstructor}</span>
            </Link>
          </div>
        </form>
      </div>
    </AuthShell>
  );
}

export default StudentLogin;
