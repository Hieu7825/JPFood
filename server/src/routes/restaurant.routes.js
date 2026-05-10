const router = require("express").Router();
const ctrl = require("../controllers/restaurant.controller");
const { protect, restrictTo } = require("../middleware/auth.middleware");
const MenuItem = require("../models/MenuItem");

router.get("/", ctrl.getRestaurants);
router.get("/:id", ctrl.getRestaurantById);
router.post(
  "/",
  protect,
  restrictTo("store_owner", "admin"),
  ctrl.createRestaurant,
);
router.put(
  "/:id",
  protect,
  restrictTo("store_owner", "admin"),
  ctrl.updateRestaurant,
);
// GET menu của restaurant
router.get("/:id/menu", async (req, res) => {
  try {
    const menuItems = await MenuItem.find({
      restaurant: req.params.id,
      isAvailable: true,
    });
    res.json({ menuItems });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// GET restaurant của owner đang đăng nhập
router.get(
  "/my",
  protect,
  restrictTo("store_owner", "admin"),
  async (req, res) => {
    try {
      const restaurant = await Restaurant.findOne({ owner: req.user._id });
      if (!restaurant)
        return res.status(404).json({ message: "店舗が見つかりません" });
      res.json({ restaurant });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

// GET menu của owner
router.get(
  "/my/menu",
  protect,
  restrictTo("store_owner", "admin"),
  async (req, res) => {
    try {
      const restaurant = await Restaurant.findOne({ owner: req.user._id });
      if (!restaurant)
        return res.status(404).json({ message: "店舗が見つかりません" });
      const menuItems = await MenuItem.find({ restaurant: restaurant._id });
      res.json({ menuItems });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

module.exports = router;
