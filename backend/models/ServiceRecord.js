// filepath: c:\Users\user\Documents\CRPMS\models\ServiceRecord.js
const mongoose = require('mongoose');

const ServiceRecordSchema = new mongoose.Schema({
    RecordNumber: {
        type: String,
        required: true,
        unique: true
    },
    CarPlate: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Car',
        required: true
    },
    ServiceCode: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    ServiceDate: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('ServiceRecord', ServiceRecordSchema);