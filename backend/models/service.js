const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
    ServiceCode: {
        type: String,
        required: true,
        unique: true
    },
    ServiceName: {
        type: String,
        required: true
    },
    ServicePrice: {
        type: Number,  // Changed to Number for proper price handling
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Service');  // Removed incorrect collection name; defaults to 'services'