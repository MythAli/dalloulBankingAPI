const sha256 = require('js-sha256').sha256;

const { fetchData, changeData } = require('../../db');
const { registerValidation } = require('../../helpers/validation');

const registerHandler = async (req, res) => {
  // Recieving client information:
  const data = req.body;

  // Checking if required info was inputed:
  const { error } = registerValidation(data);
  if (error) return res.status(400).send(error.details[0].message);

  const email = data.email && data.email.toLowerCase();
  const password = data.password;
  const firstName = data.firstName && data.firstName.toLowerCase();
  const lastName = data.lastName && data.lastName.toLowerCase();

  // Hashing password
  const hashedPassword = sha256(password);

  try {
    // Comparing used emails:
    const dbData = await fetchData(
      'SELECT email FROM users WHERE email = $1;',
      [email],
    );
    if (dbData.rows && dbData.rows.length)
      return res.send({
        data: 'The inputed email has already been used before, please try something else!',
      });

    //Registering account:
    await changeData(
      'INSERT INTO users (email, first_name, last_name, password) VALUES ($1, $2, $3, $4);',
      [email, firstName, lastName, hashedPassword],
    );
    res.send({
      data: `Thank you ${firstName} for banking with us, your account has been registered successfully!`,
    });
  } catch (err) {
    return res.send({
      error: err,
    });
  }
};

module.exports = registerHandler;
