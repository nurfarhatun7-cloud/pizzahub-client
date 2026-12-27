require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { getDb } = require("./db");
const { verifyToken, requireRole } = require("./middleware/auth");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("PizzaHub server is running");
});

app.get("/health", async (req, res) => {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    res.json({ ok: true, database: "connected" });
  } catch (error) {
    res.status(500).json({ ok: false, message: "Database connection failed" });
  }
});

app.get("/api/me", verifyToken, (req, res) => {
  res.json({ user: req.user });
});

app.use("/api/menu-items", require("./routes/menu"));
app.use("/api/admin", require("./routes/admin"));

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

module.exports = app;