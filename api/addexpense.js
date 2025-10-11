// Backend/api/addexpense.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all expenses
router.get("/", (req, res) => {
  const query = "SELECT * FROM expenses ORDER BY id DESC";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST add new expense
router.post("/", (req, res) => {
  const { invoice, description, amount } = req.body;

  if (!invoice || !description || !amount) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = "INSERT INTO expenses (invoice, description, amount) VALUES (?, ?, ?)";
  db.query(query, [invoice, description, Number(amount)], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Expense added successfully", id: result.insertId });
  });
});

module.exports = router;
