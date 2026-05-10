const router = require("express").Router();
const ctrl = require("../controllers/booking.controller");
const { protect, restrictTo } = require("../middleware/auth.middleware");

router.post("/", protect, ctrl.createBooking);
router.get("/my", protect, ctrl.getMyBookings);
router.put(
  "/:id/status",
  protect,
  restrictTo("store_owner", "admin"),
  ctrl.updateBookingStatus,
);
// GET bookings của store (owner xem)
router.get(
  "/store",
  protect,
  restrictTo("store_owner", "admin"),
  async (req, res) => {
    try {
      const Restaurant = require("../models/Restaurant");
      const restaurant = await Restaurant.findOne({ owner: req.user._id });
      if (!restaurant) return res.json({ bookings: [] });
      const bookings = await Booking.find({ restaurant: restaurant._id })
        .populate("user", "name email")
        .sort({ createdAt: -1 });
      res.json({ bookings });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

module.exports = router;
