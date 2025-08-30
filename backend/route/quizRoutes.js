import express from "express";
import { submitQuiz, getResultsByStudent } from "../controller/quizColtroller.js";

const router = express.Router();

router.post("/submit", submitQuiz);        // Submit quiz answers
router.get("/:studentId", getResultsByStudent); // Get student results

export default router;
