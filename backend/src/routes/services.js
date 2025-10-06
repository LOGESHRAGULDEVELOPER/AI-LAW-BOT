const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { create, list, getOne, availability, createValidator } = require('../controllers/serviceController');
const { errors } = require('celebrate');

router.get('/', list);
router.get('/:id', getOne);
router.get('/:id/availability', availability);
router.post('/', auth, createValidator, create);

router.use(errors());

module.exports = router;
