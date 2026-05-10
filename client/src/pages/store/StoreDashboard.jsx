import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import useAuthStore from "../../store/authStore";

export default function StoreDashboard() {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/bookings/store")
      .then((res) => setBookings(res.data.bookings || []))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, []);

  const pending = bookings.filter((b) => b.status === "pending");
  const confirmed = bookings.filter((b) => b.status === "confirmed");

  const handleStatus = async (id, status) => {
    await api.put(`/bookings/${id}/status`, { status });
    setBookings((prev) =>
      prev.map((b) => (b._id === id ? { ...b, status } : b)),
    );
  };

  const stats = [
    {
      title: "今日の予約",
      value: bookings.length,
      unit: "件",
      icon: "fa-calendar-check",
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      title: "承認待ち",
      value: pending.length,
      unit: "件",
      icon: "fa-clock",
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      title: "確定済み",
      value: confirmed.length,
      unit: "件",
      icon: "fa-check-circle",
      color: "text-green-500",
      bg: "bg-green-50",
    },
    {
      title: "ページビュー",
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
            店舗管理システム — Phở Bát Đàn
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-secondary">
            オーナー: {user?.name}
          </span>
          <button className="w-9 h-9 rounded-full border border-border-color flex items-center justify-center hover:bg-bg-main">
            <i className="fa-regular fa-bell"></i>
          </button>
        </div>
      </nav>

      <div className="grid grid-cols-[260px_1fr] min-h-[calc(100vh-70px)]">
        {/* Sidebar */}
        <StoreSidebar active="dashboard" />

        {/* Content */}
        <main className="p-10">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-main">
                ダッシュボード
              </h1>
              <p className="text-text-secondary mt-1">
                今日の店舗の状況を確認しましょう。
              </p>
            </div>
            <button className="btn-primary px-5 py-2.5 text-sm">
              <i className="fa-solid fa-download mr-2"></i>レポート出力
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-6 mb-10">
            {stats.map(({ title, value, unit, icon, color, bg }) => (
              <div
                key={title}
                className="bg-bg-surface rounded-md p-6 shadow-sm border border-border-color flex items-center justify-between"
              >
                <div>
                  <div className="text-sm text-text-secondary font-medium mb-2">
                    {title}
                  </div>
                  <div className="text-3xl font-bold text-text-main">
                    {value}
                    <span className="text-base font-medium text-text-secondary ml-1">
                      {unit}
                    </span>
                  </div>
                </div>
                <div
                  className={`w-14 h-14 rounded-full ${bg} flex items-center justify-center`}
                >
                  <i className={`fa-solid ${icon} text-2xl ${color}`}></i>
                </div>
              </div>
            ))}
          </div>

          {/* Pending Bookings */}
          <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">最新の予約リクエスト</h2>
              <Link to="/store/reservations" className="text-primary text-sm">
                すべて見る
              </Link>
            </div>

            {loading ? (
              <div className="text-center py-10 text-text-secondary">
                <i className="fa-solid fa-spinner fa-spin text-2xl text-primary"></i>
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-10 text-text-secondary">
                <i className="fa-regular fa-calendar-xmark text-4xl mb-3 block opacity-30"></i>
                <p>予約リクエストはまだありません</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.slice(0, 5).map((b) => (
                  <div
                    key={b._id}
                    className="flex items-center justify-between p-4 rounded-md border border-border-color hover:border-primary/30 transition-all"
                  >
                    <div className="flex-1">
                      <div className="font-semibold text-base">
                        {b.user?.name}
                        {b.status === "pending" && (
                          <span className="ml-2 bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-0.5 rounded">
                            新規
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-text-secondary mt-1">
                        <i className="fa-regular fa-calendar mr-1"></i>
                        {new Date(b.date).toLocaleDateString("ja-JP")} {b.time}{" "}
                        — {b.partySize}名
                      </div>
                    </div>

                    <StatusBadge status={b.status} />

                    {b.status === "pending" && (
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => handleStatus(b._id, "confirmed")}
                          className="btn-primary px-4 py-1.5 text-sm"
                        >
                          承認
                        </button>
                        <button
                          onClick={() => handleStatus(b._id, "cancelled")}
                          className="btn-secondary px-4 py-1.5 text-sm text-red-500 border-red-200"
                        >
                          拒否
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

function StatusBadge({ status }) {
  const map = {
    pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
    confirmed: "bg-green-100  text-green-700  border-green-200",
    cancelled: "bg-red-100    text-red-600    border-red-200",
  };
  const label = {
    pending: "承認待ち",
    confirmed: "予約確定",
    cancelled: "キャンセル",
  };
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold border ${map[status]}`}
    >
      {label[status]}
    </span>
  );
}

export function StoreSidebar({ active }) {
  const links = [
    {
      key: "dashboard",
      to: "/store/dashboard",
      icon: "fa-chart-pie",
      label: "ダッシュボード",
    },
    {
      key: "menu",
      to: "/store/menu",
      icon: "fa-pen-to-square",
      label: "店舗・メニュー編集",
    },
    {
      key: "reservations",
      to: "/store/reservations",
      icon: "fa-calendar-check",
      label: "予約管理",
    },
    {
      key: "analytics",
      to: "/store/analytics",
      icon: "fa-chart-line",
      label: "分析レポート",
    },
    {
      key: "support",
      to: "/store/support",
      icon: "fa-headset",
      label: "サポート",
    },
  ];

  return (
    <aside className="bg-[#1C2331] text-white py-8">
      <div className="px-6 pb-6 border-b border-white/10 mb-4">
        <div className="text-xs text-white/40 uppercase tracking-widest font-bold">
          管理メニュー
        </div>
      </div>
      <nav>
        {links.map(({ key, to, icon, label }) => (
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
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
