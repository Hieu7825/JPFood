// client/src/pages/store/StoreMenuEdit.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import useAuthStore from "../../store/authStore";
import { StoreSidebar } from "./StoreDashboard";

export default function StoreMenuEdit() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [saving, setSaving] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [info, setInfo] = useState({
    name: "",
    phone: "",
    address: "",
    description: "",
    descriptionJP: "",
  });

  const handleLogout = () => {
    logout();
    toast.success("ログアウトしました");
    navigate("/login");
  };

  useEffect(() => {
    api
      .get("/restaurants/my")
      .then((res) => {
        const r = res.data.restaurant;
        setRestaurant(r);
        setInfo({
          name: r.name || "",
          phone: r.phone || "",
          address: r.address || "",
          description: r.description || "",
          descriptionJP: r.descriptionJP || "",
        });
      })
      .catch(() => toast.error("店舗情報の取得に失敗しました"));

    api
      .get("/restaurants/my/menu")
      .then((res) => setMenuItems(res.data.menuItems || []))
      .catch(() => {});
  }, []);

  const handleTranslate = async () => {
    if (!info.description)
      return toast.error("ベトナム語の説明を入力してください");
    setTranslating(true);
    try {
      const res = await api.post("/ai/translate", { text: info.description });
      setInfo((f) => ({ ...f, descriptionJP: res.data.translated }));
      toast.success("AI翻訳が完了しました！");
    } catch {
      toast.error("翻訳に失敗しました");
    } finally {
      setTranslating(false);
    }
  };

  const handleSaveInfo = async () => {
    if (!restaurant) return;
    setSaving(true);
    try {
      await api.put(`/restaurants/${restaurant._id}`, info);
      toast.success("変更を保存しました！");
    } catch {
      toast.error("保存に失敗しました");
    } finally {
      setSaving(false);
    }
  };

  const handleAddItem = () => {
    setMenuItems((prev) => [
      ...prev,
      {
        _id: `new_${Date.now()}`,
        nameVN: "",
        nameJP: "",
        descVN: "",
        descJP: "",
        price: 0,
        spicyLevel: 0,
        isNew: true,
      },
    ]);
  };

  const handleItemChange = (id, field, value) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const handleDeleteItem = async (item) => {
    if (!item.isNew) {
      await api.delete(`/menu/${item._id}`);
    }
    setMenuItems((prev) => prev.filter((i) => i._id !== item._id));
    toast.success("削除しました");
  };

  const handleSaveMenu = async () => {
    setSaving(true);
    try {
      for (const item of menuItems) {
        if (item.isNew) {
          await api.post("/menu", { ...item, restaurant: restaurant._id });
        } else {
          await api.put(`/menu/${item._id}`, item);
        }
      }
      const res = await api.get("/restaurants/my/menu");
      setMenuItems(res.data.menuItems || []);
      toast.success("メニューを保存しました！");
    } catch {
      toast.error("保存に失敗しました");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <nav className="bg-bg-surface border-b border-border-color h-[70px] flex items-center px-10">
        <div className="flex items-center gap-2 flex-1">
          <i className="fa-solid fa-shop text-primary text-xl"></i>
          <span className="font-bold text-lg">
            店舗管理システム — {restaurant?.name || "..."}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-secondary">
            オーナー: {user?.name}
          </span>
          <button
            onClick={handleLogout}
            className="btn-secondary px-4 py-2 text-sm"
          >
            <i className="fa-solid fa-arrow-right-from-bracket mr-2"></i>
            ログアウト
          </button>
        </div>
      </nav>

      <div className="grid grid-cols-[260px_1fr] min-h-[calc(100vh-70px)]">
        <StoreSidebar active="menu" />

        <main className="p-10">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-bold">店舗とメニューの編集</h1>
              <p className="text-text-secondary mt-1">
                店舗情報とメニューを更新できます。
              </p>
            </div>
            <button
              onClick={handleSaveInfo}
              disabled={saving}
              className="btn-primary px-6 py-2.5 disabled:opacity-60"
            >
              <i className="fa-solid fa-floppy-disk mr-2"></i>
              {saving ? "保存中..." : "保存する"}
            </button>
          </div>

          {/* Basic Info */}
          <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color mb-8">
            <h2 className="text-xl font-semibold mb-6">基本情報</h2>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block font-semibold text-sm mb-2">
                  店舗名 <span className="text-primary">*</span>
                </label>
                <input
                  className="input-field"
                  value={info.name}
                  onChange={(e) => setInfo({ ...info, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block font-semibold text-sm mb-2">
                  電話番号
                </label>
                <input
                  className="input-field"
                  value={info.phone}
                  onChange={(e) => setInfo({ ...info, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block font-semibold text-sm mb-2">
                住所 <span className="text-primary">*</span>
              </label>
              <input
                className="input-field"
                value={info.address}
                onChange={(e) => setInfo({ ...info, address: e.target.value })}
              />
            </div>

            {/* AI Translation */}
            <div>
              <label className="block font-semibold text-sm mb-3">
                お店の紹介
              </label>
              <div className="bg-gradient-to-r from-[#f2f6fa] to-[#eef2f5] border border-[#dce4ec] rounded-md p-6">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-3 py-1 rounded-full text-xs font-semibold mb-4">
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                  AI 自動翻訳
                </div>

                <div className="grid grid-cols-[1fr_48px_1fr] gap-4 items-center">
                  <div>
                    <p className="text-xs text-text-secondary font-semibold mb-2">
                      Tiếng Việt
                    </p>
                    <textarea
                      className="input-field min-h-[120px] resize-y bg-white"
                      placeholder="ベトナム語の説明を入力..."
                      value={info.description}
                      onChange={(e) =>
                        setInfo({ ...info, description: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex justify-center">
                    <button
                      onClick={handleTranslate}
                      disabled={translating}
                      className="w-12 h-12 rounded-full bg-bg-surface border border-border-color flex items-center justify-center hover:border-primary transition-all disabled:opacity-60"
                    >
                      {translating ? (
                        <i className="fa-solid fa-spinner fa-spin text-primary"></i>
                      ) : (
                        <i className="fa-solid fa-language text-primary text-xl"></i>
                      )}
                    </button>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary font-semibold mb-2">
                      日本語（翻訳済み）
                    </p>
                    <textarea
                      className="input-field min-h-[120px] resize-y bg-white"
                      placeholder="AI翻訳結果がここに表示されます..."
                      value={info.descriptionJP}
                      onChange={(e) =>
                        setInfo({ ...info, descriptionJP: e.target.value })
                      }
                    />
                  </div>
                </div>

                {info.descriptionJP && (
                  <p className="text-xs text-text-secondary mt-3 text-right">
                    <i className="fa-solid fa-circle-check text-accent-green mr-1"></i>
                    AIが自然な日本語に翻訳しました
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Menu */}
          <div className="bg-bg-surface rounded-lg p-8 shadow-sm border border-border-color">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">メニュー管理</h2>
              <div className="flex gap-3">
                <button
                  onClick={handleAddItem}
                  className="btn-secondary px-4 py-2 text-sm border-primary text-primary"
                >
                  <i className="fa-solid fa-plus mr-2"></i>新規追加
                </button>
                <button
                  onClick={handleSaveMenu}
                  disabled={saving}
                  className="btn-primary px-4 py-2 text-sm disabled:opacity-60"
                >
                  {saving ? "保存中..." : "メニューを保存"}
                </button>
              </div>
            </div>

            {menuItems.length === 0 ? (
              <div className="text-center py-10 text-text-secondary">
                <i className="fa-solid fa-utensils text-4xl mb-3 block opacity-30"></i>
                <p>
                  メニューがまだありません。「新規追加」から追加してください。
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {menuItems.map((item) => (
                  <MenuItemRow
                    key={item._id}
                    item={item}
                    onChange={handleItemChange}
                    onDelete={handleDeleteItem}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function MenuItemRow({ item, onChange, onDelete }) {
  return (
    <div className="flex items-start gap-6 p-6 border border-border-color rounded-md hover:border-primary/30 transition-all">
      <div className="w-24 h-24 bg-bg-main rounded-sm flex items-center justify-center shrink-0 border border-border-color">
        {item.image ? (
          <img
            src={item.image}
            alt=""
            className="w-full h-full object-cover rounded-sm"
          />
        ) : (
          <i className="fa-solid fa-image text-2xl text-border-color"></i>
        )}
      </div>

      <div className="flex-1 space-y-3">
        <div className="grid grid-cols-[1fr_1fr_150px] gap-3">
          <div>
            <label className="text-xs text-text-secondary font-semibold mb-1 block">
              メニュー名（日本語）
            </label>
            <input
              className="input-field py-2.5 text-sm"
              value={item.nameJP}
              onChange={(e) => onChange(item._id, "nameJP", e.target.value)}
              placeholder="牛肉のフォー"
            />
          </div>
          <div>
            <label className="text-xs text-text-secondary font-semibold mb-1 block">
              メニュー名（ベトナム語）
            </label>
            <input
              className="input-field py-2.5 text-sm"
              value={item.nameVN}
              onChange={(e) => onChange(item._id, "nameVN", e.target.value)}
              placeholder="Phở Bò"
            />
          </div>
          <div>
            <label className="text-xs text-text-secondary font-semibold mb-1 block">
              価格 (VND)
            </label>
            <input
              type="number"
              className="input-field py-2.5 text-sm"
              value={item.price}
              onChange={(e) =>
                onChange(item._id, "price", Number(e.target.value))
              }
              placeholder="60000"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-text-secondary font-semibold mb-1 block">
            説明（日本語）
          </label>
          <input
            className="input-field py-2.5 text-sm"
            value={item.descJP}
            onChange={(e) => onChange(item._id, "descJP", e.target.value)}
            placeholder="料理の説明を日本語で入力..."
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-text-secondary font-semibold">
            辛さ:
          </span>
          {[0, 1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => onChange(item._id, "spicyLevel", n)}
              className={`text-lg transition-all ${
                n === 0
                  ? "text-xs text-text-secondary border border-border-color rounded px-2 py-0.5 hover:border-primary"
                  : item.spicyLevel >= n
                    ? "text-primary"
                    : "text-border-color"
              }`}
            >
              {n === 0 ? "なし" : <i className="fa-solid fa-pepper-hot"></i>}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => onDelete(item)}
        className="w-10 h-10 rounded-full hover:bg-red-50 flex items-center justify-center text-red-400 hover:text-red-600 transition-all shrink-0"
      >
        <i className="fa-solid fa-trash"></i>
      </button>
    </div>
  );
}
