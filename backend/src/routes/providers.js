const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { create, list, getOne, verify, createValidator, verifyValidator } = require('../controllers/providerController');
const { errors } = require('celebrate');

router.get('/', list);
router.get('/:id', getOne);
router.post('/', auth, createValidator, create);
router.patch('/:id/verify', auth, requireRole('admin'), verifyValidator, verify);

router.use(errors());

module.exports = router;
