const Booking = require("../models/Booking");
const Restaurant = require("../models/Restaurant");

// POST /api/bookings
exports.createBooking = async (req, res) => {
  try {
    const { restaurant, date, time, partySize, courseType, note } = req.body;

    if (!restaurant || !date || !time || !partySize || !courseType)
      return res
        .status(400)
        .json({ message: "全ての必須項目を入力してください" });

    if (new Date(date) < new Date().setHours(0, 0, 0, 0))
      return res.status(400).json({ message: "過去の日付は選択できません" });

    const booking = await Booking.create({
      user: req.user._id,
      restaurant,
      date,
      time,
      partySize: Number(partySize),
      courseType,
      note,
    });

    await booking.populate("restaurant", "name nameJP address images");
    res.status(201).json({ booking, message: "予約リクエストを送信しました" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/bookings/my — user xem booking của mình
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

// GET /api/bookings/store — store owner xem booking của store
exports.getStoreBookings = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ owner: req.user._id });
    if (!restaurant) return res.json({ bookings: [] });

    const bookings = await Booking.find({ restaurant: restaurant._id })
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/bookings/:id/status — store owner cập nhật status
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["confirmed", "cancelled"].includes(status))
      return res.status(400).json({ message: "Invalid status" });

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    ).populate("user", "name email");

    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
