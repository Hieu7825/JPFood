import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useLang } from "../context/LanguageContext";

const TIMES = [
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];

export default function BookingForm() {
  const { restaurantId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { t } = useLang();

  const today = new Date();
  const dates = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d;
  });

  const [form, setForm] = useState({
    date: dates[1].toISOString().split("T")[0],
    time: "19:00",
    partySize: 2,
    courseType: "omakase",
    note: "",
  });

  const dayLabels = [
    t("日"),
    t("月"),
    t("火"),
    t("水"),
    t("木"),
    t("金"),
    t("土"),
  ];

  const handleSubmit = async () => {
    if (!form.date || !form.time || !form.partySize || !form.courseType) {
      return toast.error("全ての必須項目を選択してください");
    }
    setLoading(true);
    try {
      await api.post("/bookings", { restaurant: restaurantId, ...form });
      toast.success("予約リクエストを送信しました！");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "予約に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid grid-cols-[1fr_380px] gap-16">
          {/* Form */}
          <div className="bg-bg-surface rounded-lg p-10 shadow-sm">
            {/* Date */}
            <div className="mb-10">
              <label className="block font-semibold text-base mb-4">
                {t("selectDate")} <span className="text-primary">*</span>
              </label>
              <div className="grid grid-cols-5 gap-3">
                {dates.map((d, i) => {
                  const val = d.toISOString().split("T")[0];
                  const isActive = form.date === val;
                  return (
                    <button
                      key={i}
                      onClick={() => setForm({ ...form, date: val })}
                      className={`p-4 rounded-md border flex flex-col items-center gap-1 transition-all
                        ${
                          isActive
                            ? "bg-primary text-white border-primary shadow-[0_4px_12px_rgba(218,41,28,0.2)]"
                            : "bg-bg-surface border-border-color hover:border-primary"
                        }`}
                    >
                      <span className="text-xs opacity-80">
                        {i === 0
                          ? t("today")
                          : i === 1
                            ? t("tomorrow")
                            : dayLabels[d.getDay()]}
                      </span>
                      <span className="text-2xl font-bold">{d.getDate()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time */}
            <div className="mb-10">
              <label className="block font-semibold text-base mb-4">
                {t("selectTime")} <span className="text-primary">*</span>
              </label>
              <div className="grid grid-cols-4 gap-4">
                {TIMES.map((time) => (
                  <button
                    key={time}
                    onClick={() => setForm({ ...form, time })}
                    className={`py-3.5 text-center rounded-sm border font-medium transition-all
                      ${
                        form.time === time
                          ? "bg-primary text-white border-primary shadow-[0_4px_12px_rgba(218,41,28,0.2)]"
                          : "bg-bg-surface border-border-color hover:border-primary hover:text-primary"
                      }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Party Size */}
            <div className="mb-10">
              <label className="block font-semibold text-base mb-4">
                {t("partySize")} <span className="text-primary">*</span>
              </label>
              <div className="inline-flex items-center border border-border-color rounded-md p-2 gap-2">
                <button
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      partySize: Math.max(1, f.partySize - 1),
                    }))
                  }
                  className="w-10 h-10 rounded-lg bg-bg-main flex items-center justify-center hover:bg-border-color transition-all"
                >
                  <i className="fa-solid fa-minus"></i>
                </button>
                <span className="w-16 text-center font-semibold text-xl">
                  {form.partySize}名
                </span>
                <button
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      partySize: Math.min(20, f.partySize + 1),
                    }))
                  }
                  className="w-10 h-10 rounded-lg bg-bg-main flex items-center justify-center hover:bg-border-color transition-all"
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
            </div>

            {/* Course */}
            <div className="mb-10">
              <label className="block font-semibold text-base mb-4">
                {t("selectOnly")} <span className="text-primary">*</span>
              </label>
              {[
                {
                  value: "omakase",
                  title: t("omakaseCourse"),
                  desc: t("omakaseDesc"),
                  price: "500,000 VND / 人",
                },
                {
                  value: "seat_only",
                  title: t("seatOnly"),
                  desc: t("seatOnlyDesc"),
                  price: null,
                },
              ].map(({ value, title, desc, price }) => (
                <div
                  key={value}
                  onClick={() => setForm({ ...form, courseType: value })}
                  className={`flex items-start gap-4 p-6 rounded-md border-2 mb-4 cursor-pointer transition-all
                    ${
                      form.courseType === value
                        ? "border-primary bg-[rgba(218,41,28,0.02)]"
                        : "border-border-color hover:border-[#f7a6a0]"
                    }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0
                    ${form.courseType === value ? "border-primary" : "border-border-color"}`}
                  >
                    {form.courseType === value && (
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                    )}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">{title}</h4>
                    <p className="text-text-secondary text-sm leading-relaxed mb-2">
                      {desc}
                    </p>
                    {price && (
                      <span className="font-bold text-primary text-lg">
                        {price}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Note */}
            <div>
              <label className="block font-semibold text-base mb-4">
                {t("specialRequest")}
              </label>
              <textarea
                className="input-field min-h-[120px] resize-y rounded-md"
                placeholder="アレルギー、サプライズのご要望、領収書などについてご記入ください..."
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
              />
            </div>
          </div>

          {/* Summary */}
          <div className="sticky top-24 h-fit">
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
              <h3 className="text-2xl font-semibold pb-4 mb-6 border-b border-border-color">
                {t("reservationNote")}
              </h3>

              <div className="space-y-4 mb-6">
                {[
                  {
                    icon: "fa-calendar",
                    label: t("selectDate"),
                    value: `${form.date} ${form.time}`,
                  },
                  {
                    icon: "fa-users",
                    label: t("partySize"),
                    value: `${form.partySize}名様`,
                  },
                  {
                    icon: "fa-utensils",
                    label: t("selectOnly"),
                    value:
                      form.courseType === "omakase"
                        ? t("omakase")
                        : t("seatOnly"),
                  },
                ].map(({ icon, label, value }) => (
                  <div
                    key={label}
                    className="flex justify-between items-center"
                  >
                    <span className="text-text-secondary flex items-center gap-2">
                      <i className={`fa-solid ${icon} w-5`}></i> {label}
                    </span>
                    <span className="font-semibold">{value}</span>
                  </div>
                ))}
              </div>

              {form.courseType === "omakase" && (
                <div className="border-t-2 border-dashed border-border-color pt-6 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">
                      {t("totalEst")}
                    </span>
                    <span className="text-2xl font-bold text-primary">
                      {(500000 * form.partySize).toLocaleString()} VND
                    </span>
                  </div>
                  <p className="text-xs text-right text-text-secondary mt-1">
                    (約{" "}
                    {((500000 * form.partySize) / 165)
                      .toFixed(0)
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}{" "}
                    JPY)
                  </p>
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="btn-primary w-full py-4 text-lg shadow-[0_8px_20px_rgba(218,41,28,0.3)] disabled:opacity-60"
              >
                {loading ? t("sending") : t("sendRequest")}
              </button>
              <p className="text-xs text-center text-text-secondary mt-3 leading-relaxed">
                {t("bookingNote")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
