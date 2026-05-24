import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import useAuthStore from "../store/authStore";
import { useLang } from "../context/LanguageContext";
import { toast } from "react-hot-toast";

const LANGS = [
  { code: "ja", flag: "🇯🇵", label: "日本語" },
  { code: "vi", flag: "🇻🇳", label: "Tiếng Việt" },
];

export default function Navbar({ initialQuery = "" }) {
  const { user, logout } = useAuthStore();
  const { lang, changeLang, t } = useLang();
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const handleLogout = () => {
    logout();
    toast.success(lang === "ja" ? "ログアウトしました" : "Đã đăng xuất");
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${query}`);
  };

  const handleLangChange = (code) => {
    changeLang(code);
    setLangOpen(false);
    toast.success(
      code === "ja" ? "日本語に切り替えました" : "Đã chuyển sang Tiếng Việt",
    );
  };

  const currentLang = LANGS.find((l) => l.code === lang) || LANGS[0];

  return (
    <nav className="bg-bg-surface shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-[70px] gap-4">
        {/* Left */}
        <div className="flex items-center gap-8 shrink-0">
          <Link
            to="/"
            className="text-2xl font-bold text-primary flex items-center gap-2"
          >
            <i className="fa-solid fa-bowl-rice"></i> JP Food
          </Link>
          <div className="flex items-center gap-8">
            {[
              { to: "/", label: t("home") },
              { to: "/search", label: t("search") },
              { to: "/search?sort=rating", label: t("ranking") },
              { to: "/search", label: t("column") },
            ].map(({ to, label }) => (
              <Link
                key={label}
                to={to}
                className="text-text-main font-medium text-[15px] hover:text-primary transition-colors whitespace-nowrap"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Center — Search */}
        <form
          onSubmit={handleSearch}
          className="flex items-center bg-bg-main rounded-full px-4 py-2 w-[300px] border border-transparent focus-within:border-primary focus-within:bg-bg-surface focus-within:shadow-[0_0_0_3px_rgba(218,41,28,0.1)] transition-all"
        >
          <i className="fa-solid fa-magnifying-glass text-text-secondary text-sm"></i>
          <input
            type="text"
            className="bg-transparent outline-none px-2 text-sm flex-1 font-sans"
            placeholder={t("searchPlaceholder")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        {/* Right */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-2 px-3 py-2 rounded-full border border-border-color hover:border-primary hover:bg-bg-main transition-all text-sm font-medium"
            >
              <span className="text-base">{currentLang.flag}</span>
              <span className="text-text-main hidden md:block">
                {currentLang.label}
              </span>
              <i
                className={`fa-solid fa-chevron-down text-xs text-text-secondary transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
              ></i>
            </button>

            {langOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setLangOpen(false)}
                ></div>
                <div className="absolute right-0 top-12 bg-bg-surface rounded-md shadow-lg border border-border-color overflow-hidden z-20 w-[160px]">
                  {LANGS.map(({ code, flag, label }) => (
                    <button
                      key={code}
                      onClick={() => handleLangChange(code)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-bg-main transition-all
                        ${lang === code ? "text-primary bg-[rgba(218,41,28,0.03)]" : "text-text-main"}`}
                    >
                      <span className="text-base">{flag}</span>
                      <span>{label}</span>
                      {lang === code && (
                        <i className="fa-solid fa-check ml-auto text-primary text-xs"></i>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="btn-secondary px-4 py-2 text-sm whitespace-nowrap"
                >
                  <i className="fa-solid fa-server mr-1"></i>Admin
                </Link>
              )}
              {user.role === "store_owner" && (
                <Link
                  to="/store/dashboard"
                  className="btn-secondary px-4 py-2 text-sm whitespace-nowrap"
                >
                  {t("storeManage")}
                </Link>
              )}
              <Link
                to="/my"
                className="text-sm text-text-secondary whitespace-nowrap hover:text-primary transition-colors"
              >
                {user.name}さん
              </Link>
              <button
                onClick={handleLogout}
                className="btn-secondary px-4 py-2 text-sm whitespace-nowrap"
              >
                {t("logout")}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn-secondary px-4 py-2 text-sm whitespace-nowrap"
              >
                {t("login")}
              </Link>
              <Link
                to="/register"
                className="btn-primary  px-4 py-2 text-sm whitespace-nowrap"
              >
                {t("register")}
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
