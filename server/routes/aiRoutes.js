import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { generateNotes } from "../controllers/aiController.js";

const router = express.Router();

router.post("/generate", upload.single("file"), generateNotes);

export default router;