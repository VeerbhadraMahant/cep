const express = require('express');
const router = express.Router();
const {
    createOpportunity,
    browseOpportunities,
    getNGOOpportunities,
    getOpportunity,
    updateOpportunity,
    deleteOpportunity,
    getOpportunityApplications,
} = require('../controllers/opportunityController');
const { protect, optionalAuth, requireRole } = require('../middleware/auth');

// Public browse — no login required; user attached if token present
router.get('/', optionalAuth, browseOpportunities);
// NGO's own opportunities
router.get('/my', protect, requireRole('ngo'), getNGOOpportunities);
// Single opportunity
router.get('/:id', protect, getOpportunity);
// Create
router.post('/', protect, requireRole('ngo'), createOpportunity);
// Update
router.put('/:id', protect, requireRole('ngo'), updateOpportunity);
// Delete
router.delete('/:id', protect, requireRole('ngo'), deleteOpportunity);
// Applicants list
router.get('/:id/applications', protect, requireRole('ngo'), getOpportunityApplications);

module.exports = router;
