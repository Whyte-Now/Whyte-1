const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

const {
  getTutors,
  getTutor,
  createTutor,
  updateTutor,
  deleteTutor
} = require('../controllers/tutors');

router
  .route('/')
  .get(getTutors)
  .post(protect, authorize('admin'), createTutor);

router
  .route('/:id')
  .get(getTutor)
  .put(protect, authorize('admin'), updateTutor)
  .delete(protect, authorize('admin'), deleteTutor);

module.exports = router;