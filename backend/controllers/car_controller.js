
const Car = require('../models/Car');
 
const insertCar = async (req, res) => {
  try {
    
    const {
      PlateNumber,
      type,
      Model,
      ManufacturingYear,
      DriverPhone,
      MechanicName
    } = req.body;
 
    if (!PlateNumber || !type || !Model || !ManufacturingYear || !DriverPhone || !MechanicName) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }
 
    const car = await Car.create({
      PlateNumber,
      type,
      Model,
      ManufacturingYear,
      DriverPhone,
      MechanicName
    });

    res.status(201).json({
      success: true,
      message: 'Car registered successfully',
      data: car 
    });
 
  } catch (error) {
    
    // if (error.code === 11000) {
    //   return res.status(400).json({
    //     success: false,
    //     message: 'A car with this plate number already exists'
    //   });
    // }
    res.status(500).json({ success: false, message: error.message });
  }
};
 
module.exports = { insertCar };
