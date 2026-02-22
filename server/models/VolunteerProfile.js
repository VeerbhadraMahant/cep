const mongoose = require('mongoose');

const volunteerProfileSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
        name: { type: String, required: true, trim: true },
        bio: { type: String, default: '' },
        skills: [{ type: String }],
        interests: [{ type: String }],
        availability: { type: String, enum: ['weekdays', 'weekends', 'evenings', 'flexible', 'full-time'], default: 'flexible' },
        location: { type: String, default: '' },
        phone: { type: String, default: '' },
        photo: { type: String, default: '' },
        socials: {
            linkedin: { type: String, default: '' },
            github: { type: String, default: '' },
            twitter: { type: String, default: '' },
            website: { type: String, default: '' },
        },
        resumeUrl: { type: String, default: '' },
        resumeName: { type: String, default: '' },
        languages: [{ type: String }],
        education: [{
            degree: { type: String },
            institution: { type: String },
            year: { type: String },
        }],
        experience: [{
            title: { type: String },
            organization: { type: String },
            years: { type: String },
        }],
    },
    { timestamps: true }
);

module.exports = mongoose.model('VolunteerProfile', volunteerProfileSchema);
