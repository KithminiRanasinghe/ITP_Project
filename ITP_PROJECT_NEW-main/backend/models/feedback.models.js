const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now },
  rating: { type: Number, min: 0, max: 5 } // Add a new field for rating
});

module.exports = mongoose.model("TeacherFeedback", FeedbackSchema);
