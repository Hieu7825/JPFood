import { useLang } from "../context/LanguageContext";
import { ProfileSidebar } from "../components/ProfileSidebar";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function MyFavorites() {
  const { lang } = useLang();

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-[280px_1fr] gap-10">
          <ProfileSidebar active="favorites" />
          <main>
            <h2 className="text-2xl font-semibold mb-6">
              {lang === "ja" ? "❤️ お気に入りリスト" : "❤️ Danh sách yêu thích"}
            </h2>
            <div className="text-center py-20 text-text-secondary bg-bg-surface rounded-lg">
              <i className="fa-regular fa-heart text-5xl mb-4 block opacity-30"></i>
              <p className="text-lg">
                {lang === "ja"
                  ? "お気に入りがまだありません"
                  : "Chưa có nhà hàng yêu thích"}
              </p>
              <Link
                to="/search"
                className="btn-primary px-6 py-2 text-sm mt-4 inline-flex"
              >
                {lang === "ja" ? "レストランを探す" : "Tìm nhà hàng"}
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
