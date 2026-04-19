const db = require("../config/db");

exports.addRating = (req, res) => {
  const { user_id, store_id, rating } = req.body;

  db.query(
    `INSERT INTO ratings (user_id,store_id,rating)
     VALUES (?,?,?)
     ON DUPLICATE KEY UPDATE rating=?`,
    [user_id, store_id, rating, rating],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Rating saved");
    }
  );
};