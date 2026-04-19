const jwt = require("jsonwebtoken");

module.exports = (roles = []) => (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.sendStatus(401);

  const user = jwt.verify(token, "secret");
  req.user = user;

  if (roles.length && !roles.includes(user.role)) {
    return res.sendStatus(403);
  }

  next();
};