require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB (non-fatal if unavailable)
const MONGO_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/career-compass";
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) =>
    console.log(
      "⚠️  MongoDB not connected (results won't be saved):",
      err.message,
    ),
  );

// Health check
app.get("/", (req, res) =>
  res.json({ status: "Career Compass API running 🚀" }),
);

// Routes
app.use("/api/career", require("./routes/career"));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn("⚠️  ANTHROPIC_API_KEY not set — career analysis will fail");
  }
});
