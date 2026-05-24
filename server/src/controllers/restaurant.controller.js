// server/src/controllers/restaurant.controller.js
const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");
const Review = require("../models/Review");

exports.getRestaurants = async (req, res) => {
  try {
    const { q, category, isCertified, hasJPMenu, hasJPStaff, tags, sort } =
      req.query;
    const filter = { status: "approved" };

    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { nameJP: { $regex: q, $options: "i" } },
        { address: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { descriptionJP: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } },
      ];
    }
    if (isCertified === "true") filter.isCertified = true;
    if (hasJPMenu === "true") filter.hasJPMenu = true;
    if (hasJPStaff === "true") filter.hasJPStaff = true;
    if (category) filter.category = category;
    if (tags) filter.tags = { $in: tags.split(",") };

    const sortObj = sort === "rating" ? { avgRating: -1 } : { createdAt: -1 };

    const restaurants = await Restaurant.find(filter).sort(sortObj);
    res.json({ count: restaurants.length, restaurants });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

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

exports.updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { ...req.body, status: "pending" },
      { new: true, runValidators: true },
    );
    if (!restaurant)
      return res.status(404).json({ message: "Not found or unauthorized" });
    res.json({ restaurant });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
