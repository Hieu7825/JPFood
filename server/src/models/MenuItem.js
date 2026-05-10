const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },
    nameVN: { type: String, required: true },
    nameJP: { type: String },
    descVN: { type: String },
    descJP: { type: String },
    price: { type: Number, required: true },
    image: { type: String },
    spicyLevel: { type: Number, min: 0, max: 3, default: 0 },
    allergens: [{ type: String }],
    isRecommended: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("MenuItem", menuItemSchema);
