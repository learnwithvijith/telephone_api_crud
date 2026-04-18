const mongoose = require('mongoose');

const Phone = require('../models/Phone');

const validatePayload = (body) => {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phoneNumber =
    typeof body.phoneNumber === 'string' ? body.phoneNumber.trim() : '';

  if (!name || !phoneNumber) {
    const error = new Error('Both name and phoneNumber are required');
    error.statusCode = 400;
    throw error;
  }

  return { name, phoneNumber };
};

const validateObjectId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error('Invalid phone ID');
    error.statusCode = 400;
    throw error;
  }
};

const createPhone = async (req, res, next) => {
  try {
    const payload = validatePayload(req.body);
    const phone = await Phone.create(payload);

    res.status(201).json(phone);
  } catch (error) {
    next(error);
  }
};

const getPhones = async (req, res, next) => {
  try {
    const phones = await Phone.find().sort({ createdAt: -1 });
    res.status(200).json(phones);
  } catch (error) {
    next(error);
  }
};

const getPhoneById = async (req, res, next) => {
  try {
    validateObjectId(req.params.id);

    const phone = await Phone.findById(req.params.id);

    if (!phone) {
      return res.status(404).json({ message: 'Phone record not found' });
    }

    res.status(200).json(phone);
  } catch (error) {
    next(error);
  }
};

const updatePhone = async (req, res, next) => {
  try {
    validateObjectId(req.params.id);
    const payload = validatePayload(req.body);

    const updatedPhone = await Phone.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true
    });

    if (!updatedPhone) {
      return res.status(404).json({ message: 'Phone record not found' });
    }

    res.status(200).json(updatedPhone);
  } catch (error) {
    next(error);
  }
};

const deletePhone = async (req, res, next) => {
  try {
    validateObjectId(req.params.id);

    const deletedPhone = await Phone.findByIdAndDelete(req.params.id);

    if (!deletedPhone) {
      return res.status(404).json({ message: 'Phone record not found' });
    }

    res.status(200).json(deletedPhone);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPhone,
  getPhones,
  getPhoneById,
  updatePhone,
  deletePhone
};
