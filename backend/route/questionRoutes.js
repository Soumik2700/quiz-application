import express from "express";
import {
  addQuestion,
  getQuestionsBySubject,
  getRandomQuestions,
  getAllQuestions,
  deleteQuestion,
  updateQuestion,
} from "../controller/questionController.js";

const router = express.Router();

router.post("/", addQuestion); // Add question
router.get("/admin", getAllQuestions); // Get all questions with pagination
router.get("/:subjectId", getQuestionsBySubject); // Get questions by subject
router.get("/random/:subjectId", getRandomQuestions); // Get random questions by subject
router.delete("/:id", deleteQuestion);
router.put("/:id", updateQuestion);

export default router;
