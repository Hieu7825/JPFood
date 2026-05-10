import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../api/axios";
import useAuthStore from "../store/authStore";

export default function Login() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    {
      /* ← bỏ (e) */
    }
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      setAuth(data.user, data.token);
      toast.success("ログイン成功！");
      if (data.user.role === "admin") navigate("/admin");
      else if (data.user.role === "store_owner") navigate("/store/dashboard");
      else navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "ログインに失敗しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-main to-[#fff0f0] flex items-center justify-center p-5">
      <div className="w-full max-w-[440px]">
        <div className="bg-bg-surface rounded-lg p-12 shadow-[0_20px_40px_rgba(0,0,0,0.08)] text-center">
          {/* Logo */}
          <div className="mb-8">
            <i className="fa-solid fa-bowl-rice text-5xl text-primary mb-4 block"></i>
            <h1 className="text-3xl font-bold text-text-main font-sans">
              JP Food
            </h1>
            <p className="text-text-secondary mt-1">
              ハノイの最高のベトナム料理へ
            </p>
          </div>

          {/* Xóa thẻ <form> đi, thay bằng <div> */}
          <div className="text-left">
            <div className="mb-6">
              <label className="block font-semibold text-sm text-text-main mb-2">
                メールアドレス
              </label>
              <input
                type="email"
                className="input-field"
                placeholder="example@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="mb-8">
              <div className="flex justify-between mb-2">
                <label className="font-semibold text-sm text-text-main">
                  パスワード
                </label>
                <Link to="/forgot-password" className="text-primary text-sm">
                  お忘れですか？
                </Link>
              </div>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            {/* Đổi type="submit" thành type="button" và dùng onClick */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="btn-primary w-full py-4 text-base mb-4 disabled:opacity-60"
            >
              {loading ? "ログイン中..." : "ログイン"}
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-8 text-text-secondary text-sm">
            <div className="flex-1 border-b border-border-color"></div>
            <span className="mx-4">または他の方法でログイン</span>
            <div className="flex-1 border-b border-border-color"></div>
          </div>

          {/* Google */}
          <button className="w-full flex items-center justify-center gap-3 py-3.5 rounded-full bg-bg-surface border border-border-color font-semibold hover:bg-bg-main transition-all mb-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
              className="w-5 h-5"
              alt="Google"
            />
            Google でログイン
          </button>

          <p className="text-sm text-center mt-6 text-text-secondary">
            アカウントをお持ちでない場合は{" "}
            <Link to="/register" className="text-primary font-semibold">
              新規登録
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
