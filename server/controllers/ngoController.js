const NGOProfile = require('../models/NGOProfile');

// @desc    Public list of all NGOs
// @route   GET /api/ngo/list
const listNGOs = async (req, res) => {
    try {
        const ngos = await NGOProfile.find({}, 'name description location focusAreas contactEmail website logoUrl createdAt');
        res.json(ngos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get NGO profile
// @route   GET /api/ngo/profile
const getNGOProfile = async (req, res) => {
    try {
        const profile = await NGOProfile.findOne({ userId: req.user._id });
        if (!profile) return res.status(404).json({ message: 'Profile not found' });
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update NGO profile
// @route   PUT /api/ngo/profile
const updateNGOProfile = async (req, res) => {
    try {
        const { name, description, location, focusAreas, contactEmail, website, phone } = req.body;
        const profile = await NGOProfile.findOneAndUpdate(
            { userId: req.user._id },
            { name, description, location, focusAreas, contactEmail, website, phone },
            { new: true, upsert: true }
        );
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Public single NGO profile by id
// @route   GET /api/ngo/:id
const getNGOPublicProfile = async (req, res) => {
    try {
        const profile = await NGOProfile.findById(req.params.id);
        if (!profile) return res.status(404).json({ message: 'NGO not found' });
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { listNGOs, getNGOProfile, updateNGOProfile, getNGOPublicProfile };
