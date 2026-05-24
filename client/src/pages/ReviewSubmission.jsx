// client/src/pages/ReviewSubmission.jsx
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../api/axios";
import Navbar from "../components/Navbar";

const TAGS = [
  "日本人の口に合う",
  "清潔で安心",
  "接客が親切",
  "日本語メニューあり",
  "接待向き",
  "コスパが良い",
];

export default function ReviewSubmission() {
  const { restaurantId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggleTag = (tag) =>
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

  const isValid = rating >= 1 && comment.length >= 20 && comment.length <= 500;

  const handleSubmit = async () => {
    if (!isValid) return;
    setLoading(true);
    try {
      await api.post("/reviews", {
        restaurant: restaurantId,
        rating,
        comment,
        tags,
      });
      toast.success("レビューを投稿しました！");
      navigate(`/restaurant/${restaurantId}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "投稿に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main">
      <nav className="bg-bg-surface border-b border-border-color shadow-none sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-[70px]">
          <Link
            to="/"
            className="text-2xl font-bold text-primary flex items-center gap-2"
          >
            <i className="fa-solid fa-bowl-rice"></i> JP Food
          </Link>
          <span className="text-lg font-semibold">レビューを投稿する</span>
          <div className="w-32"></div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-[350px_1fr] gap-10">
          {/* Left Summary */}
          <aside>
            <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color sticky top-24">
              <img
                src="https://halotravel.vn/wp-content/uploads/2020/10/pho-bat-dan3-e1603927789230.jpg"
                alt="Restaurant"
                className="w-full h-[200px] object-cover rounded-md mb-6"
              />
              <h2 className="text-xl font-semibold mb-1">Phở Bát Đàn</h2>
              <p className="text-text-secondary text-sm mb-4">
                <i className="fa-solid fa-location-dot mr-1"></i>
                49 Bát Đàn, Hoan Kiem
              </p>
              <div className="flex items-center gap-2 text-sm text-text-secondary pt-4 border-t border-border-color">
                <i className="fa-solid fa-calendar-check text-primary"></i>
                2026年3月10日に来店しました
              </div>
            </div>
          </aside>

          {/* Form */}
          <main className="bg-bg-surface rounded-lg p-10 shadow-sm">
            {/* Star Rating */}
            <h3 className="text-lg font-semibold mb-2">
              お店の評価 <span className="text-primary">*</span>
            </h3>
            <p className="text-text-secondary text-sm mb-4">
              星をタップして評価を付けてください。
            </p>
            <div className="flex gap-2 mb-8">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onMouseEnter={() => setHovered(n)}
                  onMouseLeave={() => setHovered(0)}
                  onClick={() => setRating(n)}
                  className={`text-4xl transition-all ${
                    n <= (hovered || rating)
                      ? "text-accent-gold"
                      : "text-border-color"
                  }`}
                >
                  <i className="fa-solid fa-star"></i>
                </button>
              ))}
            </div>

            {/* Tags */}
            <h3 className="text-lg font-semibold mb-3">
              良かった点を選択（複数可）
            </h3>
            <div className="flex flex-wrap gap-3 mb-8">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-5 py-2.5 rounded-full border text-sm font-medium transition-all
                    ${
                      tags.includes(tag)
                        ? "bg-primary text-white border-primary shadow-[0_4px_12px_rgba(218,41,28,0.2)]"
                        : "bg-bg-surface text-text-main border-border-color hover:border-primary"
                    }`}
                >
                  {tags.includes(tag) && (
                    <i className="fa-solid fa-check mr-2"></i>
                  )}
                  {tag}
                </button>
              ))}
            </div>

            {/* Comment */}
            <h3 className="text-lg font-semibold mb-3">
              感想・レビュー <span className="text-primary">*</span>
            </h3>
            <textarea
              className="w-full h-[200px] px-4 py-4 border border-border-color rounded-md font-sans text-[15px] resize-y outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(218,41,28,0.1)] mb-1"
              placeholder="料理の味、店内の雰囲気、サービスなどについて具体的に教えてください..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <div
              className={`text-right text-xs mb-8 ${
                comment.length > 500
                  ? "text-red-500"
                  : comment.length < 20 && comment.length > 0
                    ? "text-orange-500"
                    : "text-text-secondary"
              }`}
            >
              {comment.length}/500文字
              {comment.length < 20 && comment.length > 0 && " (20文字以上必要)"}
            </div>

            {/* Photo Upload */}
            <h3 className="text-lg font-semibold mb-3">写真の追加（任意）</h3>
            <div className="border-2 border-dashed border-border-color rounded-md p-10 text-center bg-bg-main cursor-pointer hover:border-primary hover:bg-[rgba(218,41,28,0.02)] transition-all mb-8">
              <i className="fa-solid fa-cloud-arrow-up text-4xl text-text-secondary mb-4 block"></i>
              <h4 className="text-base font-medium mb-2">
                クリックまたはドラッグ＆ドロップで写真をアップロード
              </h4>
              <p className="text-text-secondary text-sm">
                JPG, PNG（最大 5MB）
              </p>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4">
              <button
                onClick={() => navigate(-1)}
                className="btn-secondary px-8 py-3.5"
              >
                キャンセル
              </button>
              <button
                onClick={handleSubmit}
                disabled={!isValid || loading}
                className="btn-primary px-12 py-3.5 text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                    投稿中...
                  </>
                ) : (
                  "レビューを投稿する"
                )}
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
