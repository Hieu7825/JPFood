require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Restaurant = require("./models/Restaurant");
const MenuItem = require("./models/MenuItem");

const seed = async () => {
  await connectDB();

  // Xóa data cũ
  await User.deleteMany();
  await Restaurant.deleteMany();
  await MenuItem.deleteMany();
  console.log("🗑  Cleared old data");

  // ── Users ──────────────────────────────────────────
  const admin = new User({
    name: "Admin JP Food",
    email: "admin@jpfood.com",
    password: "admin123",
    role: "admin",
  });
  await admin.save();

  const owner = new User({
    name: "Nguyễn Văn A",
    email: "owner@jpfood.com",
    password: "owner123",
    role: "store_owner",
  });
  await owner.save();

  const user = new User({
    name: "Tanaka Masato",
    email: "tanaka@gmail.com",
    password: "user123",
    role: "user",
  });
  await user.save();

  console.log("✅ Users created");

  // ── Restaurants ────────────────────────────────────
  const r1 = await Restaurant.create({
    owner: owner._id,
    name: "Phở Bát Đàn",
    nameJP: "フォー・バッダン",
    address: "49 Bát Đàn, Cửa Đông, Hoàn Kiếm, Hà Nội",
    phone: "+84 24 3824 3250",
    description:
      "Quán phở gia truyền lâu đời bậc nhất Hà Nội. Nước dùng thanh ngọt, thịt bò mềm.",
    descriptionJP:
      "ハノイで最も歴史のある伝統的なフォーの店。クリアで甘みのあるスープと柔らかい牛肉が特徴です。日本人のお客様にも非常に人気です。",
    images: [
      "https://halotravel.vn/wp-content/uploads/2020/10/pho-bat-dan3-e1603927789230.jpg",
      "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80",
      "https://images.unsplash.com/photo-1582878826629-29b7ad1cb431?w=600&q=80",
    ],
    openHours: "06:00 - 10:00, 18:00 - 20:30",
    priceRange: "約 300 - 500 JPY",
    category: ["フォー"],
    tags: ["一人飯", "出張"],
    isCertified: true,
    hasJPMenu: true,
    hasJPStaff: true,
    status: "approved",
    avgRating: 4.8,
    reviewCount: 124,
  });

  const r2 = await Restaurant.create({
    owner: owner._id,
    name: "Bun Cha Huong Lien",
    nameJP: "ブンチャー・フオンリエン",
    address: "24 Lê Văn Hưu, Hai Bà Trưng, Hà Nội",
    phone: "+84 24 3943 4106",
    description:
      "Quán bún chả nổi tiếng nhất Hà Nội, được cựu Tổng thống Obama ghé thăm.",
    descriptionJP:
      "ハノイで最も有名なブンチャーの店。オバマ元大統領も訪れた名店です。炭火焼きのパティとつけ汁の組み合わせが絶品。",
    images: [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/94/e6/99/caption.jpg?w=900&h=500&s=1",
      "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80",
    ],
    openHours: "08:00 - 20:00",
    priceRange: "約 400 - 600 JPY",
    category: ["ブンチャー"],
    tags: ["接待向き", "観光"],
    isCertified: true,
    hasJPMenu: false,
    hasJPStaff: false,
    status: "approved",
    avgRating: 4.6,
    reviewCount: 89,
  });

  const r3 = await Restaurant.create({
    owner: owner._id,
    name: "Quan An Ngon",
    nameJP: "クアン・アン・ゴン",
    address: "18 Phan Bội Châu, Hoàn Kiếm, Hà Nội",
    phone: "+84 24 3942 8162",
    description:
      "Nhà hàng ẩm thực Việt Nam đa dạng, phù hợp cho tiếp khách và nhóm đông.",
    descriptionJP:
      "多彩なベトナム料理が楽しめるレストラン。接待や大人数でのご利用に最適。個室完備で日本人ビジネスマンに大人気。",
    images: [
      "https://assets.unileversolutions.com/recipes-v2/246691.jpg",
      "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80",
    ],
    openHours: "10:00 - 22:00",
    priceRange: "約 800 - 2,000 JPY",
    category: ["ベトナム定食"],
    tags: ["接待向き", "個室あり", "大人数OK"],
    isCertified: false,
    hasJPMenu: true,
    hasJPStaff: true,
    status: "approved",
    avgRating: 4.5,
    reviewCount: 67,
  });

  const r4 = await Restaurant.create({
    owner: owner._id,
    name: "Bánh Mì 25",
    nameJP: "バインミー25",
    address: "25 Hàng Cá, Hoàn Kiếm, Hà Nội",
    phone: "+84 98 123 4567",
    description: "Tiệm bánh mì nổi tiếng với nhân phong phú, giá bình dân.",
    descriptionJP:
      "具材豊富で手頃な価格のバインミー専門店。テイクアウトに最適。地元民にも観光客にも人気の名店。",
    images: [
      "https://vcdn1-dulich.vnecdn.net/2025/10/21/z7139679302136c1f0d8c2350d7a32-3891-3736-1761024873.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=M-gTCg0TJjuQoUz8RDDOpg",
    ],
    openHours: "06:00 - 18:00",
    priceRange: "約 100 - 200 JPY",
    category: ["バインミー"],
    tags: ["テイクアウト", "一人飯"],
    isCertified: true,
    hasJPMenu: false,
    hasJPStaff: false,
    status: "approved",
    avgRating: 4.7,
    reviewCount: 203,
  });

  console.log("✅ Restaurants created");

  // ── Menu Items ─────────────────────────────────────
  await MenuItem.insertMany([
    // Phở Bát Đàn
    {
      restaurant: r1._id,
      nameVN: "Phở Tái Nạm",
      nameJP: "牛肉のフォー・ハーフ＆ハーフ",
      descVN: "Phở với thịt bò tái và nạm, nước dùng trong và ngọt.",
      descJP:
        "半生牛肉とよく煮込まれた牛肉が両方楽しめる一番人気のメニュー。クセの少ないクリアな牛骨スープが日本人の味覚にマッチします。",
      price: 60000,
      spicyLevel: 1,
      isRecommended: true,
      isAvailable: true,
    },
    {
      restaurant: r1._id,
      nameVN: "Quẩy",
      nameJP: "揚げパン",
      descVN: "Bánh quẩy giòn ăn kèm phở.",
      descJP:
        "フォーのスープを吸わせて食べる揚げパン。サクサクの食感からモチモチへの変化を楽しめます。",
      price: 10000,
      spicyLevel: 0,
      isAvailable: true,
    },
    {
      restaurant: r1._id,
      nameVN: "Phở Gà",
      nameJP: "鶏肉のフォー",
      descVN: "Phở gà với nước dùng nhẹ nhàng.",
      descJP:
        "あっさりとした鶏ガラスープのフォー。胃に優しく、辛い物が苦手な方にもおすすめ。",
      price: 55000,
      spicyLevel: 0,
      isRecommended: true,
      isAvailable: true,
    },

    // Bun Cha
    {
      restaurant: r2._id,
      nameVN: "Bún Chả Obama",
      nameJP: "ブンチャー・オバマ",
      descVN: "Bún chả nổi tiếng được Obama thưởng thức.",
      descJP:
        "オバマ元大統領が食べた伝説のブンチャー。炭火焼きのパティと甘酸っぱいつけ汁が絶妙にマッチ。",
      price: 65000,
      spicyLevel: 1,
      isRecommended: true,
      isAvailable: true,
    },

    // Quan An Ngon
    {
      restaurant: r3._id,
      nameVN: "Nem Rán",
      nameJP: "揚げ春巻き",
      descVN: "Nem rán giòn rụm với nhân thịt và rau.",
      descJP:
        "サクサクに揚げた春巻き。豚肉と野菜の旨味がぎっしり詰まった一品。",
      price: 45000,
      spicyLevel: 0,
      isRecommended: true,
      isAvailable: true,
    },
    {
      restaurant: r3._id,
      nameVN: "Gỏi Cuốn",
      nameJP: "生春巻き",
      descVN: "Gỏi cuốn tươi với tôm và rau sống.",
      descJP:
        "エビと新鮮野菜を使ったヘルシーな生春巻き。ピーナッツソースと一緒にどうぞ。",
      price: 40000,
      spicyLevel: 0,
      isAvailable: true,
    },
  ]);

  console.log("✅ Menu items created");
  console.log("\n📋 Test accounts:");
  console.log("   Admin:  admin@jpfood.com  / admin123");
  console.log("   Owner:  owner@jpfood.com  / owner123");
  console.log("   User:   tanaka@gmail.com  / user123");

  mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
