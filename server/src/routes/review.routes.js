const router = require("express").Router();
const ctrl = require("../controllers/review.controller");
const { protect } = require("../middleware/auth.middleware");

router.post("/", protect, ctrl.createReview);
router.get("/my", protect, ctrl.getMyReviews);
router.get("/restaurant/:id", ctrl.getReviewsByRestaurant);
router.post("/:id/report", protect, ctrl.reportReview);

module.exports = router;
