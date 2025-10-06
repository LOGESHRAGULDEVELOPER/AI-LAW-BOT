const { celebrate, Joi, Segments } = require('celebrate');
const Service = require('../models/Service');
const Provider = require('../models/Provider');
const Booking = require('../models/Booking');

const createValidator = celebrate({
  [Segments.BODY]: Joi.object({
    providerRef: Joi.string().required(),
    name: Joi.string().required(),
    duration: Joi.number().integer().min(5).required(),
    price: Joi.number().integer().min(0).required()
  })
});

async function create(req, res, next) {
  try {
    const { providerRef, name, duration, price } = req.body;
    if (req.user.role !== 'provider' && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const provider = await Provider.findById(providerRef);
    if (!provider) return res.status(404).json({ message: 'Provider not found' });
    if (req.user.role === 'provider' && String(provider.userRef) !== req.user.id) {
      return res.status(403).json({ message: 'Cannot create service for another provider' });
    }
    const service = await Service.create({ providerRef, name, duration, price });
    res.status(201).json(service);
  } catch (err) { next(err); }
}

async function list(req, res, next) {
  try {
    const { providerRef } = req.query;
    const q = providerRef ? { providerRef } : {};
    const services = await Service.find(q);
    res.json(services);
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Not found' });
    res.json(service);
  } catch (err) { next(err); }
}

// Compute availability slots for a date based on provider availability and existing bookings
async function availability(req, res, next) {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    const provider = await Provider.findById(service.providerRef);
    if (!provider) return res.status(404).json({ message: 'Provider not found' });

    const { date } = req.query; // YYYY-MM-DD
    if (!date) return res.status(400).json({ message: 'date query required' });
    const day = new Date(date + 'T00:00:00.000Z');
    const weekday = day.getUTCDay();
    const rules = (provider.availabilityRules || []).filter(r => r.weekday === weekday);

    const bookings = await Booking.find({
      providerRef: provider._id,
      status: { $in: ['pending', 'confirmed'] },
      startTime: { $gte: new Date(day), $lt: new Date(day.getTime() + 24 * 60 * 60 * 1000) }
    }).select('startTime endTime');

    const occupied = bookings.map(b => ({ start: b.startTime.getTime(), end: b.endTime.getTime() }));

    function isFree(startMs, endMs) {
      return !occupied.some(o => !(endMs <= o.start || startMs >= o.end));
    }

    const slots = [];
    for (const rule of rules) {
      const [sh, sm] = rule.startTime.split(':').map(Number);
      const [eh, em] = rule.endTime.split(':').map(Number);
      const startMs = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), sh, sm);
      const endMs = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), eh, em);
      for (let t = startMs; t + service.duration * 60000 <= endMs; t += rule.slotDuration * 60000) {
        const slotEnd = t + service.duration * 60000;
        if (isFree(t, slotEnd)) {
          const startISO = new Date(t).toISOString();
          slots.push({ start: startISO, label: new Date(t).toISOString().substring(11,16) });
        }
      }
    }

    res.json({ slots });
  } catch (err) { next(err); }
}

module.exports = { create, list, getOne, availability, createValidator };
