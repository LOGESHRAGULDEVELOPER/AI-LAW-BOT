const { celebrate, Joi, Segments } = require('celebrate');
const Provider = require('../models/Provider');

const createValidator = celebrate({
  [Segments.BODY]: Joi.object({
    businessName: Joi.string().required(),
    category: Joi.string().required(),
    availabilityRules: Joi.array().items(
      Joi.object({
        weekday: Joi.number().min(0).max(6).required(),
        startTime: Joi.string().pattern(/^\d{2}:\d{2}$/).required(),
        endTime: Joi.string().pattern(/^\d{2}:\d{2}$/).required(),
        slotDuration: Joi.number().integer().min(5).required()
      })
    ).default([]),
    meta: Joi.object({ address: Joi.string().allow(''), desc: Joi.string().allow(''), images: Joi.array().items(Joi.string()) }).default({})
  })
});

async function create(req, res, next) {
  try {
    if (req.user.role !== 'provider' && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const { businessName, category, availabilityRules, meta } = req.body;
    const provider = await Provider.create({ userRef: req.user.id, businessName, category, availabilityRules, meta });
    res.status(201).json(provider);
  } catch (err) { next(err); }
}

async function list(req, res, next) {
  try {
    const { category, search } = req.query;
    const q = {};
    if (category) q.category = category;
    if (search) q.businessName = { $regex: search, $options: 'i' };
    const providers = await Provider.find(q).select('-services');
    res.json(providers);
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const provider = await Provider.findById(req.params.id);
    if (!provider) return res.status(404).json({ message: 'Not found' });
    res.json(provider);
  } catch (err) { next(err); }
}

const verifyValidator = celebrate({
  [Segments.PARAMS]: Joi.object({ id: Joi.string().required() })
});

async function verify(req, res, next) {
  try {
    const provider = await Provider.findById(req.params.id);
    if (!provider) return res.status(404).json({ message: 'Not found' });
    provider.verified = true;
    await provider.save();
    res.json(provider);
  } catch (err) { next(err); }
}

module.exports = { create, list, getOne, verify, createValidator, verifyValidator };
