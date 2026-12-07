const express = require("express");
const cors = require("cors");
const dbConn = require("./config/db");
const notesRoutes = require("./routes/notes.routes");

const app = express();

const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((origin) => origin.trim().replace(/\/$/, ""))
  : null;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || !allowedOrigins) {
        return callback(null, true);
      }

      const normalizedOrigin = origin.replace(/\/$/, "");
      if (
        allowedOrigins.includes(normalizedOrigin) ||
        normalizedOrigin === "http://localhost:5173"
      ) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", message: "Notes API is running" });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Notes API is running" });
});

app.use("/api/notes", async (req, res, next) => {
  try {
    await dbConn();
    next();
  } catch (err) {
    console.error("Database connection error:", err);
    res.status(500).json({ message: "Database connection failed" });
  }
});

app.use("/api/notes", notesRoutes);

module.exports = app;
