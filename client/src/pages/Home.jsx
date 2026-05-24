import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useLang } from "../context/LanguageContext";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { t } = useLang();

  useEffect(() => {
    api.get("/restaurants").then((res) => setRestaurants(res.data.restaurants));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${searchQuery}`);
  };

  const categories = [
    { icon: "fa-bowl-food", label: "フォー (Phở)", q: "フォー" },
    { icon: "fa-fire-burner", label: "ブンチャー", q: "ブンチャー" },
    { icon: "fa-leaf", label: "生春巻き", q: "生春巻き" },
    { icon: "fa-utensils", label: "ベトナム定食", q: "定食" },
    { icon: "fa-fish-fins", label: "海鮮料理", q: "海鮮" },
    { icon: "fa-ellipsis", label: "すべて見る", q: "" },
  ];

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-bg-surface to-[#fff0f0] py-16">
        <div className="max-w-6xl mx-auto px-6 flex items-center gap-16">
          <div className="flex-1 animate-fade-in">
            <h1 className="text-5xl font-bold leading-tight mb-6 text-text-main">
              {t("heroTitle")}
              <br />
              <span className="text-primary">{t("heroTitle2")}</span>
            </h1>
            <p className="text-lg text-text-secondary mb-8 max-w-lg">
              {t("heroSubtitle")}
            </p>

            <form
              onSubmit={handleSearch}
              className="bg-bg-surface rounded-full shadow-md flex items-center p-3 max-w-xl"
            >
              <i className="fa-solid fa-location-dot text-text-secondary text-xl ml-3 mr-1"></i>
              <input
                type="text"
                className="flex-1 px-4 py-2 text-base outline-none bg-transparent font-sans"
                placeholder="ハノイ, フォー, 接待..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="btn-primary px-8 py-3">
                {t("searchBtn")}
              </button>
            </form>

            <div className="flex items-center gap-2 mt-4 text-sm text-text-secondary flex-wrap">
              <span>{t("popularTags")}</span>
              {["フォー", "ホーアンキエム周辺", "接待向き"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => navigate(`/search?q=${tag}`)}
                  className="bg-bg-main px-3 py-1 rounded-md text-xs font-semibold hover:bg-border-color transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 relative">
            <img
              src="https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1200&q=80"
              alt="Vietnamese Food"
              className="w-full rounded-lg shadow-lg h-[400px] object-cover"
            />
            <div className="absolute bottom-[-20px] left-[-20px] bg-bg-surface rounded-md shadow-md p-4 flex items-center gap-3">
              <div className="bg-accent-gold text-white px-3 py-1 rounded text-sm font-bold flex items-center gap-1">
                <i className="fa-solid fa-star"></i> 4.8
              </div>
              <div>
                <div className="font-semibold text-sm">安心の口コミ</div>
                <div className="text-xs text-text-secondary">
                  日本人ユーザー500+人
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-semibold">{t("categoryTitle")}</h2>
            <p className="text-text-secondary mt-1">{t("categorySub")}</p>
          </div>
        </div>
        <div className="flex justify-between">
          {categories.map(({ icon, label, q }) => (
            <button
              key={label}
              onClick={() => navigate(`/search?q=${q}`)}
              className="flex flex-col items-center gap-4 w-28 group"
            >
              <div className="w-20 h-20 rounded-full bg-bg-surface flex items-center justify-center text-3xl text-primary shadow-sm transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-md group-hover:bg-primary group-hover:text-white">
                <i className={`fa-solid ${icon}`}></i>
              </div>
              <span className="font-medium text-[15px] text-center">
                {label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="bg-bg-surface py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-semibold">{t("recommendTitle")}</h2>
              <p className="text-text-secondary mt-1">{t("recommendSub")}</p>
            </div>
            <Link to="/search" className="btn-secondary px-5 py-2 text-sm">
              {t("viewMore")}
            </Link>
          </div>

          {restaurants.length === 0 ? (
            <div className="text-center py-16 text-text-secondary">
              <i className="fa-solid fa-bowl-rice text-5xl mb-4 block opacity-30"></i>
              <p>レストランデータがまだありません</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-6">
              {restaurants.slice(0, 4).map((r) => (
                <RestaurantCard key={r._id} restaurant={r} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg-surface border-t border-border-color py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <p className="text-text-secondary text-sm">
            © 2026 JP Food. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["利用規約", "プライバシーポリシー", "お問い合わせ"].map(
              (label) => (
                <a
                  key={label}
                  href="#"
                  className="text-text-secondary text-sm hover:text-primary transition-colors"
                >
                  {label}
                </a>
              ),
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurant/${restaurant._id}`} className="card block">
      <div className="relative">
        <img
          src={
            restaurant.images?.[0] ||
            "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80"
          }
          alt={restaurant.name}
          className="h-[200px] w-full object-cover"
        />
        {restaurant.isCertified && (
          <span className="absolute top-3 left-3 bg-white border border-accent-green text-accent-green text-xs font-semibold px-2 py-1 rounded-md">
            人気
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-[17px]">
            {restaurant.nameJP || restaurant.name}
          </h3>
          <div className="bg-accent-gold text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shrink-0">
            <i className="fa-solid fa-star"></i>{" "}
            {restaurant.avgRating?.toFixed(1) || "New"}
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-3 flex items-center gap-1">
          <i className="fa-solid fa-location-dot"></i> {restaurant.address}
        </p>
        <div className="flex flex-wrap gap-1 mt-auto">
          {restaurant.isCertified && (
            <span className="bg-white border border-accent-green text-accent-green text-xs font-semibold px-2 py-1 rounded-md">
              <i className="fa-solid fa-check-circle mr-1"></i>衛生認証
            </span>
          )}
          {restaurant.hasJPMenu && (
            <span className="bg-bg-main text-text-secondary text-xs font-semibold px-2 py-1 rounded-md">
              日本語メニューあり
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
