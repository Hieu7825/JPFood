// client/src/pages/admin/AdminDashboard.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import { AdminSidebar } from "../../components/AdminSidebar";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [pending, setPending] = useState([]);
  const [reported, setReported] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [reason, setReason] = useState("");

  useEffect(() => {
    Promise.all([
      api.get("/admin/stats"),
      api.get("/admin/restaurants/pending"),
      api.get("/admin/reviews/reported"),
    ])
      .then(([s, p, r]) => {
        setStats(s.data);
        setPending(p.data.restaurants);
        setReported(r.data.reviews);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleApprove = async (id, status) => {
    await api.put(`/admin/restaurants/${id}/status`, {
      status,
      reason: "審査完了",
    });
    setPending((prev) => prev.filter((r) => r._id !== id));
    toast.success(status === "approved" ? "承認しました" : "却下しました");
  };

  const handleDeleteReview = async () => {
    if (!reason.trim()) return toast.error("理由を入力してください");
    await api.delete(`/admin/reviews/${modal}`, { data: { reason } });
    setReported((prev) => prev.filter((r) => r._id !== modal));
    setModal(null);
    setReason("");
    toast.success("レビューを削除しました");
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="grid grid-cols-[240px_1fr] min-h-screen">
        <AdminSidebar active="dashboard" />

        <main className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-[#343a40]">
              System Overview
            </h1>
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#6c757d] flex items-center gap-1">
                <i className="fa-solid fa-circle text-[#28a745] text-xs"></i>
                System Status: All Good
              </span>
            </div>
          </div>

          {/* Stats */}
          {stats && (
            <div className="grid grid-cols-4 gap-5 mb-8">
              {[
                {
                  title: "Active Restaurants",
                  value: stats.restaurants,
                  color: "",
                },
                { title: "Total Users", value: stats.users, color: "" },
                {
                  title: "Pending Approvals",
                  value: stats.pendingRestaurants,
                  color: "text-orange-500",
                },
                {
                  title: "Reported Reviews",
                  value: stats.reportedReviews,
                  color: "text-red-500",
                },
              ].map(({ title, value, color }) => (
                <div
                  key={title}
                  className="bg-white rounded-lg p-5 shadow-sm border border-[#e1e4e8]"
                >
                  <div className="text-xs text-[#6c757d] font-semibold uppercase mb-2">
                    {title}
                  </div>
                  <div className={`text-3xl font-bold text-[#343a40] ${color}`}>
                    {value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pending Restaurants */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#e1e4e8] mb-6">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-[#e1e4e8]">
              <h2 className="font-bold text-[#343a40] flex items-center gap-2">
                <i className="fa-solid fa-store text-orange-400"></i>
                新規店舗の承認待ち (Pending Restaurant Approvals)
              </h2>
              <Link to="/admin/restaurants" className="text-sm text-blue-600">
                View All
              </Link>
            </div>

            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f8f9fa]">
                  {[
                    "ID",
                    "店舗名",
                    "申請者",
                    "申請日",
                    "ステータス",
                    "アクション",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-[#495057] font-semibold border-b-2 border-[#dee2e6]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pending.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-[#6c757d]">
                      承認待ちの店舗はありません
                    </td>
                  </tr>
                ) : (
                  pending.map((r) => (
                    <tr
                      key={r._id}
                      className="hover:bg-[#f8f9fa] border-b border-[#e9ecef]"
                    >
                      <td className="px-4 py-4 text-[#495057]">
                        #{r._id.slice(-6)}
                      </td>
                      <td className="px-4 py-4 font-semibold">{r.name}</td>
                      <td className="px-4 py-4 text-[#495057]">
                        {r.owner?.name}
                      </td>
                      <td className="px-4 py-4 text-[#495057]">
                        {new Date(r.createdAt).toLocaleDateString("ja-JP")}
                      </td>
                      <td className="px-4 py-4">
                        <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded">
                          Pending
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <button className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-3 py-1 rounded">
                            Review Info
                          </button>
                          <button
                            onClick={() => handleApprove(r._id, "approved")}
                            className="bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-3 py-1 rounded hover:bg-green-100"
                          >
                            <i className="fa-solid fa-check"></i>
                          </button>
                          <button
                            onClick={() => handleApprove(r._id, "rejected")}
                            className="bg-red-50 text-red-700 border border-red-200 text-xs font-semibold px-3 py-1 rounded hover:bg-red-100"
                          >
                            <i className="fa-solid fa-xmark"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Reported Reviews */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#e1e4e8]">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-[#e1e4e8]">
              <h2 className="font-bold text-[#343a40] flex items-center gap-2">
                <i className="fa-solid fa-flag text-red-500"></i>
                報告されたレビュー (Reported Reviews)
              </h2>
            </div>

            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f8f9fa]">
                  {[
                    "Review ID",
                    "対象店舗",
                    "投稿者",
                    "内容",
                    "アクション",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-[#495057] font-semibold border-b-2 border-[#dee2e6]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reported.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-[#6c757d]">
                      報告されたレビューはありません
                    </td>
                  </tr>
                ) : (
                  reported.map((r) => (
                    <tr
                      key={r._id}
                      className="hover:bg-[#f8f9fa] border-b border-[#e9ecef]"
                    >
                      <td className="px-4 py-4 text-[#495057]">
                        #{r._id.slice(-6)}
                      </td>
                      <td className="px-4 py-4">
                        {r.restaurant?.nameJP || r.restaurant?.name}
                      </td>
                      <td className="px-4 py-4 text-[#495057]">
                        {r.user?.name}
                      </td>
                      <td className="px-4 py-4 text-red-600 font-medium">
                        Inappropriate Content
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <button className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-3 py-1 rounded">
                            Read Review
                          </button>
                          <button
                            onClick={() => setModal(r._id)}
                            className="bg-red-50 text-red-700 border border-red-200 text-xs font-semibold px-3 py-1 rounded hover:bg-red-100"
                          >
                            Delete Review
                          </button>
                          <button className="bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1 rounded hover:bg-gray-200">
                            Ignore
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Confirm Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-[480px] shadow-xl">
            <h3 className="text-lg font-bold mb-2">レビューを削除しますか？</h3>
            <p className="text-[#6c757d] text-sm mb-4">
              この操作は取り消せません。実行理由を入力してください。
            </p>
            <textarea
              className="w-full border border-[#dee2e6] rounded p-3 text-sm resize-none h-24 outline-none focus:border-primary mb-4"
              placeholder="実行理由を入力 (必須・最大255文字)"
              maxLength={255}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setModal(null);
                  setReason("");
                }}
                className="px-6 py-2 border border-[#dee2e6] rounded text-sm font-semibold hover:bg-[#f8f9fa]"
              >
                キャンセル
              </button>
              <button
                onClick={handleDeleteReview}
                disabled={!reason.trim()}
                className="px-6 py-2 bg-red-500 text-white rounded text-sm font-semibold hover:bg-red-600 disabled:opacity-50"
              >
                削除する
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
