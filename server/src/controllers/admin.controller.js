const User = require("../models/User");
const Restaurant = require("../models/Restaurant");
const Review = require("../models/Review");
const Booking = require("../models/Booking");

// GET /api/admin/stats
exports.getStats = async (req, res) => {
  try {
    const [
      users,
      restaurants,
      pendingRestaurants,
      reportedReviews,
      totalBookings,
    ] = await Promise.all([
      User.countDocuments(),
      Restaurant.countDocuments({ status: "approved" }),
      Restaurant.countDocuments({ status: "pending" }),
      Review.countDocuments({ isReported: true, isDeleted: false }),
      Booking.countDocuments(),
    ]);
    res.json({
      users,
      restaurants,
      pendingRestaurants,
      reportedReviews,
      totalBookings,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/restaurants/pending
exports.getPendingRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ status: "pending" })
      .populate("owner", "name email")
      .sort({ createdAt: -1 });
    res.json({ restaurants });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/admin/restaurants/:id/status
exports.approveRestaurant = async (req, res) => {
  try {
    const { status, reason } = req.body;
    if (!["approved", "rejected"].includes(status))
      return res.status(400).json({ message: "Invalid status" });

    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    ).populate("owner", "name email");

    if (!restaurant)
      return res.status(404).json({ message: "Restaurant not found" });
    res.json({ restaurant });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/reviews/reported
exports.getReportedReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ isReported: true, isDeleted: false })
      .populate("user", "name email")
      .populate("restaurant", "name nameJP")
      .sort({ createdAt: -1 });
    res.json({ reviews });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/admin/reviews/:id
exports.deleteReview = async (req, res) => {
  try {
    const { reason } = req.body;
    if (!reason || !reason.trim())
      return res.status(400).json({ message: "理由を入力してください" });
    if (reason.length > 255)
      return res
        .status(400)
        .json({ message: "理由は255文字以内で入力してください" });

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true, isReported: false },
      { new: true },
    );
    if (!review) return res.status(404).json({ message: "Review not found" });

    // Recalculate avgRating
    const remaining = await Review.find({
      restaurant: review.restaurant,
      isDeleted: false,
    });
    if (remaining.length > 0) {
      const avg =
        remaining.reduce((s, r) => s + r.rating, 0) / remaining.length;
      await Restaurant.findByIdAndUpdate(review.restaurant, {
        avgRating: Math.round(avg * 10) / 10,
        reviewCount: remaining.length,
      });
    } else {
      await Restaurant.findByIdAndUpdate(review.restaurant, {
        avgRating: 0,
        reviewCount: 0,
      });
    }

    res.json({ message: "削除しました" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH /api/admin/reviews/:id/ignore
exports.ignoreReview = async (req, res) => {
  try {
    await Review.findByIdAndUpdate(req.params.id, { isReported: false });
    res.json({ message: "Ignored" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/admin/users/:id/toggle-status
exports.toggleUserStatus = async (req, res) => {
  try {
    const { reason } = req.body;
    if (!reason || !reason.trim())
      return res.status(400).json({ message: "理由を入力してください" });
    if (reason.length > 255)
      return res
        .status(400)
        .json({ message: "理由は255文字以内で入力してください" });

    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.role === "admin")
      return res
        .status(403)
        .json({ message: "管理者アカウントは変更できません" });

    user.isActive = !user.isActive;
    await user.save();
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/restaurants — all restaurants with filter
exports.getAllRestaurants = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const restaurants = await Restaurant.find(filter)
      .populate("owner", "name email")
      .sort({ createdAt: -1 });
    res.json({ restaurants });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
