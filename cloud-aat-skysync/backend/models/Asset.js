const mongoose = require('mongoose');

const AssetSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add an asset name'],
        trim: true,
    },
    type: {
        type: String,
        required: [true, 'Please add an asset type'],
        enum: ['Server', 'Database', 'Network', 'Storage', 'Service'],
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive', 'Maintenance'],
        default: 'Active',
    },
    location: {
        type: String,
        default: 'Global',
    },
    tags: [String],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Asset', AssetSchema);
