const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  updateSubscription
} = require('../controllers/users');

router
  .route('/')
  .get(protect, authorize('admin'), getUsers);

router
  .route('/:id')
  .get(protect, getUser)
  .put(protect, updateUser)
  .delete(protect, deleteUser);

router
  .route('/:id/subscription')
  .put(protect, updateSubscription);

module.exports = router;