require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");
const requestRoutes = require("./routes/requestRoutes");
const donationRoutes = require("./routes/donationRoutes");
const contactRoutes = require("./routes/contactRoutes");

const User = require("./models/User");
const Volunteer = require("./models/Volunteer");
const HelpRequest = require("./models/HelpRequest");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", userRoutes);
app.use("/api/volunteers", volunteerRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/contact", contactRoutes);

app.get("/api/stats", async (req, res) => {
  try {
    const [usersCount, volunteersCount, requestsCount, completedCount] =
      await Promise.all([
        User.countDocuments(),
        Volunteer.countDocuments(),
        HelpRequest.countDocuments(),
        HelpRequest.countDocuments({ status: "completed" }),
      ]);
    return res.status(200).json({
      usersCount,
      volunteersCount,
      requestsCount,
      completedCount,
    });
  } catch (err) {
    console.error("Stats fetch error:", err.message);
    return res.status(500).json({ error: "Server error", message: "Server error" });
  }
});

app.use("/api", (req, res) => {
  res
    .status(404)
    .json({ error: "API route not found", message: "API route not found" });
});

// Centralized error handler (handles malformed JSON payloads and unexpected errors)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res
      .status(400)
      .json({ error: "Invalid JSON payload", message: "Invalid JSON payload" });
  }
  console.error("Unhandled server error:", err.message);
  return res.status(500).json({ error: "Server error", message: "Server error" });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  if (!process.env.JWT_SECRET) {
    console.error("❌ JWT_SECRET is missing. Check your .env file.");
    process.exit(1);
  }

  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;
