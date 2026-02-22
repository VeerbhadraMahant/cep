const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { getVolunteerProfile, updateVolunteerProfile, uploadFile, browseVolunteers, getVolunteerPublicProfile } = require('../controllers/volunteerController');
const { protect, requireRole } = require('../middleware/auth');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const type = req.query.type === 'photo' ? 'photos' : 'resumes';
        const dir = path.join(__dirname, '..', 'uploads', type);
        fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const unique = `${req.user._id}-${Date.now()}${path.extname(file.originalname)}`;
        cb(null, unique);
    },
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const type = req.query.type;
        if (type === 'photo') {
            if (!file.mimetype.startsWith('image/')) return cb(new Error('Only image files allowed'));
        } else {
            const allowed = ['.pdf', '.doc', '.docx'];
            if (!allowed.includes(path.extname(file.originalname).toLowerCase())) return cb(new Error('Only PDF/DOC files allowed for resume'));
        }
        cb(null, true);
    },
});

// Volunteer's own profile
router.get('/profile', protect, requireRole('volunteer'), getVolunteerProfile);
router.put('/profile', protect, requireRole('volunteer'), updateVolunteerProfile);
router.post('/upload', protect, requireRole('volunteer'), upload.single('file'), uploadFile);

// NGO browses volunteers
router.get('/browse', protect, requireRole('ngo'), browseVolunteers);

// NGO views single volunteer public profile — MUST come after /profile and /browse
router.get('/:id', protect, requireRole('ngo'), getVolunteerPublicProfile);

module.exports = router;

