const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");

// GET /api/restaurants  (search + filter)
exports.getRestaurants = async (req, res) => {
  try {
    const { q, category, isCertified, hasJPMenu, sort } = req.query;
    const filter = { status: "approved" };

    if (q)
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { nameJP: { $regex: q, $options: "i" } },
        { address: { $regex: q, $options: "i" } },
      ];
    if (category) filter.category = category;
    if (isCertified) filter.isCertified = true;
    if (hasJPMenu) filter.hasJPMenu = true;

    const sortObj = sort === "rating" ? { avgRating: -1 } : { createdAt: -1 };

    const restaurants = await Restaurant.find(filter).sort(sortObj);
    res.json({ count: restaurants.length, restaurants });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/restaurants/:id
exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id).populate(
      "owner",
      "name email",
    );
    if (!restaurant) return res.status(404).json({ message: "Not found" });
    res.json({ restaurant });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/restaurants  (store_owner)
exports.createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.create({
      ...req.body,
      owner: req.user._id,
    });
    res.status(201).json({ restaurant });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/restaurants/:id  (store_owner)
exports.updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { ...req.body, status: "pending" }, // Reset sang pending sau khi sửa
      { new: true, runValidators: true },
    );
    if (!restaurant)
      return res.status(404).json({ message: "Not found or unauthorized" });
    res.json({ restaurant });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
