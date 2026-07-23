import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
  toggleFavorite
} from "../controllers/notes.controller.js";

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getNotes)
  .post(createNote);

router.route("/:id")
  .get(getNoteById)
  .put(updateNote)
  .delete(deleteNote);

router.patch("/:id/favorite", toggleFavorite);

export default router;