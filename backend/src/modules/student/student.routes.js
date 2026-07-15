import express from "express";
import { protect } from "../../middlewares/authMiddleware.js";
import { getMyProfile } from "./student.controller.js";

const router = express.Router();

router.get("/me", protect, getMyProfile);

export default router;
