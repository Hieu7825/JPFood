import { useState } from "react";
import { toast } from "react-hot-toast";
import { StoreSidebar } from "./StoreDashboard";
import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";

const FAQS = [
  {
    q: "予約をキャンセルするには？",
    a: "予約管理画面から該当の予約を選択し、「拒否」ボタンを押してください。お客様に自動通知が送信されます。",
  },
  {
    q: "メニューの翻訳がおかしい場合",
    a: "店舗・メニュー編集画面で、AI翻訳結果を手動で上書き修正することが可能です。",
  },
  {
    q: "売上レポートの出力方法は？",
    a: "分析レポート画面の右上にある「CSV」ボタンから取得可能です。",
  },
  {
    q: "画像のアップロードができない",
    a: "JPG・PNG形式、各5MB以下のファイルのみアップロード可能です。",
  },
];

export default function StoreSupport() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ subject: "", message: "" });
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = () => {
    if (!form.subject || !form.message)
      return toast.error("全ての必須項目を入力してください");
    toast.success("送信しました。担当者からの連絡をお待ちください。");
    setForm({ subject: "", message: "" });
  };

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
        <StoreSidebar active="support" />

        <main className="p-10">
          <h1 className="text-3xl font-bold text-text-main mb-8">
            サポートセンター (Trung tâm hỗ trợ)
          </h1>

          <div className="grid grid-cols-[1fr_350px] gap-8">
            {/* Contact Form */}
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
              <h2 className="text-xl font-semibold mb-6">
                お問い合わせ (Liên hệ Admin)
              </h2>

              <div className="mb-6">
                <label className="block font-semibold text-sm mb-2">
                  件名 (Chủ đề) <span className="text-primary">*</span>
                </label>
                <select
                  className="input-field"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                >
                  <option value="">選択してください...</option>
                  <option>システム不具合について (Lỗi hệ thống)</option>
                  <option>契約・請求について (Hợp đồng/Thanh toán)</option>
                  <option>悪質なレビューの報告 (Báo cáo đánh giá xấu)</option>
                  <option>その他 (Khác)</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block font-semibold text-sm mb-2">
                  詳細内容 (Chi tiết) <span className="text-primary">*</span>
                </label>
                <textarea
                  className="input-field min-h-[200px] resize-y rounded-md"
                  placeholder="お問い合わせ内容を具体的にご記入ください..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                />
              </div>

              <div className="mb-6">
                <label className="block font-semibold text-sm mb-2">
                  添付ファイル (File đính kèm - tùy chọn)
                </label>
                <input type="file" className="input-field py-2 text-sm" />
                <p className="text-xs text-text-secondary mt-1">
                  ※ JPG, PNG, PDF（最大5MB）
                </p>
              </div>

              <button onClick={handleSubmit} className="btn-primary px-8 py-3">
                <i className="fa-solid fa-paper-plane mr-2"></i>
                送信する (Gửi)
              </button>
            </div>

            {/* FAQ + Helpdesk */}
            <div className="space-y-6">
              <div className="bg-bg-main rounded-lg p-6 border border-border-color">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <i className="fa-regular fa-circle-question"></i>
                  よくある質問 (FAQ)
                </h2>

                {FAQS.map((faq, i) => (
                  <div
                    key={i}
                    className="border-b border-border-color last:border-0"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full text-left py-4 flex justify-between items-center hover:text-primary transition-colors"
                    >
                      <span className="font-semibold text-sm text-primary">
                        Q: {faq.q}
                      </span>
                      <i
                        className={`fa-solid fa-chevron-down text-xs transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                      ></i>
                    </button>
                    {openFaq === i && (
                      <p className="text-sm text-text-secondary pb-4 leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}

                <button className="btn-secondary w-full text-sm py-2 mt-4">
                  FAQをすべて見る
                </button>
              </div>

              <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
                <h3 className="font-semibold text-yellow-800 flex items-center gap-2 mb-3">
                  <i className="fa-solid fa-phone"></i>
                  緊急時のヘルプデスク
                </h3>
                <p className="font-bold text-yellow-900 text-lg">
                  TEL: 1900-XXXX-XXXX
                </p>
                <p className="text-sm text-yellow-700 mt-1">
                  対応時間: 9:00 - 18:00（平日のみ）
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
