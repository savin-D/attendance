const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { protect } = require('../middleware/auth');

router.post('/', protect, feedbackController.createFeedback);
router.get('/', protect, feedbackController.getAllFeedback);
router.get('/my-feedback', protect, feedbackController.getMyFeedback);
router.get('/:id', protect, feedbackController.getFeedback);
router.delete('/:id', protect, feedbackController.deleteFeedback);

module.exports = router;
