const express = require("express");
const cors = require("cors");
const app = express();
const notesRoutes = require("./routes/notes.routes");
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/api/notes", notesRoutes);
module.exports = app;
