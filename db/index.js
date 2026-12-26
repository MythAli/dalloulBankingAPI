const { Pool, Client } = require('pg');
require("dotenv").config();

const pool = new Pool({
  ...JSON.parse(process.env.DB_CONFIG),
});

module.exports = {
  pool,
};

// User input goes in "params" ($1, $2, ...), never in the SQL text, to prevent SQL injection.
module.exports.fetchData = async (cmd, params) => {
  const res = await pool.query(cmd, params);
  return res;
};

module.exports.changeData = async (cmd, params) => {
  await pool.query(cmd, params);
};
