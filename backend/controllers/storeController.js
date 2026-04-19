const db = require("../config/db");

exports.getStores = (req, res) => {
  db.query(
    `SELECT s.*, IFNULL(AVG(r.rating),0) as avgRating
     FROM stores s
     LEFT JOIN ratings r ON s.id = r.store_id
     GROUP BY s.id`,
    (err, result) => res.json(result)
  );
};

exports.createStore = (req, res) => {
  const { name, email, address, owner_id } = req.body;

  db.query(
    "INSERT INTO stores (name,email,address,owner_id) VALUES (?,?,?,?)",
    [name, email, address, owner_id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Store created");
    }
  );
};