// client/src/components/ProfileSidebar.jsx
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import useAuthStore from "../store/authStore";
import { useLang } from "../context/LanguageContext";

export function ProfileSidebar({ active }) {
  const { user, logout } = useAuthStore();
  const { lang } = useLang();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success(lang === "ja" ? "ログアウトしました" : "Đã đăng xuất");
    navigate("/login");
  };

  const links = [
    {
      key: "profile",
      to: "/my",
      icon: "fa-user",
      ja: "プロフィール",
      vi: "Hồ sơ",
    },
    {
      key: "bookings",
      to: "/my/bookings",
      icon: "fa-calendar-check",
      ja: "予約履歴",
      vi: "Lịch sử đặt bàn",
    },
    {
      key: "favorites",
      to: "/my/favorites",
      icon: "fa-heart",
      ja: "お気に入り",
      vi: "Yêu thích",
    },
    {
      key: "coupons",
      to: "/my/coupons",
      icon: "fa-ticket",
      ja: "クーポン",
      vi: "Mã giảm giá",
    },
    {
      key: "notifications",
      to: "/my/notifications",
      icon: "fa-bell",
      ja: "お知らせ",
      vi: "Thông báo",
    },
    {
      key: "settings",
      to: "/my/settings",
      icon: "fa-gear",
      ja: "設定",
      vi: "Cài đặt",
    },
  ];

  return (
    <aside>
      <div className="bg-bg-surface rounded-lg overflow-hidden shadow-sm">
        <div className="p-8 text-center border-b border-border-color">
          <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center text-4xl font-bold mx-auto mb-4 shadow-[0_4px_12px_rgba(218,41,28,0.3)]">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-xl font-semibold">{user?.name}</h2>
          <p className="text-text-secondary text-sm mt-1">
            {lang === "ja" ? "Hanoi 在住" : "Sống tại Hà Nội"}
          </p>
        </div>

        <nav className="py-4">
          {links.map(({ key, to, icon, ja, vi }) => (
            <Link
              key={key}
              to={to}
              className={`flex items-center px-6 py-4 font-medium text-[15px] border-l-[3px] transition-all
                ${
                  active === key
                    ? "text-primary border-primary bg-[rgba(218,41,28,0.03)]"
                    : "text-text-main border-transparent hover:bg-bg-main"
                }`}
            >
              <i
                className={`fa-solid ${icon} w-6 text-lg mr-3 ${active === key ? "text-primary" : "text-text-secondary"}`}
              ></i>
              {lang === "ja" ? ja : vi}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="flex items-center px-6 py-4 font-medium text-[15px] text-red-500 border-l-[3px] border-transparent hover:bg-bg-main w-full mt-2 border-t border-border-color"
          >
            <i className="fa-solid fa-arrow-right-from-bracket w-6 text-lg mr-3 text-red-500"></i>
            {lang === "ja" ? "ログアウト" : "Đăng xuất"}
          </button>
        </nav>
      </div>
    </aside>
  );
}
