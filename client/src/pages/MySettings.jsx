import { useState } from "react";
import { toast } from "react-hot-toast";
import { useLang } from "../context/LanguageContext";
import { ProfileSidebar } from "../components/ProfileSidebar";
import Navbar from "../components/Navbar";
import useAuthStore from "../store/authStore";

export default function MySettings() {
  const { lang } = useLang();
  const { user } = useAuthStore();
  const [form, setForm] = useState({
    name: user?.name || "",
    currentPass: "",
    newPass: "",
    confirmPass: "",
  });

  const handleSave = () => {
    toast.success(lang === "ja" ? "変更を保存しました" : "Đã lưu thay đổi");
  };

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-[280px_1fr] gap-10">
          <ProfileSidebar active="settings" />
          <main className="space-y-6">
            {/* Profile */}
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
              <h2 className="text-xl font-semibold mb-6">
                {lang === "ja" ? "プロフィール編集" : "Chỉnh sửa hồ sơ"}
              </h2>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block font-semibold text-sm mb-2">
                    {lang === "ja" ? "お名前" : "Họ tên"}
                  </label>
                  <input
                    className="input-field"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-semibold text-sm mb-2">
                    {lang === "ja" ? "メールアドレス" : "Email"}
                  </label>
                  <input
                    className="input-field opacity-60 cursor-not-allowed"
                    value={user?.email}
                    disabled
                  />
                </div>
              </div>
              <button
                onClick={handleSave}
                className="btn-primary px-6 py-2.5 text-sm"
              >
                {lang === "ja" ? "変更を保存する" : "Lưu thay đổi"}
              </button>
            </div>

            {/* Password */}
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
              <h2 className="text-xl font-semibold mb-6">
                {lang === "ja" ? "パスワード変更" : "Đổi mật khẩu"}
              </h2>
              <div className="space-y-4 max-w-md">
                {[
                  {
                    label:
                      lang === "ja" ? "現在のパスワード" : "Mật khẩu hiện tại",
                    key: "currentPass",
                  },
                  {
                    label: lang === "ja" ? "新しいパスワード" : "Mật khẩu mới",
                    key: "newPass",
                  },
                  {
                    label:
                      lang === "ja" ? "パスワード確認" : "Xác nhận mật khẩu",
                    key: "confirmPass",
                  },
                ].map(({ label, key }) => (
                  <div key={key}>
                    <label className="block font-semibold text-sm mb-2">
                      {label}
                    </label>
                    <input
                      type="password"
                      className="input-field"
                      value={form[key]}
                      onChange={(e) =>
                        setForm({ ...form, [key]: e.target.value })
                      }
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={handleSave}
                className="btn-primary px-6 py-2.5 text-sm mt-6"
              >
                {lang === "ja" ? "パスワードを変更する" : "Đổi mật khẩu"}
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
