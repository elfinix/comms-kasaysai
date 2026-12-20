import { useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Award,
  BarChart3,
  BookOpen,
  FileBarChart2,
  History,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  UserCircle2,
  Users,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { usePreferences } from "../../context/PreferencesContext";
import { formatFullName } from "../../services/pdfExportService";
import GenderAvatarIcon from "../brand/GenderAvatarIcon";
import KasaysaiLogo from "../brand/KasaysaiLogo";
import FloatingLangToggle from "./FloatingLangToggle";

interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
}

function AppShell() {
  const { currentUser, logout } = useAuth();
  const { t } = useLanguage();
  const { effectiveMobileView, isNarrowViewport } = usePreferences();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  if (!currentUser) return null;

  const studentNav: NavItem[] = [
    { to: "/student/dashboard", label: t.nav.dashboard, icon: <LayoutDashboard size={20} /> },
    { to: "/student/learning", label: t.nav.learning, icon: <BookOpen size={20} /> },
    { to: "/student/history", label: t.nav.history, icon: <History size={20} /> },
    { to: "/student/awards", label: t.nav.awards, icon: <Award size={20} /> },
    { to: "/student/profile", label: t.nav.profile, icon: <UserCircle2 size={20} /> },
  ];

  const instructorNav: NavItem[] = [
    { to: "/instructor/dashboard", label: t.nav.dashboard, icon: <LayoutDashboard size={20} /> },
    { to: "/instructor/students", label: t.nav.students, icon: <Users size={20} /> },
    { to: "/instructor/lessons", label: t.nav.lessons, icon: <BookOpen size={20} /> },
    { to: "/instructor/results", label: t.nav.results, icon: <BarChart3 size={20} /> },
    { to: "/instructor/reports", label: t.nav.reports, icon: <FileBarChart2 size={20} /> },
    { to: "/instructor/profile", label: t.nav.profile, icon: <UserCircle2 size={20} /> },
  ];

  const navItems = currentUser.role === "student" ? studentNav : instructorNav;
  const mobileBottomItems =
    currentUser.role === "student" ? studentNav : instructorNav.slice(0, 5);
  const profileRoute =
    currentUser.role === "student" ? "/student/profile" : "/instructor/profile";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Mobile View (actual narrow screen OR user preferred Mobile view)
  if (effectiveMobileView) {
    const simulatedMobile = !isNarrowViewport;
    return (
      <div className="min-h-screen bg-[#F8EDE5] flex flex-col items-center">
        <div
          className={`w-full min-h-screen flex flex-col bg-[#F8EDE5] ${
            simulatedMobile
              ? "max-w-[440px] border-x border-[#4C2C17]/15 shadow-2xl relative"
              : ""
          }`}
        >
          <header
            className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 text-[#F8EDE5] border-b border-[#F8EDE5]/12"
            style={{
              background: "linear-gradient(90deg, #2A160B 0%, #4C2C17 100%)",
            }}
          >
            <Link to="/" aria-label={t.nav.backToHome}>
              <KasaysaiLogo variant="dark" size="sm" />
            </Link>
            <div className="flex items-center gap-2.5">
              <Link
                to={profileRoute}
                className="flex items-center gap-2 rounded-full bg-white/10 pr-2.5 pl-1 py-1 hover:bg-white/20 transition"
              >
                <GenderAvatarIcon gender={currentUser.gender} size="sm" />
                <span className="text-xs font-semibold max-w-[96px] truncate">
                  {currentUser.firstName}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label={t.common.logout}
                className="p-2 rounded-lg bg-white/10 hover:bg-[#8C5C47] transition"
              >
                <LogOut size={16} />
              </button>
            </div>
          </header>

          <main className="flex-1 px-4 pt-5 pb-24">
            <Outlet />
          </main>

          <nav
            className={`${
              simulatedMobile ? "sticky" : "fixed"
            } bottom-0 left-0 right-0 z-30 bg-[#2A160B] text-[#F8EDE5] border-t border-[#F8EDE5]/15 px-1.5 py-2 shadow-lg`}
            aria-label="Mobile Navigation"
          >
            <div className="grid grid-cols-5 gap-1">
              {mobileBottomItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl text-[10px] font-semibold transition ${
                      isActive
                        ? "bg-[#016180] text-[#F8EDE5] shadow-xs"
                        : "text-[#F8EDE5]/78 hover:bg-white/10"
                    }`
                  }
                >
                  {item.icon}
                  <span className="truncate max-w-full">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </nav>
        </div>

        <FloatingLangToggle raised />
      </div>
    );
  }

  // Desktop View: Collapsible Sidebar
  return (
    <div className="min-h-screen bg-[#F8EDE5] flex">
      <aside
        className={`sticky top-0 h-screen text-[#F8EDE5] flex flex-col shrink-0 transition-all duration-300 border-r border-[#F8EDE5]/10 z-30 ${
          collapsed ? "w-[82px]" : "w-[264px]"
        }`}
        style={{
          background: "linear-gradient(180deg, #2A160B 0%, #3F2313 60%, #4C2C17 100%)",
        }}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-5 border-b border-white/15">
          <Link to="/" title={t.nav.backToHome} className="truncate">
            <KasaysaiLogo variant="dark" size="sm" compact={collapsed} />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? t.nav.expandSidebar : t.nav.collapseSidebar}
            aria-label={collapsed ? t.nav.expandSidebar : t.nav.collapseSidebar}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#F8EDE5] transition shrink-0"
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto" aria-label="Main Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  collapsed ? "justify-center px-2" : ""
                } ${
                  isActive
                    ? "bg-[#016180] text-[#F8EDE5] shadow-md shadow-black/20"
                    : "text-[#F8EDE5]/82 hover:bg-[#F8EDE5]/10 hover:text-white"
                }`
              }
            >
              <span className="shrink-0">{item.icon}</span>
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-white/15 space-y-2.5">
          <Link
            to={profileRoute}
            className={`flex items-center gap-2.5 rounded-xl bg-white/10 hover:bg-white/15 p-2 transition ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <GenderAvatarIcon gender={currentUser.gender} size="sm" />
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#F8EDE5] truncate">
                  {formatFullName(currentUser)}
                </p>
                <p className="text-[11px] text-[#F8EDE5]/70 font-mono truncate">
                  {currentUser.role === "student"
                    ? `LRN ${currentUser.lrn}`
                    : currentUser.instructorId}
                </p>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className={`w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold bg-[#8C5C47]/85 hover:bg-[#8C5C47] text-[#F8EDE5] transition ${
              collapsed ? "justify-center px-2" : ""
            }`}
          >
            <LogOut size={16} />
            {!collapsed && <span>{t.common.logout}</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 py-7 pb-20">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>

      <FloatingLangToggle />
    </div>
  );
}

export default AppShell;
