const router = require("express").Router();
const db = require("../config/db");
const auth = require("../middleware/auth");

router.post("/", auth(), (req, res) => {
  const { store_id, rating } = req.body;
  const user_id = req.user.id;

  db.query(
    `INSERT INTO ratings (user_id,store_id,rating)
     VALUES (?,?,?)
     ON DUPLICATE KEY UPDATE rating=?`,
    [user_id, store_id, rating, rating],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.send("Rated");
    }
  );
});

module.exports = router;
