const jwt = require('jsonwebtoken');
require('dotenv').config();

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // authHeader value : Bearer TOKEN, and we need the TOKEN.
  console.log(token);
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    console.log('BEFORE');
    if (err) return res.sendStatus(403);
    console.log('AFTER');
    req.user = user;
    next();
  });
};

module.exports = authenticateToken;
