require('dotenv').config();

const express = require('express');
const session = require('express-session');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth_routes');
const carRoutes = require('./routes/car_routes');
const serviceRoutes = require('./routes/service_routes');
const serviceRecordRoutes = require('./routes/serviceRecord_routes');
const paymentRoutes = require('./routes/payment_routes');

const app = express();

connectDB();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    maxAge: 1000 * 60 * 60 * 24
  }
}));

app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/services', serviceRoutes);
// app.use('/api/service-records', serviceRecordRoutes); // Commented out due to previous error
// app.use('/api/payments', paymentRoutes); // Temporarily commented out to fix

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});