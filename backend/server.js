const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/owner", require("./routes/ownerRoutes"));
app.use("/api/stores", require("./routes/storeRoutes"));
app.use("/api/ratings", require("./routes/ratingRoutes"));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/api/health", (req, res) => {
  db.ping(err => {
    if (err) return res.status(500).json({ status: "down", error: err.message });
    res.json({ status: "up", database: "connected" });
  });
});

const PORT = process.env.PORT || 5002;

db.connect(err => {
  if (err) {
    console.error("DB connection failed:", err);
    process.exit(1);
  }
  console.log("MySQL Connected");

  const server = app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

  server.on("error", err => {
    if (err.code === "EADDRINUSE") {
      console.error(`Port ${PORT} is already in use. Use a different port or stop the process using it.`);
    } else {
      console.error("Server error:", err);
    }
    process.exit(1);
  });
});