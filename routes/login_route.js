const express = require('express');
const { Login } = require('../controllers/login');

const LoginRoute = express.Router();

LoginRoute.post("/userlogin",Login);

module.exports = LoginRoute