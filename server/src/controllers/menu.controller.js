const MenuItem = require("../models/MenuItem");
const Restaurant = require("../models/Restaurant");

// GET /api/menu/restaurant/:id
exports.getMenuByRestaurant = async (req, res) => {
  try {
    const items = await MenuItem.find({
      restaurant: req.params.id,
      isAvailable: true,
    });
    res.json({ menuItems: items });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/menu
exports.createMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json({ item });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/menu/:id
exports.updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!item) return res.status(404).json({ message: "Not found" });
    res.json({ item });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/menu/:id
exports.deleteMenuItem = async (req, res) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
