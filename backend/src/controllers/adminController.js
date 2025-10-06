const { celebrate, Joi, Segments } = require('celebrate');
const User = require('../models/User');
const Booking = require('../models/Booking');

const statsValidator = celebrate({
  [Segments.QUERY]: Joi.object({
    from: Joi.string().isoDate().required(),
    to: Joi.string().isoDate().required()
  })
});

async function stats(req, res, next) {
  try {
    const { from, to } = req.query;
    const fromDate = new Date(from);
    const toDate = new Date(to);
    const data = await Booking.aggregate([
      { $match: { createdAt: { $gte: fromDate, $lte: toDate } } },
      { $lookup: { from: 'services', localField: 'serviceRef', foreignField: '_id', as: 'service' } },
      { $unwind: '$service' },
      { $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          bookings: { $sum: 1 },
          revenue: { $sum: { $cond: [ { $eq: ['$status', 'confirmed'] }, '$service.price', 0 ] } }
        }
      },
      { $sort: { _id: 1 } }
    ]);
    res.json({ byDay: data });
  } catch (err) { next(err); }
}

async function listUsers(req, res, next) {
  try {
    const users = await User.find().select('-passwordHash');
    res.json(users);
  } catch (err) { next(err); }
}

module.exports = { stats, listUsers, statsValidator };
