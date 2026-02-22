const express = require('express');
const router = express.Router();
const { applyToOpportunity, getMyApplications, updateApplicationStatus } = require('../controllers/applicationController');
const { protect, requireRole } = require('../middleware/auth');

// Volunteer's own applications (MUST be before /:opportunityId to avoid param collision)
router.get('/my', protect, requireRole('volunteer'), getMyApplications);
// Volunteer applies
router.post('/:opportunityId', protect, requireRole('volunteer'), applyToOpportunity);
// NGO updates status
router.put('/:id/status', protect, requireRole('ngo'), updateApplicationStatus);

module.exports = router;
