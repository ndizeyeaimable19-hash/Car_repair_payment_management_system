const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
    PaymentNumber: {
        type: String,
        required: true,
        unique: true
    },
    AmountPaid: {
        type: Number,
        required: true
    },
    PaymentDate: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Payment', PaymentSchema);