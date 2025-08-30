import express from "express";
import { addSubject, getSubjects } from "../controller/SubjectController.js";

const router = express.Router();

router.post("/postSubject", addSubject);   // Add subject
router.get("/", getSubjects);   // Fetch all subjects

export default router;
