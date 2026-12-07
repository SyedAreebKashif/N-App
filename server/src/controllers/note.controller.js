const mongoose = require("mongoose");
const notesModel = require("../models/db.model");

const createNote = async (req, res) => {
  try {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    const description =
      typeof req.body?.description === "string" ? req.body.description.trim() : "";

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    const note = await notesModel.create({
      title,
      description,
    });

    return res.status(201).json({
      message: "Note created successfully",
      note,
      notes: note,
    });
  } catch (err) {
    console.error("Create note error:", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getAllNotes = async (req, res) => {
  try {
    const notes = await notesModel.find().sort({ createdAt: -1 });
    return res.status(200).json({
      message: "Notes fetched successfully",
      notes,
    });
  } catch (err) {
    console.error("Get all notes error:", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getNoteById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const note = await notesModel.findById(req.params.id);
    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    return res.status(200).json({
      message: "Note fetched successfully",
      note,
    });
  } catch (err) {
    console.error("Get note by ID error:", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const updateNote = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const updates = {};
    if (req.body?.title !== undefined) {
      const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
      if (!title) {
        return res.status(400).json({
          message: "Title cannot be empty",
        });
      }
      updates.title = title;
    }

    if (req.body?.description !== undefined) {
      const description =
        typeof req.body.description === "string" ? req.body.description.trim() : "";
      if (!description) {
        return res.status(400).json({
          message: "Description cannot be empty",
        });
      }
      updates.description = description;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Title or description is required to update",
      });
    }

    const note = await notesModel.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    return res.status(200).json({
      message: "Note updated successfully",
      note,
    });
  } catch (err) {
    console.error("Update note error:", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const deleteNote = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const note = await notesModel.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    return res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (err) {
    console.error("Delete note error:", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
};
