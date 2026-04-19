const router = require("express").Router();
const db = require("../config/db");
const auth = require("../middleware/auth");

router.get("/ratings", auth(["STORE_OWNER"]), (req, res) => {
  db.query(
    `SELECT u.name AS user_name, r.rating, s.name AS store_name
     FROM ratings r
     JOIN stores s ON s.id = r.store_id
     JOIN users u ON u.id = r.user_id
     WHERE s.owner_id = ?`,
    [req.user.id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    }
  );
});

router.get("/store", auth(["STORE_OWNER"]), (req, res) => {
  db.query(
    `SELECT s.id, s.name, s.address, IFNULL(AVG(r.rating),0) AS avgRating
     FROM stores s
     LEFT JOIN ratings r ON s.id = r.store_id
     WHERE s.owner_id = ?
     GROUP BY s.id`,
    [req.user.id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result[0] || null);
    }
  );
});

module.exports = router;

