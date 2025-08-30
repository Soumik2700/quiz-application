import express from "express";
import { registerStudent, loginStudent, registerAdmin, loginAdmin, verifyAdminToken, verifyStudentToken, getAdminUsers, getStudents, deleteStudent } from "../controller/authController.js";

const router = express.Router();

router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.post("/admin/register", registerAdmin);
router.post("/admin/login", loginAdmin);
router.get("/admin/verify", verifyAdminToken);
router.get("/verify", verifyStudentToken);
router.delete("/admin/users/:id", deleteStudent);
router.get("/admin/users", getStudents);

export default router;
