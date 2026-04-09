
const Payment = require('../models/Payment');
const ServiceRecord = require('../models/ServiceRecord');
 
const insertPayment = async (req, res) => {
  try {
    const { PaymentNumber, ServiceRecord: recordId, AmountPaid, PaymentDate, ReceivedBy } = req.body;
 
    if (!PaymentNumber || !recordId || !AmountPaid || !ReceivedBy) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }
 
    const record = await ServiceRecord.findById(recordId);
    if (!record) {
      return res.status(404).json({ success: false, message: 'ServiceRecord not found' });
    }
 
    const payment = await Payment.create({
      PaymentNumber,
      ServiceRecord: recordId,
      AmountPaid,
      PaymentDate: PaymentDate || new Date(),
      ReceivedBy  // 
    });
 
    res.status(201).json({ success: true, message: 'Payment recorded', data: payment });
 
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'Payment number already exists' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};
 
const generateBill = async (req, res) => {
  try {
    const payment = await Payment
      .findById(req.params.paymentId)
      .populate({
        path: 'ServiceRecord',          
        populate: [
          { path: 'CarPlate' },         
          { path: 'ServiceCode' }      
        ]
      });
 
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }
 
    const bill = {
      title: 'SMARTPARK GARAGE - CAR REPAIR BILL',
      location: 'Rubavu District, Western Province, Rwanda',
      billNumber: payment.PaymentNumber,
      paymentDate: payment.PaymentDate,

      car: {
        plateNumber: payment.ServiceRecord.CarPlate.PlateNumber,
        model: payment.ServiceRecord.CarPlate.Model,
        type: payment.ServiceRecord.CarPlate.type,
        year: payment.ServiceRecord.CarPlate.ManufacturingYear,
        driverPhone: payment.ServiceRecord.CarPlate.DriverPhone
      },
 
      service: {
        serviceName: payment.ServiceRecord.ServiceCode.ServiceName,
        servicePrice: payment.ServiceRecord.ServiceCode.ServicePrice,
        serviceDate: payment.ServiceRecord.ServiceDate
      },
 
      amountPaid: payment.AmountPaid,

      receivedBy: payment.ReceivedBy,
 
      status: 'PAID'
    };
 
    res.json({ success: true, bill });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 

const monthlyReport = async (req, res) => {
  try {
    
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const month = parseInt(req.query.month) || new Date().getMonth() + 1;
 
    
    const startDate = new Date(year, month - 1, 1);    
    const endDate   = new Date(year, month, 1);         
 
    
    const report = await Payment.aggregate([
 
     
      {
        $match: {
          PaymentDate: { $gte: startDate, $lt: endDate }
          // $gte = greater than or equal (>=)
          // $lt  = less than (<)
        }
      },
 
      
      {
        $lookup: {
          from: 'servicerecords',   
          localField: 'ServiceRecord', 
          foreignField: '_id',      
          as: 'recordData'          
        }
      },
 
      
      { $unwind: '$recordData' },
 
      
      {
        $lookup: {
          from: 'services',
          localField: 'recordData.ServiceCode',
          foreignField: '_id',
          as: 'serviceData'
        }
      },
      { $unwind: '$serviceData' },
 
      
      {
        $lookup: {
          from: 'cars',
          localField: 'recordData.CarPlate',
          foreignField: '_id',
          as: 'carData'
        }
      },
      { $unwind: '$carData' },
 
      
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$PaymentDate' } },
            service: '$serviceData.ServiceName'
          },
          totalRevenue: { $sum: '$AmountPaid' }, 
          totalCars:    { $sum: 1 },              
          payments: {
            $push: {
              paymentNumber: '$PaymentNumber',
              carPlate: '$carData.PlateNumber',
              amountPaid: '$AmountPaid',
              receivedBy: '$ReceivedBy'
            }
          }
        }
      },
 

      { $sort: { '_id.date': 1 } }
    ]);
 
    
    const grandTotal = report.reduce((sum, r) => sum + r.totalRevenue, 0);
 
    res.json({
      success: true,
      period: `${year}-${String(month).padStart(2, '0')}`,
      grandTotal,
      reportData: report
    });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
module.exports = { insertPayment, generateBill, monthlyReport };
