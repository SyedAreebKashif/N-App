const express = require("express");
const router = express.Router();

const {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
} = require("../controllers/note.controller");

router.post("/create", createNote);
router.get("/get", getAllNotes);
router.get("/get/:id", getNoteById);
router.patch("/update/:id", updateNote);
router.delete("/delete/:id", deleteNote);

module.exports = router;
