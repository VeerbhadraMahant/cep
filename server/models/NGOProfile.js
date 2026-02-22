const mongoose = require('mongoose');

const ngoProfileSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,
        },
        name: { type: String, required: true, trim: true },
        description: { type: String, default: '' },
        location: { type: String, default: '' },
        focusAreas: [{ type: String }],
        contactEmail: { type: String, default: '' },
        website: { type: String, default: '' },
        phone: { type: String, default: '' },
        logoUrl: { type: String, default: '' },
    },
    { timestamps: true }
);

module.exports = mongoose.model('NGOProfile', ngoProfileSchema);
