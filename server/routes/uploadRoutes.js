import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { uploadFile } from "../controllers/uploadController.js";

const router = express.Router();

// POST /api/upload
router.post("/", upload.single("file"), uploadFile);

export default router;