import express from "express";
import multer from "multer";
import { protect } from "../../middlewares/authMiddleware.js";
import { authorize } from "../../middlewares/roleMiddleware.js";
import * as controller from "./application.controller.js";

const router = express.Router();

/* ================= MULTER ================= */
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, "uploads/"),
  filename: (_, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

/* ================= ROUTES ================= */

/* 🟢 INSCRIPTION PUBLIQUE */
router.post(
  "/",
  upload.fields([
    { name: "photo" },
    { name: "identity" },
    { name: "diploma" },
    { name: "transcript" },
    { name: "cv" },
  ]),
  controller.create,
);

/* 👤 ÉTUDIANT */
router.get("/me", protect, controller.getMine);

/* 🔐 ADMIN */
router.get("/", protect, authorize("admin"), controller.getAll);

export default router;
