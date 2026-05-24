// client/src/pages/NotFound.jsx
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center">
      <div className="text-center">
        <i className="fa-solid fa-bowl-rice text-8xl text-primary/20 mb-6 block"></i>
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-xl text-text-secondary mb-8">
          ページが見つかりません
        </p>
        <Link to="/" className="btn-primary px-8 py-3 text-base">
          ホームへ戻る
        </Link>
      </div>
    </div>
  );
}
