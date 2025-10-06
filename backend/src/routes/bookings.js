const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { createBooking, listUserBookings, cancelBooking, confirmBooking, createValidator, cancelValidator, confirmValidator } = require('../controllers/bookingController');
const { errors } = require('celebrate');

router.post('/', auth, createValidator, createBooking);
router.get('/', auth, listUserBookings);
router.patch('/:id/cancel', auth, cancelValidator, cancelBooking);
router.patch('/:id/confirm', auth, confirmValidator, confirmBooking);

router.use(errors());

module.exports = router;
