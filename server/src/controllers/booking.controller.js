const Booking = require("../models/Booking");

// POST /api/bookings
exports.createBooking = async (req, res) => {
  try {
    const { restaurant, date, time, partySize, courseType, note } = req.body;

    // Không cho chọn ngày trong quá khứ
    if (new Date(date) < new Date().setHours(0, 0, 0, 0))
      return res.status(400).json({ message: "過去の日付は選択できません" });

    const booking = await Booking.create({
      user: req.user._id,
      restaurant,
      date,
      time,
      partySize,
      courseType,
      note,
    });
    res.status(201).json({ booking, message: "予約リクエストを送信しました" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/bookings/my
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("restaurant", "name nameJP address images")
      .sort({ date: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/bookings/:id/status  (store_owner)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );
    res.json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
