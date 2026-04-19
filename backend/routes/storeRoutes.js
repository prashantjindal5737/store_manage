const router = require("express").Router();
const db = require("../config/db");

router.get("/", (req, res) => {
  const { search, userId } = req.query;
  const params = [userId || 0];
  let sql = `SELECT s.id, s.name, s.email, s.address,
    IFNULL(AVG(r.rating),0) AS avgRating,
    (SELECT rating FROM ratings ur WHERE ur.user_id = ? AND ur.store_id = s.id) AS userRating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id`;

  if (search) {
    sql += ` WHERE s.name LIKE ? OR s.address LIKE ?`;
    params.push(`%${search}%`, `%${search}%`);
  }

  sql += ` GROUP BY s.id`;

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = `SELECT s.id, s.name, s.email, s.address,
    IFNULL(AVG(r.rating),0) AS avgRating,
    u.name AS owner_name
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    LEFT JOIN users u ON s.owner_id = u.id
    WHERE s.id = ?
    GROUP BY s.id`;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.status(404).json({ error: "Store not found" });
    res.json(result[0]);
  });
});

router.get("/:id/ratings", (req, res) => {
  const { id } = req.params;
  const sql = `SELECT r.rating, u.name AS user_name
    FROM ratings r
    JOIN users u ON r.user_id = u.id
    WHERE r.store_id = ?
    ORDER BY r.id DESC`;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

module.exports = router;
