const userRoutes = require('express').Router();
const authenticateToken = require('./authenticate');

const loginHandler = require('./login.js');
const registerHandler = require('./register.js');
// const updatePassHandler = require('./updatePass.js');
const test = require('./test');

userRoutes.post('/login', loginHandler);
userRoutes.post('/register', registerHandler);
// userRoutes.post('/update-password', updatePassHandler);
userRoutes.post('/test', authenticateToken, test);

module.exports = userRoutes;
