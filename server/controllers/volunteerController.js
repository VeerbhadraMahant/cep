const VolunteerProfile = require('../models/VolunteerProfile');
const path = require('path');

// @desc    Get own volunteer profile
// @route   GET /api/volunteer/profile
const getVolunteerProfile = async (req, res) => {
    try {
        const profile = await VolunteerProfile.findOne({ userId: req.user._id });
        if (!profile) return res.status(404).json({ message: 'Profile not found' });
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update volunteer profile
// @route   PUT /api/volunteer/profile
const updateVolunteerProfile = async (req, res) => {
    try {
        const { name, bio, skills, interests, availability, location, phone, photo, socials, resumeUrl, resumeName, languages, education, experience } = req.body;
        const profile = await VolunteerProfile.findOneAndUpdate(
            { userId: req.user._id },
            { name, bio, skills, interests, availability, location, phone, photo, socials, resumeUrl, resumeName, languages, education, experience },
            { new: true, upsert: true }
        );
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Upload photo or resume file
// @route   POST /api/volunteer/upload
const uploadFile = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
        const type = req.query.type;
        const fileUrl = `/uploads/${type === 'photo' ? 'photos' : 'resumes'}/${req.file.filename}`;
        res.json({ url: fileUrl, name: req.file.originalname });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Browse all volunteers (NGO only, with filters)
// @route   GET /api/volunteer/browse
const browseVolunteers = async (req, res) => {
    try {
        const { location, skill, availability, search } = req.query;
        const filter = {};
        if (location) filter.location = { $regex: location, $options: 'i' };
        if (skill) filter.skills = { $in: [new RegExp(skill, 'i')] };
        if (availability) filter.availability = availability;
        if (search) filter.$or = [
            { name: { $regex: search, $options: 'i' } },
            { bio: { $regex: search, $options: 'i' } },
        ];
        const volunteers = await VolunteerProfile.find(filter)
            .select('name bio location skills interests availability photo socials')
            .sort({ createdAt: -1 });
        res.json(volunteers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single volunteer public profile (NGO view)
// @route   GET /api/volunteer/:id
const getVolunteerPublicProfile = async (req, res) => {
    try {
        const profile = await VolunteerProfile.findById(req.params.id)
            .select('-userId');
        if (!profile) return res.status(404).json({ message: 'Volunteer not found' });
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getVolunteerProfile, updateVolunteerProfile, uploadFile, browseVolunteers, getVolunteerPublicProfile };
