const Application = require('../models/Application');
const Opportunity = require('../models/Opportunity');

// @desc    Apply to opportunity
// @route   POST /api/applications/:opportunityId
const applyToOpportunity = async (req, res) => {
    try {
        const { opportunityId } = req.params;
        const { coverNote } = req.body;

        const opportunity = await Opportunity.findById(opportunityId);
        if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
        if (opportunity.status === 'closed') return res.status(400).json({ message: 'Opportunity is closed' });
        if (new Date(opportunity.deadline) < new Date()) return res.status(400).json({ message: 'Application deadline has passed' });

        const existing = await Application.findOne({ opportunityId, volunteerId: req.user._id });
        if (existing) return res.status(400).json({ message: 'You have already applied to this opportunity' });

        const application = await Application.create({
            opportunityId,
            volunteerId: req.user._id,
            coverNote: coverNote || '',
        });

        // Increment count
        opportunity.applicationCount += 1;
        await opportunity.save();

        res.status(201).json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get volunteer's own applications
// @route   GET /api/applications/my
const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({ volunteerId: req.user._id })
            .populate({
                path: 'opportunityId',
                populate: { path: 'ngoId', select: 'email' },
            })
            .sort({ createdAt: -1 });

        const NGOProfile = require('../models/NGOProfile');
        const ngoIds = applications
            .filter(a => a.opportunityId)
            .map(a => a.opportunityId.ngoId?._id);
        const profiles = await NGOProfile.find({ userId: { $in: ngoIds } });
        const profileMap = {};
        profiles.forEach(p => profileMap[p.userId.toString()] = p.name);

        const result = applications.map(a => ({
            ...a.toObject(),
            ngoName: a.opportunityId?.ngoId
                ? (profileMap[a.opportunityId.ngoId._id.toString()] || a.opportunityId.ngoId.email)
                : 'Unknown',
        }));

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update application status (NGO)
// @route   PUT /api/applications/:id/status
const updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!['accepted', 'rejected', 'pending'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }
        const application = await Application.findById(req.params.id).populate('opportunityId');
        if (!application) return res.status(404).json({ message: 'Application not found' });

        if (application.opportunityId.ngoId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }
        application.status = status;
        await application.save();
        res.json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { applyToOpportunity, getMyApplications, updateApplicationStatus };
