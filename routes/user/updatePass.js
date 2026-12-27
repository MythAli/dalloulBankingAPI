// const bcrypt = require('bcryptjs');

// const { fetchData, changeData } = require('../../db');

// const updatePassHandler = async (req, res) => {
//   // Recieving client information:
//   const data = req.body;
//   const email = data.email && data.email.toLowerCase();
//   const password = data.password;
//   const confirmPassword = data.confirmPassword;

//   // Checking if required info was inputed:
//   const error = verifyRequiredFields({ email, password, confirmPassword });
//   if (error.length) return res.send({ error });

//   // Hashing password
//   const hashedPassword = await bcrypt.hash(password, 12);

//   // Comparing with database:
//   let response = '';
//   const dbData = await fetchData(
//     'SELECT email FROM users WHERE email = $1;',
//     [email],
//   );
//   if (!dbData.rows.length) return (response = 'The inputed email is incorrect');
//   if (password !== confirmPassword)
//     return (response = 'Your passwords do not match');

//   // Changing password:
//   changeData(
//     'UPDATE users SET password = $1 WHERE email = $2;',
//     [hashedPassword, email],
//   );
//   response = 'Password changed successfully';

//   res.json({ data: response });
// };

// module.exports = updatePassHandler;
