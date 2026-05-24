import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import { StoreSidebar } from "./StoreDashboard";
import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";

export default function StoreReservations() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    api
      .get("/bookings/store")
      .then((res) => setBookings(res.data.bookings || []))
      .finally(() => setLoading(false));
  }, []);

  const handleStatus = async (id, status) => {
    await api.put(`/bookings/${id}/status`, { status });
    setBookings((prev) =>
      prev.map((b) => (b._id === id ? { ...b, status } : b)),
    );
    toast.success(status === "confirmed" ? "承認しました" : "拒否しました");
  };

  const prevDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - 1);
    setSelectedDate(d);
  };

  const nextDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + 1);
    setSelectedDate(d);
  };

  const dateStr = selectedDate.toISOString().split("T")[0];
  const filtered = bookings.filter((b) => b.date?.startsWith(dateStr));

  const STATUS_MAP = {
    pending: {
      label: "承認待ち (Chờ duyệt)",
      cls: "bg-yellow-100 text-yellow-700 border-yellow-200",
    },
    confirmed: {
      label: "予約確定 (Đã duyệt)",
      cls: "bg-green-100  text-green-700  border-green-200",
    },
    cancelled: {
      label: "キャンセル (Đã hủy)",
      cls: "bg-red-100    text-red-600    border-red-200",
    },
  };

  const DAY_LABELS = ["日", "月", "火", "水", "木", "金", "土"];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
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
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="btn-secondary px-4 py-2 text-sm"
          >
            <i className="fa-solid fa-arrow-right-from-bracket mr-2"></i>
            ログアウト
          </button>
        </div>
      </nav>

      <div className="grid grid-cols-[260px_1fr] min-h-[calc(100vh-70px)]">
        <StoreSidebar active="reservations" />

        <main className="p-10">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-text-main">予約管理</h1>
            <div className="flex gap-3">
              <button className="btn-secondary px-4 py-2 text-sm">
                <i className="fa-solid fa-filter mr-2"></i>絞り込み
              </button>
              <button className="btn-primary px-4 py-2 text-sm">
                <i className="fa-solid fa-plus mr-2"></i>新規予約追加
              </button>
            </div>
          </div>

          <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
            {/* Date Selector */}
            <div className="flex items-center justify-between bg-bg-main rounded-md px-6 py-3 mb-6 border border-border-color">
              <button
                onClick={prevDay}
                className="text-text-secondary hover:text-primary text-lg transition-colors"
              >
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <h3 className="font-semibold text-lg">
                <i className="fa-regular fa-calendar mr-2 text-primary"></i>
                {selectedDate.getFullYear()}年 {selectedDate.getMonth() + 1}月{" "}
                {selectedDate.getDate()}日 ({DAY_LABELS[selectedDate.getDay()]})
              </h3>
              <button
                onClick={nextDay}
                className="text-text-secondary hover:text-primary text-lg transition-colors"
              >
                <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>

            {loading ? (
              <div className="text-center py-16">
                <i className="fa-solid fa-spinner fa-spin text-3xl text-primary"></i>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-border-color">
                    {[
                      "時間",
                      "お客様名",
                      "人数",
                      "連絡先",
                      "ステータス",
                      "アクション",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left py-4 px-4 text-text-secondary font-semibold text-sm"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="text-center py-16 text-text-secondary"
                      >
                        <i className="fa-regular fa-calendar-xmark text-4xl mb-3 block opacity-30"></i>
                        この日の予約はありません
                      </td>
                    </tr>
                  ) : (
                    filtered.map((b) => {
                      const s = STATUS_MAP[b.status] || STATUS_MAP.pending;
                      return (
                        <tr
                          key={b._id}
                          className="border-b border-border-color hover:bg-[rgba(218,41,28,0.02)]"
                        >
                          <td className="py-5 px-4 font-bold text-lg">
                            {b.time}
                          </td>
                          <td className="py-5 px-4">
                            <div className="font-semibold">{b.user?.name}</div>
                            {b.status === "pending" && (
                              <span className="bg-accent-gold text-white text-xs font-semibold px-2 py-0.5 rounded mt-1 inline-block">
                                新規顧客
                              </span>
                            )}
                          </td>
                          <td className="py-5 px-4">{b.partySize}名</td>
                          <td className="py-5 px-4 text-text-secondary text-sm">
                            <div>{b.user?.email}</div>
                            <div className="text-xs mt-1">
                              {b.courseType === "omakase"
                                ? "お任せコース"
                                : "席のみ"}
                            </div>
                          </td>
                          <td className="py-5 px-4">
                            <span
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${s.cls}`}
                            >
                              {s.label}
                            </span>
                          </td>
                          <td className="py-5 px-4">
                            {b.status === "pending" ? (
                              <div className="flex gap-2">
                                <button
                                  onClick={() =>
                                    handleStatus(b._id, "confirmed")
                                  }
                                  className="btn-primary px-3 py-1.5 text-sm"
                                >
                                  承認
                                </button>
                                <button
                                  onClick={() =>
                                    handleStatus(b._id, "cancelled")
                                  }
                                  className="btn-secondary px-3 py-1.5 text-sm text-red-500 border-red-200"
                                >
                                  拒否
                                </button>
                              </div>
                            ) : (
                              <button className="btn-secondary px-3 py-1.5 text-sm">
                                詳細
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
