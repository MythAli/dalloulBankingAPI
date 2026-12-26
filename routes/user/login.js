const sha256 = require('js-sha256').sha256;
const jwt = require('jsonwebtoken');
require('dotenv').config();

const { fetchData } = require('../../db');
const { loginValidation } = require('../../helpers/validation');

const generateAccessTokens = userData => {
  return jwt.sign(userData, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: '45s',
  });
};

const loginHandler = async (req, res) => {
  // Recieving client information:
  const data = req.body;

  // Checking if required info was inputed:
  const { error } = loginValidation(data);
  if (error) return res.status(400).send(error.details[0].message);

  const email = data.email && data.email.toLowerCase();
  const password = data.password;

  // Hashing password:
  const inpHashPassword = sha256(password);

  // Comparing with database:
  try {
    const dbData = await fetchData(
      'SELECT email, password FROM users WHERE email = $1;',
      [email],
    );
    if (!dbData.rows.length || !(dbData.rows[0].password === inpHashPassword)) {
      throw new Error('Your email or password are incorrect!');
    }

    //Create and assign a token:
    const accessToken = generateAccessTokens({ email });
    const refreshToken = jwt.sign(email, process.env.REFRESH_TOKEN_SECRET);

    res.json({ accessToken, refreshToken });
  } catch (err) {
    res.json({ error: err.message });
  }
};

module.exports = loginHandler;
