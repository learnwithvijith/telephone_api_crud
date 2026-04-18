const express = require('express');

const {
  createPhone,
  getPhones,
  getPhoneById,
  updatePhone,
  deletePhone
} = require('../controllers/phoneController');

const router = express.Router();

router.route('/').post(createPhone).get(getPhones);
router.route('/:id').get(getPhoneById).put(updatePhone).delete(deletePhone);

module.exports = router;
