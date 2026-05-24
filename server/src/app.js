require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/restaurants", require("./routes/restaurant.routes"));
app.use("/api/bookings", require("./routes/booking.routes"));
app.use("/api/menu", require("./routes/menu.routes"));
app.use("/api/reviews", require("./routes/review.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/coupons", require("./routes/coupon.routes"));
app.use("/api/ai", require("./routes/ai.routes"));

// Health check
app.get("/api/health", (_, res) =>
  res.json({ status: "ok", time: new Date().toISOString() }),
);

// 404 handler
app.use((req, res) =>
  res.status(404).json({ message: `Route ${req.originalUrl} not found` }),
);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
