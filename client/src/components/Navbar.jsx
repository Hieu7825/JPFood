import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import useAuthStore from "../store/authStore";
import { toast } from "react-hot-toast";

export default function Navbar({ initialQuery = "" }) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const handleLogout = () => {
    logout();
    toast.success("ログアウトしました");
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${query}`);
  };

  return (
    <nav className="bg-bg-surface shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-[70px] gap-4">
        {/* Left — Logo + Links */}
        <div className="flex items-center gap-8 shrink-0">
          <Link
            to="/"
            className="text-2xl font-bold text-primary flex items-center gap-2"
          >
            <i className="fa-solid fa-bowl-rice"></i> JP Food
          </Link>
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="text-text-main font-medium text-[15px] hover:text-primary transition-colors whitespace-nowrap"
            >
              ホーム
            </Link>
            <Link
              to="/search"
              className="text-text-main font-medium text-[15px] hover:text-primary transition-colors whitespace-nowrap"
            >
              検索
            </Link>
            <Link
              to="/search?sort=rating"
              className="text-text-main font-medium text-[15px] hover:text-primary transition-colors whitespace-nowrap"
            >
              ランキング
            </Link>
            <Link
              to="/search"
              className="text-text-main font-medium text-[15px] hover:text-primary transition-colors whitespace-nowrap"
            >
              コラム
            </Link>
          </div>
        </div>

        {/* Center — Search Box */}
        <form
          onSubmit={handleSearch}
          className="flex items-center bg-bg-main rounded-full px-4 py-2 w-[300px] border border-transparent focus-within:border-primary focus-within:bg-bg-surface focus-within:shadow-[0_0_0_3px_rgba(218,41,28,0.1)] transition-all"
        >
          <i className="fa-solid fa-magnifying-glass text-text-secondary text-sm"></i>
          <input
            type="text"
            className="bg-transparent outline-none px-2 text-sm flex-1 font-sans"
            placeholder="エリア、料理名で検索..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        {/* Right — Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-text-main hover:bg-bg-main transition-all text-lg">
            <i className="fa-regular fa-heart"></i>
          </button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-text-main hover:bg-bg-main transition-all text-lg relative">
            <i className="fa-regular fa-bell"></i>
            {user && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
            )}
          </button>

          {user ? (
            <>
              {user.role === "store_owner" && (
                <Link
                  to="/store/dashboard"
                  className="btn-secondary px-4 py-2 text-sm whitespace-nowrap"
                >
                  店舗管理
                </Link>
              )}
              <span className="text-sm text-text-secondary whitespace-nowrap">
                {user.name}さん
              </span>
              <button
                onClick={handleLogout}
                className="btn-secondary px-4 py-2 text-sm whitespace-nowrap"
              >
                ログアウト
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn-secondary px-4 py-2 text-sm whitespace-nowrap"
              >
                ログイン
              </Link>
              <Link
                to="/register"
                className="btn-primary px-4 py-2 text-sm whitespace-nowrap"
              >
                新規登録
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
