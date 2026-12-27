const bcrypt = require('bcryptjs');

const { fetchData } = require('../db');

// Returns true only if the email is registered and the password matches its saved hash.
const checkCredentials = async (email, password) => {
  const dbData = await fetchData(
    'SELECT password FROM users WHERE email = $1;',
    [email],
  );
  if (!dbData.rows.length) return false;

  return bcrypt.compare(password, dbData.rows[0].password);
};

module.exports = checkCredentials;
