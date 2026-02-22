const express = require('express');
const router = express.Router();
const { listNGOs, getNGOProfile, updateNGOProfile, getNGOPublicProfile } = require('../controllers/ngoController');
const { protect, requireRole } = require('../middleware/auth');

// Public — list all NGOs (no auth required)
router.get('/list', listNGOs);

// Private NGO profile routes
router.get('/profile', protect, requireRole('ngo'), getNGOProfile);
router.put('/profile', protect, requireRole('ngo'), updateNGOProfile);

// Public single NGO — must come AFTER /profile and /list
router.get('/:id', getNGOPublicProfile);

module.exports = router;
