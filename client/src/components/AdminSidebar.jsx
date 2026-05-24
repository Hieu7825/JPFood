// client/src/components/AdminSidebar.jsx — FULL CORRECT VERSION
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import useAuthStore from "../store/authStore";
import { useLang } from "../context/LanguageContext";

const LANGS = [
  { code: "ja", flag: "🇯🇵", label: "日本語" },
  { code: "vi", flag: "🇻🇳", label: "Tiếng Việt" },
];

export function AdminSidebar({ active }) {
  const { logout } = useAuthStore();
  const { lang, changeLang } = useLang();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success(lang === "ja" ? "ログアウトしました" : "Đã đăng xuất");
    navigate("/login");
  };

  const handleLang = (code) => {
    changeLang(code);
    setOpen(false);
    toast.success(
      code === "ja" ? "日本語に切り替えました" : "Đã chuyển sang Tiếng Việt",
    );
  };

  const currentLang = LANGS.find((l) => l.code === lang) || LANGS[0];

  const groups = [
    {
      label: "Main",
      links: [
        {
          key: "dashboard",
          to: "/admin",
          icon: "fa-gauge",
          ja: "ダッシュボード",
          vi: "Tổng quan",
        },
        {
          key: "restaurants",
          to: "/admin/restaurants",
          icon: "fa-shop",
          ja: "店舗承認管理",
          vi: "Duyệt cửa hàng",
        },
        {
          key: "users",
          to: "/admin/users",
          icon: "fa-users",
          ja: "ユーザー管理",
          vi: "Người dùng",
        },
      ],
    },
    {
      label: "Moderation",
      links: [
        {
          key: "reviews",
          to: "/admin/reviews",
          icon: "fa-flag",
          ja: "レビュー通報",
          vi: "Báo cáo review",
        },
        {
          key: "support",
          to: "/admin/support",
          icon: "fa-life-ring",
          ja: "サポートチケット",
          vi: "Ticket hỗ trợ",
        },
      ],
    },
    {
      label: "System",
      links: [
        {
          key: "settings",
          to: "/admin/settings",
          icon: "fa-cogs",
          ja: "システム設定",
          vi: "Cài đặt hệ thống",
        },
      ],
    },
  ];

  return (
    <aside className="bg-[#2f2544] text-white py-6 flex flex-col min-h-screen">
      {/* Brand */}
      <div className="px-6 pb-6 border-b border-white/10 mb-4 flex items-center gap-2">
        <i className="fa-solid fa-server text-[#9b59b6] text-xl"></i>
        <span className="text-xl font-bold">JP Food Admin</span>
      </div>

      {/* Nav */}
      <div className="flex-1">
        {groups.map(({ label, links }) => (
          <div key={label}>
            <div className="px-6 pt-5 pb-2 text-[11px] text-[#adb5bd] uppercase tracking-widest font-bold">
              {label}
            </div>
            {links.map(({ key, to, icon, ja, vi }) => (
              <Link
                key={key}
                to={to}
                className={`flex items-center px-6 py-3.5 text-sm font-medium border-l-[3px] transition-all
                  ${
                    active === key
                      ? "bg-white/[0.08] text-white border-[#9b59b6]"
                      : "text-white/70 border-transparent hover:bg-white/5 hover:text-white"
                  }`}
              >
                <i className={`fa-solid ${icon} w-6 text-base mr-3`}></i>
                {lang === "ja" ? ja : vi}
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* Language Switcher */}
      <div className="px-4 pt-4 border-t border-white/10 mt-4">
        <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 transition-all text-sm"
          >
            <span className="text-base">{currentLang.flag}</span>
            <span className="text-white/80 flex-1 text-left">
              {currentLang.label}
            </span>
            <i
              className={`fa-solid fa-chevron-down text-xs text-white/50 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            ></i>
          </button>

          {open && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setOpen(false)}
              ></div>
              <div className="absolute bottom-12 left-0 right-0 bg-[#3d3354] rounded-lg overflow-hidden z-20 shadow-xl border border-white/10">
                {LANGS.map(({ code, flag, label }) => (
                  <button
                    key={code}
                    onClick={() => handleLang(code)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all hover:bg-white/10
                      ${lang === code ? "text-white" : "text-white/60"}`}
                  >
                    <span className="text-base">{flag}</span>
                    <span>{label}</span>
                    {lang === code && (
                      <i className="fa-solid fa-check ml-auto text-[#9b59b6] text-xs"></i>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 pb-2 mt-2">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-all text-sm font-medium"
        >
          <i className="fa-solid fa-arrow-right-from-bracket w-5"></i>
          {lang === "ja" ? "ログアウト" : "Đăng xuất"}
        </button>
      </div>
    </aside>
  );
}
