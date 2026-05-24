import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import { AdminSidebar } from "../../components/AdminSidebar";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [reason, setReason] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api
      .get("/admin/users")
      .then((res) => setUsers(res.data.users || []))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async () => {
    if (!reason.trim()) return toast.error("理由を入力してください");
    try {
      const res = await api.put(`/admin/users/${modal._id}/toggle-status`, {
        reason,
      });
      setUsers((prev) =>
        prev.map((u) => (u._id === modal._id ? res.data.user : u)),
      );
      toast.success(
        modal.isActive
          ? "アカウントを無効化しました"
          : "アカウントを有効化しました",
      );
      setModal(null);
      setReason("");
    } catch {
      toast.error("操作に失敗しました");
    }
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  );

  const ROLE_MAP = {
    user: { label: "一般ユーザー", cls: "bg-blue-100 text-blue-700" },
    store_owner: {
      label: "店舗オーナー",
      cls: "bg-purple-100 text-purple-700",
    },
    admin: { label: "管理者", cls: "bg-gray-100 text-gray-700" },
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="grid grid-cols-[240px_1fr] min-h-screen">
        <AdminSidebar active="users" />

        <main className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-[#343a40]">ユーザー管理</h1>
            <div className="flex items-center gap-2 bg-white border border-[#dee2e6] rounded-lg px-3 py-2 w-72">
              <i className="fa-solid fa-magnifying-glass text-[#6c757d] text-sm"></i>
              <input
                className="outline-none text-sm flex-1"
                placeholder="名前またはメールで検索..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              {
                label: "総ユーザー数",
                value: users.length,
                color: "text-[#343a40]",
              },
              {
                label: "アクティブ",
                value: users.filter((u) => u.isActive).length,
                color: "text-green-600",
              },
              {
                label: "無効化済み",
                value: users.filter((u) => !u.isActive).length,
                color: "text-red-500",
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

          <div className="bg-white rounded-lg shadow-sm border border-[#e1e4e8] overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f8f9fa] border-b-2 border-[#dee2e6]">
                  {[
                    "ユーザー",
                    "メール",
                    "ロール",
                    "登録日",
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
                    <td colSpan={6} className="text-center py-16">
                      <i className="fa-solid fa-spinner fa-spin text-2xl text-[#9b59b6]"></i>
                    </td>
                  </tr>
                ) : (
                  filtered.map((u) => {
                    const role = ROLE_MAP[u.role] || ROLE_MAP.user;
                    return (
                      <tr
                        key={u._id}
                        className={`border-b border-[#e9ecef] hover:bg-[#f8f9fa] ${!u.isActive ? "opacity-60" : ""}`}
                      >
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#9b59b6] text-white flex items-center justify-center font-bold text-sm">
                              {u.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="font-semibold text-[#343a40]">
                              {u.name}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-[#6c757d]">{u.email}</td>
                        <td className="px-4 py-4">
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded ${role.cls}`}
                          >
                            {role.label}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-[#6c757d]">
                          {new Date(u.createdAt).toLocaleDateString("ja-JP")}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded ${
                              u.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {u.isActive ? "Active" : "Disabled"}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          {u.role !== "admin" && (
                            <button
                              onClick={() => setModal(u)}
                              className={`text-xs font-semibold px-3 py-1.5 rounded border transition-all
                              ${
                                u.isActive
                                  ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                  : "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                              }`}
                            >
                              {u.isActive ? "無効化" : "有効化"}
                            </button>
                          )}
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

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-[480px] shadow-xl">
            <h3 className="text-lg font-bold mb-2">
              {modal.isActive
                ? `「${modal.name}」を無効化しますか？`
                : `「${modal.name}」を有効化しますか？`}
            </h3>
            <p className="text-[#6c757d] text-sm mb-4">
              実行理由を入力してください（必須・最大255文字）
            </p>
            <textarea
              className="w-full border border-[#dee2e6] rounded p-3 text-sm resize-none h-24 outline-none focus:border-[#9b59b6] mb-4"
              placeholder="理由を入力..."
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
                onClick={handleToggle}
                disabled={!reason.trim()}
                className={`px-6 py-2 rounded text-sm font-semibold text-white disabled:opacity-50
                  ${modal.isActive ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}`}
              >
                {modal.isActive ? "無効化する" : "有効化する"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
