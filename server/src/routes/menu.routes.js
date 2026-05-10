const router = require("express").Router();
const MenuItem = require("../models/MenuItem");
const { protect, restrictTo } = require("../middleware/auth.middleware");

router.post(
  "/",
  protect,
  restrictTo("store_owner", "admin"),
  async (req, res) => {
    try {
      const item = await MenuItem.create(req.body);
      res.status(201).json({ item });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

router.put(
  "/:id",
  protect,
  restrictTo("store_owner", "admin"),
  async (req, res) => {
    try {
      const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
      res.json({ item });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

router.delete(
  "/:id",
  protect,
  restrictTo("store_owner", "admin"),
  async (req, res) => {
    try {
      await MenuItem.findByIdAndDelete(req.params.id);
      res.json({ message: "Deleted" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

module.exports = router;
