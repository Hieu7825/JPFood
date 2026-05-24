// client/src/pages/store/StoreDashboard.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import useAuthStore from "../../store/authStore";
import { useLang } from "../../context/LanguageContext";

const LANGS = [
  { code: "ja", flag: "🇯🇵", label: "日本語" },
  { code: "vi", flag: "🇻🇳", label: "Tiếng Việt" },
];

export function StoreSidebar({ active }) {
  const { lang, changeLang } = useLang();
  const [open, setOpen] = useState(false);
  const currentLang = LANGS.find((l) => l.code === lang) || LANGS[0];

  const handleLang = (code) => {
    changeLang(code);
    setOpen(false);
    toast.success(
      code === "ja" ? "日本語に切り替えました" : "Đã chuyển sang Tiếng Việt",
    );
  };

  const links = [
    {
      key: "dashboard",
      to: "/store/dashboard",
      icon: "fa-chart-pie",
      ja: "ダッシュボード",
      vi: "Tổng quan",
    },
    {
      key: "menu",
      to: "/store/menu",
      icon: "fa-pen-to-square",
      ja: "店舗・メニュー編集",
      vi: "Sửa Info/Menu",
    },
    {
      key: "reservations",
      to: "/store/reservations",
      icon: "fa-calendar-check",
      ja: "予約管理",
      vi: "Quản lý đặt bàn",
    },
    {
      key: "analytics",
      to: "/store/analytics",
      icon: "fa-chart-line",
      ja: "分析レポート",
      vi: "Báo cáo",
    },
    {
      key: "support",
      to: "/store/support",
      icon: "fa-headset",
      ja: "サポート",
      vi: "Hỗ trợ",
    },
  ];

  return (
    <aside className="bg-[#1C2331] text-white py-8 flex flex-col min-h-full">
      <div className="px-6 pb-6 border-b border-white/10 mb-4">
        <div className="text-xs text-white/40 uppercase tracking-widest font-bold">
          管理メニュー
        </div>
      </div>

      <nav className="flex-1">
        {links.map(({ key, to, icon, ja, vi }) => (
          <Link
            key={key}
            to={to}
            className={`flex items-center px-6 py-4 text-[15px] font-medium border-l-4 transition-all
              ${
                active === key
                  ? "bg-white/5 text-white border-primary"
                  : "text-white/70 border-transparent hover:bg-white/5 hover:text-white"
              }`}
          >
            <i className={`fa-solid ${icon} w-6 text-lg mr-3`}></i>
            {lang === "ja" ? ja : vi}
          </Link>
        ))}
      </nav>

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
              <div className="absolute bottom-12 left-0 right-0 bg-[#2c3547] rounded-lg overflow-hidden z-20 shadow-xl border border-white/10">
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
                      <i className="fa-solid fa-check ml-auto text-primary text-xs"></i>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}

function StatusBadge({ status, lang }) {
  const map = {
    pending: {
      cls: "bg-yellow-100 text-yellow-700 border-yellow-200",
      ja: "承認待ち",
      vi: "Chờ duyệt",
    },
    confirmed: {
      cls: "bg-green-100  text-green-700  border-green-200",
      ja: "予約確定",
      vi: "Đã xác nhận",
    },
    cancelled: {
      cls: "bg-red-100    text-red-600    border-red-200",
      ja: "キャンセル",
      vi: "Đã hủy",
    },
  };
  const s = map[status] || map.pending;
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold border ${s.cls}`}
    >
      {lang === "ja" ? s.ja : s.vi}
    </span>
  );
}

export default function StoreDashboard() {
  const { user, logout } = useAuthStore();
  const { lang } = useLang();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/bookings/store")
      .then((res) => setBookings(res.data.bookings || []))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    logout();
    toast.success(lang === "ja" ? "ログアウトしました" : "Đã đăng xuất");
    navigate("/login");
  };

  const handleStatus = async (id, status) => {
    await api.put(`/bookings/${id}/status`, { status });
    setBookings((prev) =>
      prev.map((b) => (b._id === id ? { ...b, status } : b)),
    );
    toast.success(
      status === "confirmed"
        ? lang === "ja"
          ? "承認しました"
          : "Đã duyệt"
        : lang === "ja"
          ? "拒否しました"
          : "Đã từ chối",
    );
  };

  const pending = bookings.filter((b) => b.status === "pending");
  const confirmed = bookings.filter((b) => b.status === "confirmed");

  const stats = [
    {
      ja: "今日の予約",
      vi: "Đặt bàn hôm nay",
      value: bookings.length,
      unit: lang === "ja" ? "件" : "",
      icon: "fa-calendar-check",
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      ja: "承認待ち",
      vi: "Chờ duyệt",
      value: pending.length,
      unit: lang === "ja" ? "件" : "",
      icon: "fa-clock",
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      ja: "確定済み",
      vi: "Đã xác nhận",
      value: confirmed.length,
      unit: lang === "ja" ? "件" : "",
      icon: "fa-check-circle",
      color: "text-green-500",
      bg: "bg-green-50",
    },
    {
      ja: "ページビュー",
      vi: "Lượt xem",
      value: 450,
      unit: "",
      icon: "fa-eye",
      color: "text-primary",
      bg: "bg-red-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Top Nav */}
      <nav className="bg-bg-surface border-b border-border-color h-[70px] flex items-center px-10">
        <div className="flex items-center gap-2 flex-1">
          <i className="fa-solid fa-shop text-primary text-xl"></i>
          <span className="font-bold text-lg">
            {lang === "ja" ? "店舗管理システム" : "Hệ thống quản lý"} — Phở Bát
            Đàn
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-secondary">
            {lang === "ja" ? "オーナー" : "Chủ quán"}: {user?.name}
          </span>
          <button className="w-9 h-9 rounded-full border border-border-color flex items-center justify-center hover:bg-bg-main transition-all">
            <i className="fa-regular fa-bell"></i>
          </button>
          <button
            onClick={handleLogout}
            className="btn-secondary px-4 py-2 text-sm"
          >
            <i className="fa-solid fa-arrow-right-from-bracket mr-2"></i>
            {lang === "ja" ? "ログアウト" : "Đăng xuất"}
          </button>
        </div>
      </nav>

      <div className="grid grid-cols-[260px_1fr] min-h-[calc(100vh-70px)]">
        <StoreSidebar active="dashboard" />

        <main className="p-10">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-main">
                {lang === "ja" ? "ダッシュボード" : "Dashboard"}
              </h1>
              <p className="text-text-secondary mt-1">
                {lang === "ja"
                  ? "今日の店舗の状況を確認しましょう。"
                  : "Kiểm tra tình trạng cửa hàng hôm nay."}
              </p>
            </div>
            <button className="btn-primary px-5 py-2.5 text-sm">
              <i className="fa-solid fa-download mr-2"></i>
              {lang === "ja" ? "レポート出力" : "Xuất báo cáo"}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-6 mb-10">
            {stats.map((s, i) => (
              <div
                key={i}
                className="bg-bg-surface rounded-md p-6 shadow-sm border border-border-color flex items-center justify-between"
              >
                <div>
                  <div className="text-sm text-text-secondary font-medium mb-2">
                    {lang === "ja" ? s.ja : s.vi}
                  </div>
                  <div className="text-3xl font-bold text-text-main">
                    {s.value}
                    <span className="text-base font-medium text-text-secondary ml-1">
                      {s.unit}
                    </span>
                  </div>
                </div>
                <div
                  className={`w-14 h-14 rounded-full ${s.bg} flex items-center justify-center`}
                >
                  <i className={`fa-solid ${s.icon} text-2xl ${s.color}`}></i>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Bookings */}
          <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">
                {lang === "ja"
                  ? "最新の予約リクエスト"
                  : "Yêu cầu đặt bàn mới nhất"}
              </h2>
              <Link
                to="/store/reservations"
                className="text-primary text-sm hover:underline"
              >
                {lang === "ja" ? "すべて見る" : "Xem tất cả"}
              </Link>
            </div>

            {loading ? (
              <div className="text-center py-10">
                <i className="fa-solid fa-spinner fa-spin text-2xl text-primary"></i>
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-10 text-text-secondary">
                <i className="fa-regular fa-calendar-xmark text-4xl mb-3 block opacity-30"></i>
                <p>
                  {lang === "ja"
                    ? "予約リクエストはまだありません"
                    : "Chưa có yêu cầu đặt bàn nào"}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.slice(0, 5).map((b) => (
                  <div
                    key={b._id}
                    className="flex items-center justify-between p-4 rounded-md border border-border-color hover:border-primary/30 transition-all"
                  >
                    <div className="flex-1">
                      <div className="font-semibold text-base flex items-center gap-2">
                        {b.user?.name}
                        {b.status === "pending" && (
                          <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-0.5 rounded">
                            {lang === "ja" ? "新規" : "Mới"}
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-text-secondary mt-1">
                        <i className="fa-regular fa-calendar mr-1"></i>
                        {new Date(b.date).toLocaleDateString(
                          lang === "ja" ? "ja-JP" : "vi-VN",
                        )}{" "}
                        {b.time} — {b.partySize}
                        {lang === "ja" ? "名" : " người"}
                      </div>
                    </div>

                    <StatusBadge status={b.status} lang={lang} />

                    {b.status === "pending" && (
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => handleStatus(b._id, "confirmed")}
                          className="btn-primary px-4 py-1.5 text-sm"
                        >
                          {lang === "ja" ? "承認" : "Duyệt"}
                        </button>
                        <button
                          onClick={() => handleStatus(b._id, "cancelled")}
                          className="btn-secondary px-4 py-1.5 text-sm text-red-500 border-red-200"
                        >
                          {lang === "ja" ? "拒否" : "Từ chối"}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
