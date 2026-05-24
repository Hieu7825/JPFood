const router = require("express").Router();
const Coupon = require("../models/Coupon");
const { protect, restrictTo } = require("../middleware/auth.middleware");

// GET /api/coupons/my — user lấy coupon
router.get("/my", protect, async (req, res) => {
  try {
    const coupons = await Coupon.find({ isActive: true }).populate(
      "restaurant",
      "name nameJP images address",
    );
    res.json({ coupons });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/coupons — store owner tạo coupon
router.post(
  "/",
  protect,
  restrictTo("store_owner", "admin"),
  async (req, res) => {
    try {
      const coupon = await Coupon.create(req.body);
      res.status(201).json({ coupon });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

// POST /api/coupons/:id/use — user dùng coupon
router.post("/:id/use", protect, async (req, res) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon || !coupon.isActive)
      return res.status(400).json({ message: "このクーポンは使用できません" });
    if (new Date() > new Date(coupon.expiresAt))
      return res
        .status(400)
        .json({ message: "クーポンの有効期限が切れています" });
    if (coupon.usedBy.includes(req.user._id))
      return res
        .status(400)
        .json({ message: "このクーポンは既に使用済みです" });

    coupon.usedBy.push(req.user._id);
    await coupon.save();
    res.json({ message: "クーポンを使用しました！" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/coupons/store — store owner xem coupon của mình
router.get(
  "/store",
  protect,
  restrictTo("store_owner", "admin"),
  async (req, res) => {
    try {
      const Restaurant = require("../models/Restaurant");
      const restaurant = await Restaurant.findOne({ owner: req.user._id });
      if (!restaurant) return res.json({ coupons: [] });

      const coupons = await Coupon.find({ restaurant: restaurant._id }).sort({
        createdAt: -1,
      });
      res.json({ coupons });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

module.exports = router;
