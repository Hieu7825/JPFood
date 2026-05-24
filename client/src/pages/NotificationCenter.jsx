// client/src/pages/NotificationCenter.jsx
import { useState } from "react";
import Navbar from "../components/Navbar";
import { ProfileSidebar } from "../components/ProfileSidebar";
import { useLang } from "../context/LanguageContext";

const MOCK_NOTIFICATIONS = [
  {
    _id: "1",
    type: "booking",
    isRead: false,
    title: "予約が確定しました！",
    body: "【Phở Bát Đàn】3月16日(火) 19:00〜 4名様でのご予約が店舗により承認されました。",
    time: "1時間前",
  },
  {
    _id: "2",
    type: "coupon",
    isRead: true,
    title: "新しいクーポンが届きました",
    body: "【Bun Cha Huong Lien】日本人駐在員限定！生ビール1杯無料クーポンをプレゼント。",
    time: "昨日",
  },
  {
    _id: "3",
    type: "system",
    isRead: true,
    title: "アプリが新しくなりました！",
    body: "検索機能がより使いやすくアップデートされました。接待向きの個室検索が可能です。",
    time: "3日前",
  },
];

const ICON_MAP = {
  booking: {
    icon: "fa-calendar-check",
    bg: "bg-green-100",
    color: "text-accent-green",
  },
  coupon: { icon: "fa-ticket", bg: "bg-yellow-100", color: "text-accent-gold" },
  system: {
    icon: "fa-circle-info",
    bg: "bg-bg-main",
    color: "text-text-secondary",
  },
};

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-[280px_1fr] gap-10">
          <ProfileSidebar active="notifications" />

          <main>
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">🔔 お知らせ</h2>
                <button
                  onClick={markAllRead}
                  className="btn-secondary px-4 py-2 text-sm"
                >
                  すべて既読にする
                </button>
              </div>

              <div className="space-y-1">
                {notifications.map((n) => {
                  const { icon, bg, color } =
                    ICON_MAP[n.type] || ICON_MAP.system;
                  return (
                    <div
                      key={n._id}
                      className={`flex gap-5 p-6 rounded-md transition-all
                        ${!n.isRead ? "bg-[rgba(218,41,28,0.02)] border border-[rgba(218,41,28,0.1)]" : "hover:bg-bg-main"}`}
                    >
                      <div
                        className={`w-12 h-12 rounded-full ${bg} flex items-center justify-center text-xl shrink-0`}
                      >
                        <i className={`fa-solid ${icon} ${color}`}></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-baseline mb-1">
                          <h3 className="font-semibold text-base">{n.title}</h3>
                          <span className="text-xs text-text-secondary ml-4 shrink-0">
                            {n.time}
                          </span>
                        </div>
                        <p className="text-text-secondary text-sm leading-relaxed mb-3">
                          {n.body}
                        </p>
                        {n.type === "booking" && (
                          <button className="btn-primary px-6 py-2 text-sm">
                            予約詳細を見る
                          </button>
                        )}
                      </div>
                      {!n.isRead && (
                        <div className="w-2.5 h-2.5 bg-primary rounded-full mt-5 shrink-0"></div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
