import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import { AdminSidebar } from "../../components/AdminSidebar";

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [reason, setReason] = useState("");
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    api
      .get("/admin/reviews/reported")
      .then((res) => setReviews(res.data.reviews || []))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async () => {
    if (!reason.trim()) return toast.error("理由を入力してください");
    try {
      await api.delete(`/admin/reviews/${modal}`, { data: { reason } });
      setReviews((prev) => prev.filter((r) => r._id !== modal));
      toast.success("レビューを削除しました");
      setModal(null);
      setReason("");
    } catch {
      toast.error("削除に失敗しました");
    }
  };

  const handleIgnore = async (id) => {
    try {
      await api.patch(`/admin/reviews/${id}/ignore`);
      setReviews((prev) => prev.filter((r) => r._id !== id));
      toast.success("通報を無視しました");
    } catch {
      setReviews((prev) => prev.filter((r) => r._id !== id));
      toast.success("無視しました");
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="grid grid-cols-[240px_1fr] min-h-screen">
        <AdminSidebar active="reviews" />

        <main className="p-8">
          <h1 className="text-2xl font-bold text-[#343a40] mb-6">
            レビュー通報管理
            {reviews.length > 0 && (
              <span className="ml-3 bg-red-500 text-white text-sm font-semibold px-2 py-0.5 rounded-full">
                {reviews.length}
              </span>
            )}
          </h1>

          <div className="bg-white rounded-lg shadow-sm border border-[#e1e4e8] overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f8f9fa] border-b-2 border-[#dee2e6]">
                  {[
                    "Review ID",
                    "対象店舗",
                    "投稿者",
                    "レビュー内容",
                    "通報理由",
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
                ) : reviews.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center py-16 text-[#6c757d]"
                    >
                      <i className="fa-solid fa-flag text-4xl mb-3 block opacity-30"></i>
                      報告されたレビューはありません
                    </td>
                  </tr>
                ) : (
                  reviews.map((r) => (
                    <tr
                      key={r._id}
                      className="border-b border-[#e9ecef] hover:bg-[#f8f9fa]"
                    >
                      <td className="px-4 py-4 text-[#6c757d] text-xs">
                        #{r._id.slice(-6)}
                      </td>
                      <td className="px-4 py-4 font-semibold">
                        {r.restaurant?.nameJP || r.restaurant?.name}
                      </td>
                      <td className="px-4 py-4 text-[#495057]">
                        {r.user?.name}
                      </td>
                      <td className="px-4 py-4 max-w-[250px]">
                        <p className="text-[#495057] text-xs line-clamp-2">
                          {r.comment}
                        </p>
                        <div className="flex gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <i
                              key={n}
                              className={`fa-solid fa-star text-xs ${n <= r.rating ? "text-yellow-400" : "text-[#dee2e6]"}`}
                            ></i>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-red-600 font-medium text-xs">
                          Inappropriate Content
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2 flex-wrap">
                          <button
                            onClick={() => setDetail(r)}
                            className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-3 py-1.5 rounded hover:bg-blue-100"
                          >
                            レビューを読む
                          </button>
                          <button
                            onClick={() => setModal(r._id)}
                            className="bg-red-50 text-red-700 border border-red-200 text-xs font-semibold px-3 py-1.5 rounded hover:bg-red-100"
                          >
                            削除
                          </button>
                          <button
                            onClick={() => handleIgnore(r._id)}
                            className="bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1.5 rounded hover:bg-gray-200"
                          >
                            無視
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

      {/* Detail Modal */}
      {detail && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-[560px] shadow-xl">
            <h3 className="text-lg font-bold mb-4">レビュー詳細</h3>
            <div className="bg-[#f8f9fa] rounded-lg p-4 mb-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  {detail.user?.name?.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold">{detail.user?.name}</div>
                  <div className="text-xs text-[#6c757d]">
                    {new Date(detail.createdAt).toLocaleDateString("ja-JP")}
                  </div>
                </div>
                <div className="ml-auto flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i
                      key={n}
                      className={`fa-solid fa-star text-sm ${n <= detail.rating ? "text-yellow-400" : "text-[#dee2e6]"}`}
                    ></i>
                  ))}
                </div>
              </div>
              <p className="text-[#343a40] text-sm leading-relaxed">
                {detail.comment}
              </p>
              {detail.tags?.length > 0 && (
                <div className="flex gap-2 mt-3 flex-wrap">
                  {detail.tags.map((t) => (
                    <span
                      key={t}
                      className="bg-white border border-[#dee2e6] text-xs px-2 py-1 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDetail(null)}
                className="px-6 py-2 border border-[#dee2e6] rounded text-sm font-semibold hover:bg-[#f8f9fa]"
              >
                閉じる
              </button>
              <button
                onClick={() => {
                  setDetail(null);
                  setModal(detail._id);
                }}
                className="px-6 py-2 bg-red-500 text-white rounded text-sm font-semibold hover:bg-red-600"
              >
                このレビューを削除
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-[480px] shadow-xl">
            <h3 className="text-lg font-bold mb-2">レビューを削除しますか？</h3>
            <p className="text-[#6c757d] text-sm mb-4">
              この操作は取り消せません。実行理由を入力してください。
            </p>
            <textarea
              className="w-full border border-[#dee2e6] rounded p-3 text-sm resize-none h-24 outline-none focus:border-primary mb-4"
              placeholder="実行理由を入力（必須・最大255文字）"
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
                onClick={handleDelete}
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
