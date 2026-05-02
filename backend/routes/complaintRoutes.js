const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, complaintController.createComplaint);
router.get('/', protect, complaintController.getAllComplaints);
router.get('/my-complaints', protect, complaintController.getMyComplaints);
router.get('/:id', protect, complaintController.getComplaint);
router.put('/:id', protect, complaintController.updateComplaintStatus);
router.delete('/:id', protect, complaintController.deleteComplaint);

module.exports = router;
