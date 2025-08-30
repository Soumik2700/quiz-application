import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./route/authRoutes.js";
import subjectRoutes from "./route/subjectRoutes.js";
import questionRoutes from "./route/questionRoutes.js";
import quizRoutes from "./route/quizRoutes.js";
import resultRoutes from "./route/resultRoutes.js";
import { authMiddleware } from "./middleware/authMiddleware.js";
import cors from "cors";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const mongoUrl = process.env.MONGO_URL;
mongoose.connect(mongoUrl);
const db = mongoose.connection;

db.on("open", () => {
  console.log("Connection sunccessful to MongoDB");
});
db.on("error", (error) => console.error("MongoDB connection error:", error));

const PORT = 5000;

app.use("/api/auth", authRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/questions", authMiddleware, questionRoutes);
app.use("/api/quizzes", authMiddleware, quizRoutes);
app.use("/api/results", authMiddleware, resultRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
