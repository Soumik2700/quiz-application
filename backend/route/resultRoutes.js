import express from "express";
import { getAdminResults } from "../controller/resultController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/admin", authMiddleware, getAdminResults);

export default router;
