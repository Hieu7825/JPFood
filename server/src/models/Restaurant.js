const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true },
    nameJP: { type: String },
    address: { type: String, required: true },
    phone: { type: String },
    description: { type: String },
    descriptionJP: { type: String },
    images: [{ type: String }],
    openHours: { type: String },
    priceRange: { type: String },
    category: [{ type: String }],
    tags: [{ type: String }],
    isCertified: { type: Boolean, default: false },
    hasJPMenu: { type: Boolean, default: false },
    hasJPStaff: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    avgRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Restaurant", restaurantSchema);
