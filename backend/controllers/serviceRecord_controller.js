
const ServiceRecord = require('../models/ServiceRecord');
const Service = require('../models/service');
const Car = require('../models/Car');
 
const insertServiceRecord = async (req, res) => {
  try {
    const { RecordNumber, CarPlate, ServiceCode, ServiceDate } = req.body;
 
    if (!RecordNumber || !CarPlate || !ServiceCode) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }
 
    const carExists = await Car.findById(CarPlate);
    if (!carExists) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    const serviceExists = await Service.findById(ServiceCode);
    if (!serviceExists) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
 
    const record = await ServiceRecord.create({
      RecordNumber,
      CarPlate,     
      ServiceCode,  
      ServiceDate: ServiceDate || new Date()
    });
 
    res.status(201).json({ success: true, message: 'Record created', data: record });
 
  } catch (error) {
    
    res.status(500).json({ success: false, message: error.message });
  }
};
 
const getAllServiceRecords = async (req, res) => {
  try {
   
    const records = await ServiceRecord
      .find({})
      .populate('CarPlate', 'PlateNumber Model DriverPhone MechanicName')
      .populate('ServiceCode', 'ServiceName ServicePrice')
      .sort({ ServiceDate: -1 }); 
 
    res.json({ success: true, count: records.length, data: records });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
const getServiceRecordById = async (req, res) => {
  try {
    const record = await ServiceRecord
      .findById(req.params.id)
      .populate('CarPlate')
      .populate('ServiceCode');
 
    if (!record) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
 
    res.json({ success: true, data: record });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
const updateServiceRecord = async (req, res) => {
  try {
    const { ServiceDate, CarPlate, ServiceCode } = req.body;
 
    const record = await ServiceRecord.findByIdAndUpdate(
      req.params.id,
      { ServiceDate, CarPlate, ServiceCode },
      { new: true, runValidators: true }
    );
 
    if (!record) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
 
    res.json({ success: true, message: 'Record updated', data: record });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
const deleteServiceRecord = async (req, res) => {
  try {
    const record = await ServiceRecord.findByIdAndDelete(req.params.id);
 
    if (!record) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
 
    res.json({ success: true, message: 'Record deleted successfully' });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
module.exports = {
  insertServiceRecord,
  getAllServiceRecords,
  getServiceRecordById,
  updateServiceRecord,
  deleteServiceRecord
};
