const { celebrate, Joi, Segments } = require('celebrate');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const Provider = require('../models/Provider');

const createValidator = celebrate({
  [Segments.BODY]: Joi.object({
    serviceId: Joi.string().required(),
    startTime: Joi.string().isoDate().required(),
    paymentMethod: Joi.string().valid('stripe', 'razorpay', 'cod').default('cod')
  })
});

async function createBooking(req, res, next) {
  try {
    const { serviceId, startTime, paymentMethod } = req.body;
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    const provider = await Provider.findById(service.providerRef);
    if (!provider) return res.status(404).json({ message: 'Provider not found' });

    const start = new Date(startTime);
    const end = new Date(start.getTime() + service.duration * 60000);

    const clash = await Booking.exists({
      providerRef: provider._id,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        { startTime: { $lt: end }, endTime: { $gt: start } }
      ]
    });
    if (clash) return res.status(409).json({ message: 'Slot no longer available' });

    const booking = await Booking.create({
      serviceRef: service._id,
      userRef: req.user.id,
      providerRef: provider._id,
      startTime: start,
      endTime: end,
      status: 'pending',
      paymentInfo: { method: paymentMethod, status: 'pending' }
    });

    // For MVP stub, return booking and pretend payment client secret
    res.status(201).json({ booking, payment: { clientSecret: 'stub_secret' } });
  } catch (err) { next(err); }
}

async function listUserBookings(req, res, next) {
  try {
    const role = req.user.role;
    let q = {};
    if (role === 'user') {
      q.userRef = req.user.id;
    } else if (role === 'provider') {
      const provider = await Provider.findOne({ userRef: req.user.id }).select('_id');
      // If provider account not found, return empty list
      q.providerRef = provider ? provider._id : null;
    }
    const bookings = await Booking.find(q).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) { next(err); }
}

const cancelValidator = celebrate({
  [Segments.PARAMS]: Joi.object({ id: Joi.string().required() })
});

async function cancelBooking(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Not found' });
    if (booking.status === 'cancelled') return res.json(booking);
    booking.status = 'cancelled';
    booking.paymentInfo = { ...booking.paymentInfo, status: 'refunded' };
    await booking.save();
    res.json(booking);
  } catch (err) { next(err); }
}

const confirmValidator = celebrate({
  [Segments.PARAMS]: Joi.object({ id: Joi.string().required() })
});

async function confirmBooking(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Not found' });
    booking.status = 'confirmed';
    booking.paymentInfo = { ...booking.paymentInfo, status: 'paid' };
    await booking.save();
    res.json(booking);
  } catch (err) { next(err); }
}

module.exports = { createBooking, listUserBookings, cancelBooking, confirmBooking, createValidator, cancelValidator, confirmValidator };
