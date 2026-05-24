import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useLang } from "../context/LanguageContext";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    isCertified: false,
    hasJPMenu: false,
    sort: "newest",
  });
  const { t } = useLang();

  const q = searchParams.get("q") || "";

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (q) params.q = q;
    if (filters.isCertified) params.isCertified = true;
    if (filters.hasJPMenu) params.hasJPMenu = true;
    if (filters.sort === "rating") params.sort = "rating";

    api
      .get("/restaurants", { params })
      .then((res) => setRestaurants(res.data.restaurants || []))
      .catch(() => setRestaurants([]))
      .finally(() => setLoading(false));
  }, [q, filters]);

  const toggleFilter = (key) => setFilters((f) => ({ ...f, [key]: !f[key] }));

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar initialQuery={q} />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-[280px_1fr] gap-10">
          {/* Sidebar Filter */}
          <aside className="bg-bg-surface rounded-md p-6 shadow-sm h-fit sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">{t("filterTitle")}</h2>
              <button
                onClick={() =>
                  setFilters({
                    isCertified: false,
                    hasJPMenu: false,
                    sort: "newest",
                  })
                }
                className="text-primary text-sm"
              >
                {t("filterClear")}
              </button>
            </div>

            {/* 安心基準 */}
            <FilterGroup title={t("safetyStandard")}>
              <Checkbox
                label={t("certified")}
                checked={filters.isCertified}
                onChange={() => toggleFilter("isCertified")}
              />
              <Checkbox
                label={t("jpMenu")}
                checked={filters.hasJPMenu}
                onChange={() => toggleFilter("hasJPMenu")}
              />
              <Checkbox
                label="日本語でコミュニケーション可"
                checked={false}
                onChange={() => {}}
              />
            </FilterGroup>

            {/* カテゴリー */}
            <FilterGroup title={t("jpMenu")}>
              {["フォー (Phở)", "ブンチャー", "バインミー", "ベトナム定食"].map(
                (label) => (
                  <Checkbox
                    key={label}
                    label={label}
                    checked={false}
                    onChange={() => {}}
                  />
                ),
              )}
            </FilterGroup>

            {/* 用途 */}
            <FilterGroup title="用途">
              <Checkbox
                label="接待向け (個室あり)"
                checked={false}
                onChange={() => {}}
              />
              <Checkbox
                label="カジュアル・一人飯"
                checked={false}
                onChange={() => {}}
              />
            </FilterGroup>

            {/* 並び替え */}
            <FilterGroup title={t("sortBy")}>
              {[
                { value: "newest", label: t("recommended") },
                { value: "rating", label: t("highRating") },
                { value: "distance", label: t("nearest") },
              ].map(({ value, label }) => (
                <label
                  key={value}
                  className="flex items-center gap-3 mb-3 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="sort"
                    value={value}
                    checked={filters.sort === value}
                    onChange={() => setFilters((f) => ({ ...f, sort: value }))}
                    className="accent-primary"
                  />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </FilterGroup>

            <button className="btn-primary w-full py-2.5 text-sm mt-2">
              {t("applyFilter")}
            </button>
          </aside>

          {/* Results */}
          <main>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">
                {q ? `「${q}」${t("searchResult")}` : t("allStores")}{" "}
                <span className="text-text-secondary font-normal text-base">
                  ({restaurants.length}件)
                </span>
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-sm text-text-secondary">
                  {t("sortBy")}:
                </span>
                <select
                  className="border border-border-color rounded-sm px-3 py-2 text-sm outline-none font-sans bg-bg-surface"
                  value={filters.sort}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, sort: e.target.value }))
                  }
                >
                  <option value="newest">{t("recommended")}</option>
                  <option value="rating">{t("highRating")}</option>
                  <option value="distance">{t("nearest")}</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-20 text-text-secondary">
                <i className="fa-solid fa-spinner fa-spin text-3xl mb-3 block text-primary"></i>
                {t("loading")}
              </div>
            ) : restaurants.length === 0 ? (
              <div className="text-center py-20 text-text-secondary">
                <i className="fa-solid fa-magnifying-glass text-5xl mb-4 block opacity-30"></i>
                <p className="text-lg font-medium">{t("noResult")}</p>
                <p className="text-sm mt-2">{t("noResultSub")}</p>
              </div>
            ) : (
              <div className="space-y-6">
                {restaurants.map((r) => (
                  <HorizontalCard key={r._id} restaurant={r} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function HorizontalCard({ restaurant }) {
  return (
    <Link
      to={`/restaurant/${restaurant._id}`}
      className="card flex h-[240px] hover:-translate-y-1 block"
    >
      <div className="relative w-[320px] shrink-0">
        <img
          src={
            restaurant.images?.[0] ||
            "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80"
          }
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-text-secondary hover:text-primary shadow-sm transition-all">
          <i className="fa-regular fa-heart text-lg"></i>
        </button>
        {restaurant.isCertified && (
          <span className="absolute top-4 left-4 bg-white border border-accent-green text-accent-green text-xs font-semibold px-3 py-1 rounded-md">
            人気
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-semibold">
              {restaurant.nameJP || restaurant.name}
            </h3>
            <p className="text-text-secondary text-sm mt-1">
              <i className="fa-solid fa-location-dot mr-2"></i>
              {restaurant.address}
            </p>
          </div>
          <div className="bg-accent-gold text-white text-sm font-bold px-3 py-1 rounded flex items-center gap-1 shrink-0 ml-4">
            <i className="fa-solid fa-star"></i>{" "}
            {restaurant.avgRating?.toFixed(1) || "New"}
          </div>
        </div>

        <p className="text-text-secondary text-sm leading-relaxed my-3 line-clamp-2">
          {restaurant.descriptionJP || restaurant.description || "詳細情報なし"}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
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
          {restaurant.category?.map((c) => (
            <span
              key={c}
              className="bg-bg-main text-text-secondary text-xs font-semibold px-2 py-1 rounded-md"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

function FilterGroup({ title, children }) {
  return (
    <div className="mb-6 pb-6 border-b border-border-color last:border-0 last:mb-0 last:pb-0">
      <h3 className="font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}

function Checkbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-3 mb-3 cursor-pointer">
      <div
        onClick={onChange}
        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all cursor-pointer shrink-0
          ${checked ? "bg-primary border-primary" : "border-border-color bg-bg-main"}`}
      >
        {checked && (
          <i className="fa-solid fa-check text-white text-[10px]"></i>
        )}
      </div>
      <span className="text-sm">{label}</span>
    </label>
  );
}
