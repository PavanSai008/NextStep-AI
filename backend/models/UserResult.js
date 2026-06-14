const mongoose = require('mongoose');

const userResultSchema = new mongoose.Schema(
  {
    answers: [
      {
        questionId: { type: Number, required: true },
        selectedOption: { type: String, required: true },
        questionText: String,
        answerText: String
      }
    ],
    careerRole: { type: String, required: true },
    matchScore: Number,
    roadmapData: { type: Object }
  },
  { timestamps: true }
);

module.exports = mongoose.model('UserResult', userResultSchema);
