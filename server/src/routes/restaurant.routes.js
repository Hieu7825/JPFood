const router = require("express").Router();
const ctrl = require("../controllers/restaurant.controller");
const MenuItem = require("../models/MenuItem");
const { protect, restrictTo } = require("../middleware/auth.middleware");

const ownerOrAdmin = [protect, restrictTo("store_owner", "admin")];

// Public routes
router.get("/", ctrl.getRestaurants);
router.get("/:id", ctrl.getRestaurantById);

// GET menu của restaurant (public)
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

// Owner routes — phải đặt TRƯỚC /:id để không bị override
router.get("/my", ...ownerOrAdmin, async (req, res) => {
  try {
    const Restaurant = require("../models/Restaurant");
    const restaurant = await Restaurant.findOne({ owner: req.user._id });
    if (!restaurant)
      return res.status(404).json({ message: "店舗が見つかりません" });
    res.json({ restaurant });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/my/menu", ...ownerOrAdmin, async (req, res) => {
  try {
    const Restaurant = require("../models/Restaurant");
    const restaurant = await Restaurant.findOne({ owner: req.user._id });
    if (!restaurant)
      return res.status(404).json({ message: "店舗が見つかりません" });
    const menuItems = await MenuItem.find({ restaurant: restaurant._id });
    res.json({ menuItems });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Protected routes
router.post("/", ...ownerOrAdmin, ctrl.createRestaurant);
router.put("/:id", ...ownerOrAdmin, ctrl.updateRestaurant);

module.exports = router;
