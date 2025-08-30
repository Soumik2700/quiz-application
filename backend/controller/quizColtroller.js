import Question from "../models/Question.js";
import Result from "../models/Result.js";

// Submit Quiz
import mongoose from "mongoose";

export const submitQuiz = async (req, res) => {
  try {
    const { studentId, subjectId, answers } = req.body;

    if (!studentId || !mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({ error: "Invalid or missing studentId" });
    }

    if (!subjectId || !mongoose.Types.ObjectId.isValid(subjectId)) {
      return res.status(400).json({ error: "Invalid or missing subjectId" });
    }

    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: "Answers must be a non-empty array" });
    }

    let score = 0;
    let correctAnswers = 0;
    let wrongAnswers = 0;
    let review = [];

    for (const ans of answers) {
      const question = await Question.findById(ans.questionId);

      if (!question) continue;

      const isCorrect = question.correctAnswer === ans.selectedAnswer;
      if (isCorrect) {
        score++;
        correctAnswers++;
      } else {
        wrongAnswers++;
      }

      review.push({
        questionText: question.questionText,
        selectedAnswer: ans.selectedAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect
      });
    }

    const result = new Result({
      student: studentId,
      subject: subjectId,
      score,
      totalQuestions: answers.length,
      correctAnswers,
      wrongAnswers,
      review
    });

    await result.save();

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Results by Student
export const getResultsByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const results = await Result.find({ student: studentId }).populate("subject", "name");
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
