import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../api/axios";
import useAuthStore from "../store/authStore";
import { useLang } from "../context/LanguageContext";

export default function Register() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const { t } = useLang();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (form.password !== form.confirmPassword)
      return toast.error("パスワードが一致しません");
    if (form.password.length < 6)
      return toast.error("パスワードは6文字以上必要です");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      setAuth(data.user, data.token);
      toast.success("登録完了しました！");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "登録に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-main to-[#fff0f0] flex items-center justify-center p-5">
      <div className="w-full max-w-[440px] my-10">
        <div className="bg-bg-surface rounded-lg p-12 shadow-[0_20px_40px_rgba(0,0,0,0.08)] text-center">
          <div className="mb-8">
            <i className="fa-solid fa-bowl-rice text-5xl text-primary mb-4 block"></i>
            <h1 className="text-3xl font-bold text-text-main">JP Food</h1>
            <p className="text-text-secondary mt-1">{t("registerTitle")}</p>
          </div>

          <div className="text-left space-y-5">
            {[
              {
                label: t("nameLabel"),
                key: "name",
                type: "text",
                ph: "Nguyen Van A",
              },
              {
                label: t("emailLabel"),
                key: "email",
                type: "email",
                ph: "example@email.com",
              },
              {
                label: t("passwordLabel"),
                key: "password",
                type: "password",
                ph: "••••••••",
              },
              {
                label: t("confirmPass"),
                key: "confirmPassword",
                type: "password",
                ph: "••••••••",
              },
            ].map(({ label, key, type, ph }) => (
              <div key={key}>
                <label className="block font-semibold text-sm text-text-main mb-2">
                  {label}
                </label>
                <input
                  type={type}
                  className="input-field"
                  placeholder={ph}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </div>
            ))}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="btn-primary w-full py-4 text-base disabled:opacity-60"
            >
              {loading ? t("registering") : t("registerBtn")}
            </button>
          </div>

          <div className="flex items-center my-6 text-text-secondary text-sm">
            <div className="flex-1 border-b border-border-color"></div>
            <span className="mx-4">{t("orRegister")}</span>
            <div className="flex-1 border-b border-border-color"></div>
          </div>

          <button className="w-full flex items-center justify-center gap-3 py-3.5 rounded-full bg-bg-surface border border-border-color font-semibold hover:bg-bg-main transition-all">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
              className="w-5 h-5"
              alt="Google"
            />
            {t("googleRegister")}
          </button>

          <p className="text-sm text-center mt-6 text-text-secondary">
            {t("hasAccount")}{" "}
            <Link to="/login" className="text-primary font-semibold">
              {t("loginLink")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
