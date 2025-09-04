const mongoose = require("mongoose");
const examSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    questions: { type: Number, required: true },
    date: { type: Date, required: true },
    duration: { type: Number, required: true },
    calss: { type: String, required: false },
  },
  { timestamps: true }
);
const Exam = mongoose.model("Exam", examSchema);
module.exports = Exam;
