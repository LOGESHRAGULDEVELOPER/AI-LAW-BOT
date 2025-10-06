const express = require('express');
const router = express.Router();
const { register, login, profile, registerValidator, loginValidator } = require('../controllers/authController');
const { auth } = require('../middleware/auth');
const { errors } = require('celebrate');

router.post('/register', registerValidator, register);
router.post('/login', loginValidator, login);
router.get('/profile', auth, profile);

router.use(errors());

module.exports = router;
