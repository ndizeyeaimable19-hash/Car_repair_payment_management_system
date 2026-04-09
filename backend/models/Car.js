const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
    PlateNumber:{
        type: String,
        required: true,
        unique: true
    },
    Type:{
        type: String,
        required: true,
        enum:['pickup','bus','sedan','tractor']
    },
    Model:{
        type: String,
        required: true,
        enum:['bmw','dodge','ferrari','lamborghini','benz']
    },
    DriverPhone:{
        type: Number,
        required: true
    },
    ManufacturingYear:{
        type: String,
        required: true
    },
    MechanicName:{
        type: String,
        required: true
    }
},{
    timestamps:true
});
module.exports = mongoose.model('Car',CarSchema);