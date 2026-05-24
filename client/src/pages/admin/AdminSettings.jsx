import { useState } from "react";
import { toast } from "react-hot-toast";
import { AdminSidebar } from "../../components/AdminSidebar";

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: "JP Food",
    supportEmail: "support@jpfood.com",
    maxImagesPerMenu: 5,
    maxImageSizeMB: 5,
    aiTranslation: true,
    autoApprove: false,
    maintenanceMode: false,
    reviewMinLength: 20,
    reviewMaxLength: 500,
  });

  const handleSave = () => {
    toast.success("設定を保存しました");
  };

  const toggle = (key) =>
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="grid grid-cols-[240px_1fr] min-h-screen">
        <AdminSidebar active="settings" />

        <main className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-[#343a40]">システム設定</h1>
            <button
              onClick={handleSave}
              className="bg-[#9b59b6] text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-[#8e44ad] transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-floppy-disk"></i>
              設定を保存
            </button>
          </div>

          <div className="space-y-6">
            {/* General */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-[#e1e4e8]">
              <h2 className="font-bold text-[#343a40] mb-4 flex items-center gap-2">
                <i className="fa-solid fa-globe text-[#9b59b6]"></i>
                基本設定
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#495057] mb-1">
                    サイト名
                  </label>
                  <input
                    className="w-full border border-[#dee2e6] rounded px-3 py-2 text-sm outline-none focus:border-[#9b59b6]"
                    value={settings.siteName}
                    onChange={(e) =>
                      setSettings({ ...settings, siteName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#495057] mb-1">
                    サポートメール
                  </label>
                  <input
                    className="w-full border border-[#dee2e6] rounded px-3 py-2 text-sm outline-none focus:border-[#9b59b6]"
                    value={settings.supportEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, supportEmail: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Upload Settings */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-[#e1e4e8]">
              <h2 className="font-bold text-[#343a40] mb-4 flex items-center gap-2">
                <i className="fa-solid fa-image text-[#9b59b6]"></i>
                画像アップロード設定
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#495057] mb-1">
                    メニューごとの最大画像数
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    className="w-full border border-[#dee2e6] rounded px-3 py-2 text-sm outline-none focus:border-[#9b59b6]"
                    value={settings.maxImagesPerMenu}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        maxImagesPerMenu: +e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#495057] mb-1">
                    最大ファイルサイズ (MB)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    className="w-full border border-[#dee2e6] rounded px-3 py-2 text-sm outline-none focus:border-[#9b59b6]"
                    value={settings.maxImageSizeMB}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        maxImageSizeMB: +e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Review Settings */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-[#e1e4e8]">
              <h2 className="font-bold text-[#343a40] mb-4 flex items-center gap-2">
                <i className="fa-solid fa-star text-[#9b59b6]"></i>
                レビュー設定
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#495057] mb-1">
                    最小文字数
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={100}
                    className="w-full border border-[#dee2e6] rounded px-3 py-2 text-sm outline-none focus:border-[#9b59b6]"
                    value={settings.reviewMinLength}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        reviewMinLength: +e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#495057] mb-1">
                    最大文字数
                  </label>
                  <input
                    type="number"
                    min={100}
                    max={2000}
                    className="w-full border border-[#dee2e6] rounded px-3 py-2 text-sm outline-none focus:border-[#9b59b6]"
                    value={settings.reviewMaxLength}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        reviewMaxLength: +e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Feature Toggles */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-[#e1e4e8]">
              <h2 className="font-bold text-[#343a40] mb-4 flex items-center gap-2">
                <i className="fa-solid fa-toggle-on text-[#9b59b6]"></i>
                機能の有効/無効
              </h2>
              <div className="space-y-4">
                {[
                  {
                    key: "aiTranslation",
                    label: "AI自動翻訳",
                    desc: "店舗のベトナム語説明を日本語に自動翻訳する機能",
                  },
                  {
                    key: "autoApprove",
                    label: "店舗の自動承認",
                    desc: "新規店舗申請を管理者承認なしに自動で承認する",
                  },
                  {
                    key: "maintenanceMode",
                    label: "メンテナンスモード",
                    desc: "有効にするとユーザー向けページにメンテナンス画面を表示",
                  },
                ].map(({ key, label, desc }) => (
                  <div
                    key={key}
                    className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-lg border border-[#e9ecef]"
                  >
                    <div>
                      <div className="font-semibold text-[#343a40] text-sm">
                        {label}
                      </div>
                      <div className="text-xs text-[#6c757d] mt-0.5">
                        {desc}
                      </div>
                    </div>
                    <button
                      onClick={() => toggle(key)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                        ${settings[key] ? "bg-[#9b59b6]" : "bg-[#dee2e6]"}`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform
                        ${settings[key] ? "translate-x-6" : "translate-x-1"}`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-red-200">
              <h2 className="font-bold text-red-600 mb-4 flex items-center gap-2">
                <i className="fa-solid fa-triangle-exclamation"></i>
                Danger Zone
              </h2>
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                <div>
                  <div className="font-semibold text-[#343a40] text-sm">
                    全データのリセット
                  </div>
                  <div className="text-xs text-[#6c757d] mt-0.5">
                    テスト用データをすべて削除します。本番環境では使用しないでください。
                  </div>
                </div>
                <button
                  onClick={() =>
                    toast.error("この操作は本番環境では無効化されています")
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-red-600"
                >
                  リセット
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
