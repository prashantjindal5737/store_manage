const db = require("../config/db");
const bcrypt = require("bcryptjs");

exports.createUser = (req, res) => {
  const { name, email, password, address, role } = req.body;

  if (!name || !email || !password || !address) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const hash = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (name,email,password,address,role) VALUES (?,?,?,?,?)",
    [name, email, hash, address, role || "USER"],
    (err) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ error: "Email already exists" });
        }
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: "User created successfully" });
    }
  );
};

exports.createStore = (req, res) => {
  const { name, email, address, owner_id } = req.body;

  if (!name || !email || !address || !owner_id) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Check if owner exists and is a store owner
  db.query("SELECT id FROM users WHERE id = ? AND role = 'STORE_OWNER'", [owner_id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.status(400).json({ error: "Invalid store owner" });

    db.query(
      "INSERT INTO stores (name,email,address,owner_id) VALUES (?,?,?,?)",
      [name, email, address, owner_id],
      (err) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: "Store email already exists" });
          }
          return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Store created successfully" });
      }
    );
  });
};

exports.getDashboard = (req, res) => {
  db.query(
    `SELECT 
      (SELECT COUNT(*) FROM users) as users,
      (SELECT COUNT(*) FROM stores) as stores,
      (SELECT COUNT(*) FROM ratings) as ratings`,
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(result[0]);
    }
  );
};

exports.getUsers = (req, res) => {
  const { search, role } = req.query;
  const conditions = [];
  const params = [];

  if (search) {
    conditions.push(`(name LIKE ? OR email LIKE ? OR address LIKE ?)`);
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  if (role) {
    conditions.push(`role = ?`);
    params.push(role);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  db.query(`SELECT id, name, email, address, role FROM users ${where}`, params, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

exports.getStores = (req, res) => {
  const { search } = req.query;
  const params = [];
  let sql = `SELECT s.id, s.name, s.email, s.address, u.id AS owner_id, u.name AS owner_name,
    IFNULL(AVG(r.rating),0) AS avgRating
    FROM stores s
    LEFT JOIN users u ON u.id = s.owner_id
    LEFT JOIN ratings r ON s.id = r.store_id`;

  if (search) {
    sql += ` WHERE s.name LIKE ? OR s.address LIKE ? OR u.name LIKE ?`;
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  sql += ` GROUP BY s.id, u.id, u.name`;
  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};
