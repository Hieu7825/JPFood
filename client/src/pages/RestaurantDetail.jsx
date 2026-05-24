import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useLang } from "../context/LanguageContext";

export default function RestaurantDetail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLang();

  useEffect(() => {
    Promise.all([
      api.get(`/restaurants/${id}`),
      api.get(`/restaurants/${id}/menu`),
    ])
      .then(([rRes, mRes]) => {
        setRestaurant(rRes.data.restaurant);
        setMenuItems(mRes.data.menuItems || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen bg-bg-main flex items-center justify-center">
        <i className="fa-solid fa-spinner fa-spin text-4xl text-primary"></i>
      </div>
    );

  if (!restaurant)
    return (
      <div className="min-h-screen bg-bg-main flex items-center justify-center text-text-secondary">
        レストランが見つかりません
      </div>
    );

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />

      {/* Gallery */}
      <div className="max-w-6xl mx-auto px-6 mt-6">
        <div className="grid grid-cols-[2fr_1fr] gap-3 h-[480px] rounded-lg overflow-hidden">
          <img
            src={
              restaurant.images?.[0] ||
              "https://images.unsplash.com/photo-1555126634-323283e090fa?w=1200&q=80"
            }
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="grid grid-rows-2 gap-3 h-full">
            <img
              src={
                restaurant.images?.[1] ||
                "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80"
              }
              alt=""
              className="w-full h-full object-cover"
            />
            <img
              src={
                restaurant.images?.[2] ||
                "https://images.unsplash.com/photo-1582878826629-29b7ad1cb431?w=600&q=80"
              }
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-10 mb-10">
        <div className="grid grid-cols-[1fr_380px] gap-16">
          {/* Left */}
          <div>
            {/* Header */}
            <div className="pb-10 mb-10 border-b border-border-color">
              <div className="flex justify-between items-center mb-3">
                <h1 className="text-3xl font-bold">
                  {restaurant.nameJP || restaurant.name}
                </h1>
                <div className="bg-accent-gold text-white text-lg font-bold px-4 py-2 rounded-lg flex items-center gap-2">
                  <i className="fa-solid fa-star"></i>{" "}
                  {restaurant.avgRating?.toFixed(1) || "New"}
                </div>
              </div>

              <p className="text-text-secondary text-lg mb-4">
                <i className="fa-solid fa-location-dot mr-2"></i>
                {restaurant.address}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {restaurant.isCertified && (
                  <span className="bg-white border border-accent-green text-accent-green text-sm font-semibold px-3 py-1.5 rounded-md">
                    <i className="fa-solid fa-check-circle mr-1"></i>
                    {t("bystandards")}
                  </span>
                )}
                {restaurant.hasJPMenu && (
                  <span className="bg-bg-main text-text-secondary text-sm font-semibold px-3 py-1.5 rounded-md">
                    {t("jpMenuBadge")}
                  </span>
                )}
                {restaurant.hasJPStaff && (
                  <span className="bg-bg-main text-text-secondary text-sm font-semibold px-3 py-1.5 rounded-md">
                    {t("jpStaff")}
                  </span>
                )}
                <span className="bg-bg-main text-text-secondary text-sm font-semibold px-3 py-1.5 rounded-md">
                  {t("cashOnly")}
                </span>
              </div>

              {/* Quick info */}
              <div className="flex gap-8 bg-[#fafafa] p-6 rounded-md">
                {[
                  {
                    icon: "fa-clock",
                    label: t("openHours"),
                    value: restaurant.openHours || "06:00 - 21:00",
                  },
                  {
                    icon: "fa-phone",
                    label: t("phone"),
                    value: restaurant.phone || "-",
                  },
                  {
                    icon: "fa-yen-sign",
                    label: t("budget"),
                    value: restaurant.priceRange || "-",
                  },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <i className={`fa-solid ${icon} text-primary`}></i>
                    </div>
                    <div>
                      <div className="text-xs text-text-secondary">{label}</div>
                      <div className="font-semibold text-sm">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Menu */}
            <div className="pb-10 mb-10 border-b border-border-color">
              <h2 className="text-2xl font-semibold mb-6">
                {t("recommended_menu")}
              </h2>
              {menuItems.length === 0 ? (
                <p className="text-text-secondary">{t("noMenu")}</p>
              ) : (
                menuItems.map((item) => (
                  <div
                    key={item._id}
                    className="flex justify-between items-start py-6 border-b border-dashed border-border-color last:border-0"
                  >
                    <div className="max-w-[60%]">
                      <h3 className="text-lg font-semibold">
                        {item.nameJP || item.nameVN}
                      </h3>
                      <p className="text-text-secondary text-sm mt-1 leading-relaxed">
                        {item.descJP || item.descVN}
                      </p>
                      <div className="flex items-center gap-1 mt-2">
                        <span className="text-xs text-text-secondary mr-1">
                          {t("spicy")}:
                        </span>
                        {[1, 2, 3].map((n) => (
                          <i
                            key={n}
                            className={`fa-solid fa-pepper-hot text-sm ${
                              n <= item.spicyLevel
                                ? "text-primary"
                                : "text-border-color"
                            }`}
                          ></i>
                        ))}
                      </div>
                    </div>
                    <div className="font-bold text-xl">
                      {item.price?.toLocaleString()} VND
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Reviews */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">
                  {t("reviews")}{" "}
                  <span className="text-base font-normal text-text-secondary">
                    ({t("jpReviews")} {restaurant.reviewCount || 0}件)
                  </span>
                </h2>
              </div>
              <p className="text-text-secondary">
                レビュー機能は近日公開予定です
              </p>
              <button className="btn-secondary w-full py-4 text-base mt-6">
                {t("readAllReviews")}
              </button>
            </div>
          </div>

          {/* Right — Booking Widget + Map */}
          <aside>
            <div className="sticky top-24">
              {/* Booking Widget */}
              <div className="bg-bg-surface rounded-md shadow-lg p-8 border border-border-color mb-6">
                <h3 className="text-2xl font-semibold mb-1">{t("bookNow")}</h3>
                <p className="text-text-secondary text-sm mb-6">
                  {t("bookSub")}
                </p>

                <div className="bg-bg-main rounded-sm p-4 mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">{t("omakase")}</span>
                    <span className="font-semibold">500,000VND〜</span>
                  </div>
                  <ul className="text-sm text-text-secondary list-disc pl-4 space-y-1">
                    <li>前菜盛り合わせ</li>
                    <li>伝統フォー</li>
                    <li>デザート</li>
                    <li className="text-primary font-semibold">
                      ※接待に最適な飲み物込みコース
                    </li>
                  </ul>
                </div>

                <Link
                  to={`/booking/${restaurant._id}`}
                  className="btn-primary w-full py-4 text-base shadow-[0_8px_20px_rgba(218,41,28,0.3)] flex items-center justify-center"
                >
                  {t("proceedBook")}
                </Link>
                <p className="text-xs text-center text-text-secondary mt-3 leading-relaxed">
                  {t("bookNote")}
                </p>
              </div>

              {/* Google Map */}
              <div className="rounded-md overflow-hidden border border-border-color">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80"
                  className="w-full h-[200px] object-cover"
                  alt="Map"
                />
                <div className="p-4 bg-bg-surface">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address || "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-80 transition-all"
                  >
                    <i className="fa-solid fa-map-location-dot"></i>
                    {t("openGMaps")}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-bg-surface border-t border-border-color py-8">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <p className="text-text-secondary text-sm">
            © 2026 JP Food. All rights reserved.
          </p>
          <a
            href="#"
            className="text-text-secondary text-sm hover:text-primary transition-colors"
          >
            トップへ戻る
          </a>
        </div>
      </footer>
    </div>
  );
}
