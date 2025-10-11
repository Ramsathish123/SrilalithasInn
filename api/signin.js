// Backend/api/signin.js
const express = require("express");
const db = require("../db");
const router = express.Router();

// POST /api/signin
router.post("/", (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = "SELECT * FROM users WHERE username = ? AND password = ? AND role = ?";
  db.query(query, [username, password, role], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid credentials or role" });
    }

    const user = results[0];
    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        email: user.email,
      },
    });
  });
});

module.exports = router;
