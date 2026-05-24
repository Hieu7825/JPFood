const router = require("express").Router();
const ctrl = require("../controllers/admin.controller");
const { protect, restrictTo } = require("../middleware/auth.middleware");

const adminOnly = [protect, restrictTo("admin")];

// Stats
router.get("/stats", ...adminOnly, ctrl.getStats);

// Restaurant management
router.get("/restaurants", ...adminOnly, ctrl.getAllRestaurants);
router.get("/restaurants/pending", ...adminOnly, ctrl.getPendingRestaurants);
router.put("/restaurants/:id/status", ...adminOnly, ctrl.approveRestaurant);

// Review moderation
router.get("/reviews/reported", ...adminOnly, ctrl.getReportedReviews);
router.delete("/reviews/:id", ...adminOnly, ctrl.deleteReview);
router.patch("/reviews/:id/ignore", ...adminOnly, ctrl.ignoreReview);

// User management
router.get("/users", ...adminOnly, ctrl.getUsers);
router.put("/users/:id/toggle-status", ...adminOnly, ctrl.toggleUserStatus);

module.exports = router;
