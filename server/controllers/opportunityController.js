const Opportunity = require('../models/Opportunity');
const Application = require('../models/Application');
const NGOProfile = require('../models/NGOProfile');

// @desc    Create opportunity
// @route   POST /api/opportunities
const createOpportunity = async (req, res) => {
    try {
        const { title, description, location, skills, duration, deadline } = req.body;
        if (!title || !description || !location || !duration || !deadline) {
            return res.status(400).json({ message: 'All required fields must be filled' });
        }
        const opportunity = await Opportunity.create({
            ngoId: req.user._id,
            title, description, location,
            skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map(s => s.trim()) : []),
            duration,
            deadline: new Date(deadline),
        });
        res.status(201).json(opportunity);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Browse all open opportunities (volunteer)
// @route   GET /api/opportunities
const browseOpportunities = async (req, res) => {
    try {
        const { location, skill, duration, search } = req.query;
        const filter = { status: 'open', deadline: { $gte: new Date() } };

        if (location) filter.location = { $regex: location, $options: 'i' };
        if (skill) filter.skills = { $in: [new RegExp(skill, 'i')] };
        if (duration) filter.duration = { $regex: duration, $options: 'i' };
        if (search) filter.$or = [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
        ];

        const opportunities = await Opportunity.find(filter)
            .populate('ngoId', 'email')
            .sort({ createdAt: -1 });

        // Attach NGO name to each opportunity
        const NGOProfile = require('../models/NGOProfile');
        const ngoIds = [...new Set(opportunities.map(o => o.ngoId._id.toString()))];
        const profiles = await NGOProfile.find({ userId: { $in: ngoIds } });
        const profileMap = {};
        profiles.forEach(p => profileMap[p.userId.toString()] = p.name);

        const result = opportunities.map(o => ({
            ...o.toObject(),
            ngoName: profileMap[o.ngoId._id.toString()] || o.ngoId.email,
        }));

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get NGO's own opportunities
// @route   GET /api/opportunities/my
const getNGOOpportunities = async (req, res) => {
    try {
        const opportunities = await Opportunity.find({ ngoId: req.user._id }).sort({ createdAt: -1 });
        res.json(opportunities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single opportunity
// @route   GET /api/opportunities/:id
const getOpportunity = async (req, res) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id).populate('ngoId', 'email');
        if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
        res.json(opportunity);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update opportunity
// @route   PUT /api/opportunities/:id
const updateOpportunity = async (req, res) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id);
        if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
        if (opportunity.ngoId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }
        const { title, description, location, skills, duration, deadline, status } = req.body;
        opportunity.title = title || opportunity.title;
        opportunity.description = description || opportunity.description;
        opportunity.location = location || opportunity.location;
        opportunity.skills = skills !== undefined
            ? (Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim()))
            : opportunity.skills;
        opportunity.duration = duration || opportunity.duration;
        opportunity.deadline = deadline ? new Date(deadline) : opportunity.deadline;
        opportunity.status = status || opportunity.status;
        await opportunity.save();
        res.json(opportunity);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete opportunity
// @route   DELETE /api/opportunities/:id
const deleteOpportunity = async (req, res) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id);
        if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
        if (opportunity.ngoId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }
        await opportunity.deleteOne();
        await Application.deleteMany({ opportunityId: req.params.id });
        res.json({ message: 'Opportunity removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get applicants for opportunity
// @route   GET /api/opportunities/:id/applications
const getOpportunityApplications = async (req, res) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id);
        if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
        if (opportunity.ngoId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }
        const applications = await Application.find({ opportunityId: req.params.id })
            .populate('volunteerId', 'email')
            .sort({ createdAt: -1 });

        const VolunteerProfile = require('../models/VolunteerProfile');
        const vIds = applications.map(a => a.volunteerId._id);
        const profiles = await VolunteerProfile.find({ userId: { $in: vIds } });
        const profileMap = {};
        profiles.forEach(p => profileMap[p.userId.toString()] = p);

        const result = applications.map(a => ({
            ...a.toObject(),
            volunteerProfile: profileMap[a.volunteerId._id.toString()] || null,
        }));

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOpportunity,
    browseOpportunities,
    getNGOOpportunities,
    getOpportunity,
    updateOpportunity,
    deleteOpportunity,
    getOpportunityApplications,
};
