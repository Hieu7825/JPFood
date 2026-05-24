import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import { AdminSidebar } from "../../components/AdminSidebar";

export default function AdminRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [tab, setTab] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // { id, action }
  const [reason, setReason] = useState("");

  useEffect(() => {
    setLoading(true);
    const url =
      tab === "pending"
        ? "/admin/restaurants/pending"
        : "/restaurants?status=" + tab;
    api
      .get(url)
      .then((res) => setRestaurants(res.data.restaurants || []))
      .finally(() => setLoading(false));
  }, [tab]);

  const handleAction = async () => {
    if (!reason.trim()) return toast.error("理由を入力してください");
    try {
      await api.put(`/admin/restaurants/${modal.id}/status`, {
        status: modal.action,
        reason,
      });
      setRestaurants((prev) => prev.filter((r) => r._id !== modal.id));
      toast.success(
        modal.action === "approved" ? "承認しました" : "却下しました",
      );
      setModal(null);
      setReason("");
    } catch {
      toast.error("操作に失敗しました");
    }
  };

  const TABS = [
    { key: "pending", label: "承認待ち", color: "text-orange-500" },
    { key: "approved", label: "承認済み", color: "text-green-600" },
    { key: "rejected", label: "却下済み", color: "text-red-500" },
  ];

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="grid grid-cols-[240px_1fr] min-h-screen">
        <AdminSidebar active="restaurants" />

        <main className="p-8">
          <h1 className="text-2xl font-bold text-[#343a40] mb-6">
            店舗承認管理
          </h1>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-white rounded-lg p-1 w-fit shadow-sm border border-[#e1e4e8]">
            {TABS.map(({ key, label, color }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`px-6 py-2 rounded-md text-sm font-semibold transition-all
                  ${
                    tab === key
                      ? `bg-[#f0f2f5] ${color}`
                      : "text-[#6c757d] hover:text-[#343a40]"
                  }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-[#e1e4e8] overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f8f9fa] border-b-2 border-[#dee2e6]">
                  {[
                    "ID",
                    "店舗名",
                    "オーナー",
                    "住所",
                    "申請日",
                    "ステータス",
                    "アクション",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-[#495057] font-semibold"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={7} className="text-center py-16">
                      <i className="fa-solid fa-spinner fa-spin text-2xl text-[#9b59b6]"></i>
                    </td>
                  </tr>
                ) : restaurants.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="text-center py-16 text-[#6c757d]"
                    >
                      データがありません
                    </td>
                  </tr>
                ) : (
                  restaurants.map((r) => (
                    <tr
                      key={r._id}
                      className="border-b border-[#e9ecef] hover:bg-[#f8f9fa]"
                    >
                      <td className="px-4 py-4 text-[#6c757d] text-xs">
                        #{r._id.slice(-6)}
                      </td>
                      <td className="px-4 py-4 font-semibold text-[#343a40]">
                        {r.name}
                      </td>
                      <td className="px-4 py-4 text-[#495057]">
                        {r.owner?.name}
                        <br />
                        <span className="text-xs text-[#6c757d]">
                          {r.owner?.email}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-[#6c757d] text-xs max-w-[200px] truncate">
                        {r.address}
                      </td>
                      <td className="px-4 py-4 text-[#6c757d]">
                        {new Date(r.createdAt).toLocaleDateString("ja-JP")}
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={r.status} />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          {r.status === "pending" && (
                            <>
                              <button
                                onClick={() =>
                                  setModal({ id: r._id, action: "approved" })
                                }
                                className="bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-3 py-1.5 rounded hover:bg-green-100"
                              >
                                <i className="fa-solid fa-check mr-1"></i>承認
                              </button>
                              <button
                                onClick={() =>
                                  setModal({ id: r._id, action: "rejected" })
                                }
                                className="bg-red-50 text-red-700 border border-red-200 text-xs font-semibold px-3 py-1.5 rounded hover:bg-red-100"
                              >
                                <i className="fa-solid fa-xmark mr-1"></i>却下
                              </button>
                            </>
                          )}
                          <button className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-3 py-1.5 rounded hover:bg-blue-100">
                            詳細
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
            <h3 className="text-lg font-bold mb-2">
              {modal.action === "approved"
                ? "店舗を承認しますか？"
                : "店舗を却下しますか？"}
            </h3>
            <p className="text-[#6c757d] text-sm mb-4">
              実行理由を入力してください（必須）
            </p>
            <textarea
              className="w-full border border-[#dee2e6] rounded p-3 text-sm resize-none h-24 outline-none focus:border-[#9b59b6] mb-4"
              placeholder="理由を入力 (最大255文字)"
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
                onClick={handleAction}
                disabled={!reason.trim()}
                className={`px-6 py-2 rounded text-sm font-semibold text-white disabled:opacity-50
                  ${modal.action === "approved" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}
              >
                {modal.action === "approved" ? "承認する" : "却下する"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    pending: "bg-yellow-100 text-yellow-700",
    approved: "bg-green-100  text-green-700",
    rejected: "bg-red-100    text-red-600",
  };
  const label = {
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
  };
  return (
    <span className={`text-xs font-semibold px-2 py-1 rounded ${map[status]}`}>
      {label[status]}
    </span>
  );
}
