import { useState } from "react";
import { StoreSidebar } from "./StoreDashboard";
import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const MONTHLY_DATA = [
  { name: "1月", revenue: 45000000, customers: 320 },
  { name: "2月", revenue: 52000000, customers: 380 },
  { name: "3月", revenue: 61000000, customers: 450 },
  { name: "4月", revenue: 58000000, customers: 420 },
  { name: "5月", revenue: 74000000, customers: 540 },
  { name: "6月", revenue: 69000000, customers: 500 },
];

const CUSTOMER_DATA = [
  { name: "日本人駐在員", value: 45, color: "#DA291C" },
  { name: "日本人観光客", value: 30, color: "#FF4D3D" },
  { name: "その他外国人", value: 15, color: "#FFB800" },
  { name: "ベトナム人", value: 10, color: "#27AE60" },
];

const MENU_RANKING = [
  {
    rank: 1,
    name: "牛肉のフォー (Phở Bò)",
    orders: 1245,
    revenue: 74700000,
    rating: 4.9,
    color: "#FFD700",
  },
  {
    rank: 2,
    name: "揚げ春巻き (Nem Rán)",
    orders: 890,
    revenue: 44500000,
    rating: 4.7,
    color: "#C0C0C0",
  },
  {
    rank: 3,
    name: "生春巻き (Gỏi Cuốn)",
    orders: 650,
    revenue: 26000000,
    rating: 4.6,
    color: "#CD7F32",
  },
];

export default function StoreAnalytics() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [period, setPeriod] = useState("今月");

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
        <StoreSidebar active="analytics" />

        <main className="p-10">
          <div className="flex justify-between items-end mb-8">
            <h1 className="text-3xl font-bold text-text-main">分析レポート</h1>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="border border-border-color rounded-md px-4 py-2 text-sm outline-none bg-bg-surface"
            >
              {["今月", "先月", "今年"].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-bg-surface rounded-lg p-6 shadow-sm border border-border-color">
              <h2 className="text-lg font-semibold mb-4">売上推移 / 来客数</h2>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={MONTHLY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(v, n) => [
                      n === "revenue"
                        ? `${(v / 1000000).toFixed(1)}M VND`
                        : `${v}名`,
                      n === "revenue" ? "売上" : "来客数",
                    ]}
                  />
                  <Bar dataKey="revenue" fill="#DA291C" radius={[4, 4, 0, 0]} />
                  <Bar
                    dataKey="customers"
                    fill="#FFB800"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-bg-surface rounded-lg p-6 shadow-sm border border-border-color">
              <h2 className="text-lg font-semibold mb-4">
                顧客属性 (Phân tích KH)
              </h2>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={CUSTOMER_DATA}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, value }) => `${name} ${value}%`}
                    labelLine={true}
                  >
                    {CUSTOMER_DATA.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Menu Ranking */}
          <div className="bg-bg-surface rounded-lg p-6 shadow-sm border border-border-color">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">
                人気メニューランキング (Món ăn bán chạy)
              </h2>
              <button className="btn-secondary px-4 py-2 text-sm">
                <i className="fa-solid fa-download mr-2"></i>CSV
              </button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border-color">
                  {["順位", "メニュー名", "注文数", "売上金額", "評価"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left py-3 px-4 text-text-secondary font-semibold text-sm"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {MENU_RANKING.map((item) => (
                  <tr
                    key={item.rank}
                    className="border-b border-border-color hover:bg-bg-main"
                  >
                    <td className="py-4 px-4">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-sm"
                        style={{ backgroundColor: item.color }}
                      >
                        {item.rank}
                      </div>
                    </td>
                    <td className="py-4 px-4 font-semibold">{item.name}</td>
                    <td className="py-4 px-4">
                      {item.orders.toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      {item.revenue.toLocaleString()} VND
                    </td>
                    <td className="py-4 px-4">
                      <span className="flex items-center gap-1 text-accent-gold font-semibold">
                        <i className="fa-solid fa-star"></i> {item.rating}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
