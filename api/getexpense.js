// backend/api/getexpense.js
const express = require("express");
const router = express.Router();
const db = require("../db"); // your MySQL connection

// GET expenses with pagination
// Example: /api/getexpense?page=1
router.get("/", (req, res) => {
  const page = parseInt(req.query.page) || 1; // default page = 1
  const limit = 10; // 10 items per page
  const offset = (page - 1) * limit;

  const countQuery = "SELECT COUNT(*) AS total FROM expenses";
  db.query(countQuery, (err, countResult) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    const totalItems = countResult[0].total;
    const totalPages = Math.ceil(totalItems / limit);

    const query = "SELECT * FROM expenses ORDER BY id DESC LIMIT ? OFFSET ?";
    db.query(query, [limit, offset], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Database error", error: err });
      }

      res.json({
        page,
        totalPages,
        totalItems,
        expenses: results,
      });
    });
  });
});

module.exports = router;
