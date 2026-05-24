// client/src/pages/CouponList.jsx
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { ProfileSidebar } from "../components/ProfileSidebar";
import { useLang } from "../context/LanguageContext";

export default function CouponList() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/coupons/my")
      .then((res) => setCoupons(res.data.coupons || []))
      .catch(() => setCoupons([]))
      .finally(() => setLoading(false));
  }, []);

  const handleUse = async (id) => {
    try {
      await api.post(`/coupons/${id}/use`);
      toast.success("クーポンを使用しました！");
      setCoupons((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "使用に失敗しました");
    }
  };

  const isExpired = (date) => new Date(date) < new Date();

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-[280px_1fr] gap-10">
          <ProfileSidebar active="coupons" />

          <main>
            <h2 className="text-2xl font-semibold mb-6">🎟 マイクーポン</h2>

            {loading ? (
              <div className="text-center py-20">
                <i className="fa-solid fa-spinner fa-spin text-3xl text-primary"></i>
              </div>
            ) : coupons.length === 0 ? (
              <div className="text-center py-20 text-text-secondary">
                <i className="fa-solid fa-ticket text-5xl mb-4 block opacity-30"></i>
                <p className="text-lg">クーポンがありません</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-6">
                {coupons.map((c) => {
                  const expired = isExpired(c.expiresAt);
                  return (
                    <div
                      key={c._id}
                      className={`flex bg-bg-surface rounded-md shadow-md border border-border-color overflow-hidden relative
                        ${expired ? "opacity-60" : ""}`}
                    >
                      {/* Dashed separator */}
                      <div
                        className="absolute top-0 left-[160px] bottom-0 w-px"
                        style={{
                          backgroundImage:
                            "linear-gradient(to bottom, #E5E5EA 50%, transparent 50%)",
                          backgroundSize: "100% 12px",
                        }}
                      ></div>

                      {/* Left */}
                      <div className="w-[160px] bg-gradient-to-br from-primary to-primary-dark p-6 flex flex-col items-center justify-center text-white text-center shrink-0">
                        <i
                          className={`fa-solid ${c.type === "free_item" ? "fa-gift" : "fa-tag"} text-3xl mb-3 opacity-80`}
                        ></i>
                        <div className="text-3xl font-bold leading-tight">
                          {c.type === "percent" ? `${c.value}%` : c.value}
                          {c.type === "percent" && <br />}
                          {c.type === "percent" ? "OFF" : c.unit || "無料"}
                        </div>
                      </div>

                      {/* Right */}
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="text-xs font-semibold text-text-secondary mb-1">
                          <i className="fa-solid fa-shop mr-1"></i>
                          {c.restaurant?.nameJP || c.restaurant?.name}
                        </div>
                        <h3 className="text-lg font-bold text-text-main mb-3">
                          {c.title}
                        </h3>
                        <div
                          className={`text-xs font-medium px-2 py-1 rounded inline-block mb-4 ${
                            expired
                              ? "bg-gray-100 text-gray-500"
                              : "bg-red-50 text-primary"
                          }`}
                        >
                          <i className="fa-regular fa-clock mr-1"></i>
                          有効期限:{" "}
                          {new Date(c.expiresAt).toLocaleDateString("ja-JP")}
                          {expired && " (期限切れ)"}
                        </div>
                        {!expired ? (
                          <button
                            onClick={() => handleUse(c._id)}
                            className="btn-secondary mt-auto border-primary text-primary text-sm py-2"
                          >
                            クーポンを使う
                          </button>
                        ) : (
                          <div className="mt-auto text-center text-sm text-text-secondary py-2 border border-border-color rounded-full">
                            使用不可
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
