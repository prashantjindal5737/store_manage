const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = (req, res) => {
  const { name, email, password, address } = req.body;
  const hash = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (name,email,password,address) VALUES (?,?,?,?)",
    [name, email, hash, address],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.send("User created");
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    const user = result[0];
    if (!user) return res.status(404).send("User not found");

    const match = bcrypt.compareSync(password, user.password);
    if (!match) return res.status(401).send("Wrong password");

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "secret",
      { expiresIn: "8h" }
    );

    res.json({ token, user });
  });
};

exports.me = (req, res) => {
  db.query("SELECT id, name, email, address, role FROM users WHERE id=?", [req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0]);
  });
};

exports.changePassword = (req, res) => {
  const { currentPassword, newPassword } = req.body;

  db.query("SELECT password FROM users WHERE id=?", [req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    const user = result[0];
    if (!user) return res.status(404).send("User not found");

    const match = bcrypt.compareSync(currentPassword, user.password);
    if (!match) return res.status(401).send("Current password is incorrect");

    const hash = bcrypt.hashSync(newPassword, 10);
    db.query("UPDATE users SET password=? WHERE id=?", [hash, req.user.id], (updateErr) => {
      if (updateErr) return res.status(500).json({ error: updateErr.message });
      res.send("Password updated");
    });
  });
};
