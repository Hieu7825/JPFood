// client/src/pages/MyPage.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import useAuthStore from "../store/authStore";
import Navbar from "../components/Navbar";
import { ProfileSidebar } from "../components/ProfileSidebar";
import { useLang } from "../context/LanguageContext";

export default function MyPage() {
  const { user } = useAuthStore();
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

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-[280px_1fr] gap-10">
          <ProfileSidebar active="profile" />

          <main className="space-y-8">
            {/* Stats */}
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
              <div className="flex items-center gap-6 mb-6 pb-6 border-b border-border-color">
                <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-bold shadow-[0_4px_12px_rgba(218,41,28,0.3)]">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{user?.name}</h2>
                  <p className="text-text-secondary text-sm mt-1">
                    {lang === "ja" ? "Hanoi 在住" : "Sống tại Hà Nội"}
                  </p>
                </div>
                <div className="flex gap-8 ml-auto">
                  {[
                    {
                      num: bookings.length,
                      label: lang === "ja" ? "予約" : "Đặt bàn",
                    },
                    { num: 0, label: lang === "ja" ? "レビュー" : "Đánh giá" },
                    { num: 0, label: lang === "ja" ? "保存済み" : "Yêu thích" },
                  ].map(({ num, label }) => (
                    <div key={label} className="text-center">
                      <div className="text-xl font-bold">{num}</div>
                      <div className="text-xs text-text-secondary mt-1">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Upcoming Bookings */}
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">
                  {lang === "ja" ? "🗓 今後の予約" : "🗓 Đặt bàn sắp tới"}
                </h2>
                <Link to="/my/bookings" className="text-primary text-sm">
                  {lang === "ja" ? "すべて見る" : "Xem tất cả"}
                </Link>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <i className="fa-solid fa-spinner fa-spin text-2xl text-primary"></i>
                </div>
              ) : bookings.filter((b) => b.status !== "cancelled").length ===
                0 ? (
                <div className="text-center py-8 text-text-secondary">
                  <i className="fa-regular fa-calendar-xmark text-4xl mb-3 block opacity-30"></i>
                  <p>
                    {lang === "ja"
                      ? "予約がまだありません"
                      : "Chưa có đặt bàn nào"}
                  </p>
                  <Link
                    to="/"
                    className="btn-primary px-6 py-2 text-sm mt-4 inline-flex"
                  >
                    {lang === "ja" ? "レストランを探す" : "Tìm nhà hàng"}
                  </Link>
                </div>
              ) : (
                bookings
                  .filter((b) => b.status !== "cancelled")
                  .slice(0, 3)
                  .map((b) => (
                    <div
                      key={b._id}
                      className="flex items-center p-5 border border-border-color rounded-md mb-4 hover:border-primary/30 transition-all"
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
                        <StatusBadge status={b.status} lang={lang} />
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
                              : "Set omakase"
                            : lang === "ja"
                              ? "席のみ"
                              : "Chỉ đặt chỗ"}
                        </p>
                      </div>
                      <button className="btn-secondary px-4 py-2 text-sm ml-4">
                        {lang === "ja" ? "詳細を見る" : "Chi tiết"}
                      </button>
                    </div>
                  ))
              )}
            </div>

            {/* Profile Edit */}
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
              <h2 className="text-xl font-semibold mb-6">
                {lang === "ja" ? "✏️ プロフィール編集" : "✏️ Chỉnh sửa hồ sơ"}
              </h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block font-semibold text-sm mb-2">
                    {lang === "ja" ? "お名前" : "Họ tên"}
                  </label>
                  <input className="input-field" defaultValue={user?.name} />
                </div>
                <div>
                  <label className="block font-semibold text-sm mb-2">
                    {lang === "ja" ? "メールアドレス" : "Email"}
                  </label>
                  <input
                    className="input-field opacity-60 cursor-not-allowed"
                    defaultValue={user?.email}
                    disabled
                  />
                </div>
              </div>
              <button className="btn-primary px-6 py-2.5 text-sm mt-6">
                {lang === "ja" ? "変更を保存する" : "Lưu thay đổi"}
              </button>
            </div>

            {/* Write Review */}
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
              <h2 className="text-xl font-semibold mb-4">
                {lang === "ja" ? "✍️ レビューを書く" : "✍️ Viết đánh giá"}
              </h2>
              <Link
                to="/review"
                className="btn-secondary w-full py-4 text-base flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-pen"></i>
                {lang === "ja"
                  ? "行ったお店のレビューを書く"
                  : "Viết đánh giá nhà hàng đã đến"}
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status, lang }) {
  const map = {
    pending: {
      cls: "bg-yellow-100 text-yellow-700",
      ja: "承認待ち",
      vi: "Chờ duyệt",
    },
    confirmed: {
      cls: "bg-green-100  text-green-700",
      ja: "予約確定",
      vi: "Đã xác nhận",
    },
    cancelled: {
      cls: "bg-red-100    text-red-600",
      ja: "キャンセル",
      vi: "Đã hủy",
    },
  };
  const s = map[status] || map.pending;
  return (
    <span className={`text-xs font-semibold px-2 py-1 rounded-md ${s.cls}`}>
      {lang === "ja" ? s.ja : s.vi}
    </span>
  );
}
