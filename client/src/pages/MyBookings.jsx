import { useState, useEffect } from "react";
import { useLang } from "../context/LanguageContext";
import { ProfileSidebar } from "../components/ProfileSidebar";
import Navbar from "../components/Navbar";
import api from "../api/axios";

export default function MyBookings() {
  const { lang } = useLang();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/bookings/my")
      .then((res) => setBookings(res.data.bookings || []))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, []);

  const statusMap = {
    pending: {
      ja: "承認待ち",
      vi: "Chờ duyệt",
      cls: "bg-yellow-100 text-yellow-700",
    },
    confirmed: {
      ja: "予約確定",
      vi: "Đã xác nhận",
      cls: "bg-green-100  text-green-700",
    },
    cancelled: {
      ja: "キャンセル",
      vi: "Đã hủy",
      cls: "bg-red-100    text-red-600",
    },
  };

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-[280px_1fr] gap-10">
          <ProfileSidebar active="bookings" />
          <main>
            <h2 className="text-2xl font-semibold mb-6">
              {lang === "ja" ? "🗓 予約履歴" : "🗓 Lịch sử đặt bàn"}
            </h2>

            {loading ? (
              <div className="text-center py-20">
                <i className="fa-solid fa-spinner fa-spin text-3xl text-primary"></i>
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-20 text-text-secondary bg-bg-surface rounded-lg">
                <i className="fa-regular fa-calendar-xmark text-5xl mb-4 block opacity-30"></i>
                <p className="text-lg">
                  {lang === "ja"
                    ? "予約履歴がありません"
                    : "Chưa có lịch sử đặt bàn"}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => {
                  const s = statusMap[b.status] || statusMap.pending;
                  return (
                    <div
                      key={b._id}
                      className="flex items-center p-5 border border-border-color rounded-md bg-bg-surface hover:border-primary/30 transition-all"
                    >
                      <div className="pr-6 border-r border-border-color text-center min-w-[100px]">
                        <div className="text-primary font-bold text-sm">
                          {new Date(b.date).toLocaleDateString(
                            lang === "ja" ? "ja-JP" : "vi-VN",
                            { month: "long" },
                          )}
                        </div>
                        <div className="text-3xl font-bold leading-tight">
                          {new Date(b.date).getDate()}
                        </div>
                        <div className="text-text-secondary text-xs mt-1">
                          {b.time}
                        </div>
                      </div>
                      <div className="pl-6 flex-1">
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-md ${s.cls}`}
                        >
                          {s[lang] || s.ja}
                        </span>
                        <h3 className="text-lg font-semibold mt-1">
                          {b.restaurant?.nameJP || b.restaurant?.name}
                        </h3>
                        <p className="text-text-secondary text-sm mt-1">
                          <i className="fa-solid fa-user-group mr-2"></i>
                          {b.partySize}
                          {lang === "ja" ? "名様" : " người"} ・{" "}
                          {b.courseType === "omakase"
                            ? lang === "ja"
                              ? "お任せコース"
                              : "Set menu omakase"
                            : lang === "ja"
                              ? "席のみ"
                              : "Chỉ đặt chỗ"}
                        </p>
                      </div>
                      <button className="btn-secondary px-4 py-2 text-sm ml-4">
                        {lang === "ja" ? "詳細を見る" : "Chi tiết"}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
