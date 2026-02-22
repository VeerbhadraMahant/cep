const mongoose = require('mongoose');

const opportunitySchema = new mongoose.Schema(
    {
        ngoId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        location: { type: String, required: true },
        skills: [{ type: String }],
        duration: { type: String, required: true }, // e.g. "2 weeks", "3 months"
        deadline: { type: Date, required: true },
        status: {
            type: String,
            enum: ['open', 'closed'],
            default: 'open',
        },
        applicationCount: { type: Number, default: 0 },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Opportunity', opportunitySchema);
