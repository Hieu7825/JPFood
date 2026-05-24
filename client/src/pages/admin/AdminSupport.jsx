import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { AdminSidebar } from "../../components/AdminSidebar";

const MOCK_TICKETS = [
  {
    _id: "T001",
    store: "Phở Bát Đàn",
    owner: "Nguyễn Văn A",
    subject: "システム不具合について",
    message:
      "メニュー画像のアップロードができません。JPGファイルを選択してもエラーになります。",
    status: "open",
    createdAt: "2026-05-10",
  },
  {
    _id: "T002",
    store: "Bun Cha Huong Lien",
    owner: "Tanaka Y.",
    subject: "悪質なレビューの報告",
    message:
      "競合店からと思われる不正なレビューが投稿されています。削除をお願いします。",
    status: "pending",
    createdAt: "2026-05-09",
  },
  {
    _id: "T003",
    store: "Quan An Ngon",
    owner: "Nguyen T.",
    subject: "契約・請求について",
    message: "先月の請求金額が予定より高くなっています。詳細を確認したいです。",
    status: "closed",
    createdAt: "2026-05-08",
  },
];

const STATUS_MAP = {
  open: { label: "未対応", cls: "bg-red-100    text-red-600" },
  pending: { label: "対応中", cls: "bg-yellow-100 text-yellow-700" },
  closed: { label: "解決済み", cls: "bg-green-100  text-green-700" },
};

export default function AdminSupport() {
  const [tickets, setTickets] = useState(MOCK_TICKETS);
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all" ? tickets : tickets.filter((t) => t.status === filter);

  const handleReply = () => {
    if (!reply.trim()) return toast.error("返信内容を入力してください");
    setTickets((prev) =>
      prev.map((t) =>
        t._id === selected._id ? { ...t, status: "closed" } : t,
      ),
    );
    setSelected(null);
    setReply("");
    toast.success("返信を送信し、チケットをクローズしました");
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="grid grid-cols-[240px_1fr] min-h-screen">
        <AdminSidebar active="support" />

        <main className="p-8">
          <h1 className="text-2xl font-bold text-[#343a40] mb-6">
            サポートチケット管理
          </h1>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              {
                label: "未対応",
                value: tickets.filter((t) => t.status === "open").length,
                color: "text-red-500",
              },
              {
                label: "対応中",
                value: tickets.filter((t) => t.status === "pending").length,
                color: "text-yellow-600",
              },
              {
                label: "解決済み",
                value: tickets.filter((t) => t.status === "closed").length,
                color: "text-green-600",
              },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="bg-white rounded-lg p-5 shadow-sm border border-[#e1e4e8]"
              >
                <div className="text-xs text-[#6c757d] font-semibold uppercase mb-1">
                  {label}
                </div>
                <div className={`text-2xl font-bold ${color}`}>{value}</div>
              </div>
            ))}
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-1 mb-4 bg-white rounded-lg p-1 w-fit shadow-sm border border-[#e1e4e8]">
            {[
              { key: "all", label: "すべて" },
              { key: "open", label: "未対応" },
              { key: "pending", label: "対応中" },
              { key: "closed", label: "解決済み" },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-5 py-2 rounded-md text-sm font-semibold transition-all
                  ${
                    filter === key
                      ? "bg-[#f0f2f5] text-[#2f2544]"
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
                    "店舗",
                    "件名",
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
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center py-16 text-[#6c757d]"
                    >
                      チケットがありません
                    </td>
                  </tr>
                ) : (
                  filtered.map((t) => {
                    const s = STATUS_MAP[t.status];
                    return (
                      <tr
                        key={t._id}
                        className="border-b border-[#e9ecef] hover:bg-[#f8f9fa]"
                      >
                        <td className="px-4 py-4 text-[#6c757d] font-mono text-xs">
                          #{t._id}
                        </td>
                        <td className="px-4 py-4">
                          <div className="font-semibold text-[#343a40]">
                            {t.store}
                          </div>
                          <div className="text-xs text-[#6c757d]">
                            {t.owner}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="font-medium text-[#343a40]">
                            {t.subject}
                          </div>
                          <div className="text-xs text-[#6c757d] mt-0.5 line-clamp-1">
                            {t.message}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-[#6c757d]">
                          {t.createdAt}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded ${s.cls}`}
                          >
                            {s.label}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => setSelected(t)}
                              className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-3 py-1.5 rounded hover:bg-blue-100"
                            >
                              詳細・返信
                            </button>
                            {t.status !== "closed" && (
                              <button
                                onClick={() => {
                                  setTickets((prev) =>
                                    prev.map((tk) =>
                                      tk._id === t._id
                                        ? { ...tk, status: "closed" }
                                        : tk,
                                    ),
                                  );
                                  toast.success("クローズしました");
                                }}
                                className="bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1.5 rounded hover:bg-gray-200"
                              >
                                クローズ
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-[600px] shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold">{selected.subject}</h3>
              <button
                onClick={() => setSelected(null)}
                className="text-[#6c757d] hover:text-[#343a40] text-xl"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-4 mb-4">
              <div className="flex justify-between text-sm text-[#6c757d] mb-2">
                <span>
                  <strong>{selected.store}</strong> / {selected.owner}
                </span>
                <span>{selected.createdAt}</span>
              </div>
              <p className="text-[#343a40] text-sm leading-relaxed">
                {selected.message}
              </p>
            </div>

            <div className="mb-4">
              <label className="block font-semibold text-sm mb-2">
                返信内容
              </label>
              <textarea
                className="w-full border border-[#dee2e6] rounded p-3 text-sm resize-none h-32 outline-none focus:border-[#9b59b6]"
                placeholder="返信内容を入力してください..."
                value={reply}
                onChange={(e) => setReply(e.target.value)}
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelected(null)}
                className="px-6 py-2 border border-[#dee2e6] rounded text-sm font-semibold hover:bg-[#f8f9fa]"
              >
                キャンセル
              </button>
              <button
                onClick={handleReply}
                disabled={!reply.trim()}
                className="px-6 py-2 bg-[#9b59b6] text-white rounded text-sm font-semibold hover:bg-[#8e44ad] disabled:opacity-50"
              >
                <i className="fa-solid fa-paper-plane mr-2"></i>
                返信して解決済みにする
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
