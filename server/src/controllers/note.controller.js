const notesModel = require("../models/db.model");

const createNote = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({
        message: "No title and description",
      });
    }
    const notes = await notesModel.create({
      title,
      description,
    });
    return res.status(201).json({
      message: "note created successfully",
      notes,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
const getAllNotes = async (req, res) => {
  try {
    const notes = await notesModel.find();
    return res.status(200).json({
      message: "Notes fetched Successfully",
      notes,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getNoteById = async (req, res) => {
  try {
    const note = await notesModel.findById(req.params.id);
    return res.status(200).json({
      message: "note fetched",
      note,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error ",
      err,
    });
  }
};
const updateNote = async (req, res) => {
  try {
    const note = await notesModel.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    return res.status(200).json({
      message: "Note updated successfully",
      note,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server err",
      err,
    });
  }
};

const deleteNote = async (req, res) => {
  try {
    const note = await notesModel.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: "note del successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
      note,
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
