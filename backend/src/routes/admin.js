const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { stats, listUsers, statsValidator } = require('../controllers/adminController');
const { errors } = require('celebrate');

router.get('/stats', auth, requireRole('admin'), statsValidator, stats);
router.get('/users', auth, requireRole('admin'), listUsers);

router.use(errors());

module.exports = router;
