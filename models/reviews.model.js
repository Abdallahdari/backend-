const mongoose = require("mongoose");

const reviewsSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // lowercase type
    comment: { type: String, required: true },
    stars: { type: Number, required: true },
    image: { type: String, required: false }, // lowercase type
  },
  { timestamps: true }
);

const Review = mongoose.model("Review", reviewsSchema);
module.exports = Review;
