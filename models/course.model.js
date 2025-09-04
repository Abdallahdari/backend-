const mongoose = require("mongoose");
const course = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    duration: { type: Number, required: true }, // duration in hours
    instructor: { type: String, required: true },
    image: { type: String, required: true },
    calss: { type: String, required: false },
  },
  { timestamps: true }
);
const Course = mongoose.model("Course", course);
module.exports = Course;
