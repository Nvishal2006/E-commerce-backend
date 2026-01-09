const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { validateSignup, validateLogin } = require('../validators/authValidator');

router.post('/signup', validateSignup, register);
router.post('/login', validateLogin, login);

module.exports = router;
