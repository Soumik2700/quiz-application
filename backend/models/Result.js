import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  correctAnswers: { type: Number, required: true },
  wrongAnswers: { type: Number, required: true },
  review: [
    {
      questionText: String,
      selectedAnswer: String,
      correctAnswer: String,
      isCorrect: Boolean
    }
  ]
}, { timestamps: true });

export default mongoose.model("Result", resultSchema);
