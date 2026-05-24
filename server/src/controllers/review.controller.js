const Review = require("../models/Review");
const Restaurant = require("../models/Restaurant");

// POST /api/reviews
exports.createReview = async (req, res) => {
  try {
    const { restaurant, rating, comment, tags } = req.body;

    if (!rating || rating < 1 || rating > 5)
      return res.status(400).json({ message: "評価は1〜5で選択してください" });
    if (!comment || comment.length < 20)
      return res.status(400).json({ message: "コメントは20文字以上必要です" });
    if (comment.length > 500)
      return res
        .status(400)
        .json({ message: "コメントは500文字以内にしてください" });

    const existing = await Review.findOne({
      user: req.user._id,
      restaurant,
    });
    if (existing)
      return res.status(409).json({ message: "既にレビューを投稿しています" });

    const review = await Review.create({
      user: req.user._id,
      restaurant,
      rating,
      comment,
      tags: tags || [],
    });

    // Recalculate avgRating
    const allReviews = await Review.find({ restaurant, isDeleted: false });
    const avg =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await Restaurant.findByIdAndUpdate(restaurant, {
      avgRating: Math.round(avg * 10) / 10,
      reviewCount: allReviews.length,
    });

    await review.populate("user", "name");
    res.status(201).json({ review });
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({ message: "既にレビューを投稿しています" });
    res.status(500).json({ message: err.message });
  }
};

// GET /api/reviews/restaurant/:id
exports.getReviewsByRestaurant = async (req, res) => {
  try {
    const { page = 1, limit = 5 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const [reviews, total] = await Promise.all([
      Review.find({ restaurant: req.params.id, isDeleted: false })
        .populate("user", "name")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Review.countDocuments({ restaurant: req.params.id, isDeleted: false }),
    ]);

    res.json({
      reviews,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore: skip + reviews.length < total,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/reviews/:id/report
exports.reportReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { isReported: true },
      { new: true },
    );
    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json({ message: "通報しました" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/reviews/my — user xem review của mình
exports.getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      user: req.user._id,
      isDeleted: false,
    })
      .populate("restaurant", "name nameJP images")
      .sort({ createdAt: -1 });
    res.json({ reviews });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
