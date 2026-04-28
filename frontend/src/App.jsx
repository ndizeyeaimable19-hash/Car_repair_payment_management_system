// src/App.jsx

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// Import all page components
import Login          from './pages/Login';
import Dashboard      from './pages/Dashboard';
import CarForm        from './pages/Carform';
import ServiceForm    from './pages/ServiceForm';
import RecordForm     from './pages/RecordForm';
import PaymentForm    from './pages/PaymentForm';
import Records        from './pages/Records';
import BillView       from './pages/BillView';
import MonthlyReport  from './pages/MonthlyReport';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    // BrowserRouter enables URL-based navigation
    <BrowserRouter>
      <Routes>
        {/* Public route — anyone can access */}
        <Route path='/'         element={<Login />} />

        {/* Protected routes — must be logged in */}
        {/* ProtectedRoute checks if user is logged in */}
        <Route path='/dashboard'      element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path='/add-car'        element={<ProtectedRoute><CarForm /></ProtectedRoute>} />
        <Route path='/add-service'    element={<ProtectedRoute><ServiceForm /></ProtectedRoute>} />
        <Route path='/add-record'     element={<ProtectedRoute><RecordForm /></ProtectedRoute>} />
        <Route path='/add-payment'    element={<ProtectedRoute><PaymentForm /></ProtectedRoute>} />
        <Route path='/records'        element={<ProtectedRoute><Records /></ProtectedRoute>} />
        <Route path='/bill/:id'       element={<ProtectedRoute><BillView /></ProtectedRoute>} />
        <Route path='/report'         element={<ProtectedRoute><MonthlyReport /></ProtectedRoute>} />
        <Route path='*'               element={<NotFound />} />

        {/* Fallback: any unknown URL redirects to login */}
        <Route path='*' element={<Navigate to='/' />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
