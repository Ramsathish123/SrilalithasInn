const express = require("express");
const router = express.Router();
const db = require("../db");

// DELETE expense by ID
router.delete("/:id", (req, res) => {
  let { id } = req.params;

  // Convert id to number
  id = Number(id);
  if (!id) {
    return res.status(400).json({ message: "Valid expense ID is required" });
  }

  const query = "DELETE FROM expenses WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ error: "Database error", details: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `Expense with ID ${id} not found` });
    }

    return res.json({ message: "Expense deleted successfully", id });
  });
});

module.exports = router;
