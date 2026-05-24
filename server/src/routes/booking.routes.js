const router = require("express").Router();
const ctrl = require("../controllers/booking.controller");
const { protect, restrictTo } = require("../middleware/auth.middleware");

// User routes
router.post("/", protect, ctrl.createBooking);
router.get("/my", protect, ctrl.getMyBookings);

// Store owner routes — phải đặt TRƯỚC /:id
router.get(
  "/store",
  protect,
  restrictTo("store_owner", "admin"),
  ctrl.getStoreBookings,
);

router.put(
  "/:id/status",
  protect,
  restrictTo("store_owner", "admin"),
  ctrl.updateBookingStatus,
);

module.exports = router;
