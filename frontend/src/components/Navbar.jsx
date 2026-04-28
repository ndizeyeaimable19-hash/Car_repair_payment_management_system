// src/components/Navbar.jsx

import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function Navbar() {
  // useNavigate() gives us a function to redirect the user
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // Send logout request to backend — destroys the session
      await API.post('/auth/logout');

      // Remove login flag from localStorage
      localStorage.removeItem('isLoggedIn');

      // Redirect to Login page
      navigate('/');
    } catch (error) {
      alert('Logout failed');
    }
  };

  return (
    <nav style={{ background: '#1F4E79', padding: '12px 24px', display: 'flex', gap: '20px', alignItems: 'center' }}>
      <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>CRPMS</span>

      {/* Link navigates without reloading the page */}
      <Link to='/dashboard'   style={{ color: '#BDD7EE' }}>Dashboard</Link>
      <Link to='/add-car'     style={{ color: '#BDD7EE' }}>Add Car</Link>
      <Link to='/add-service' style={{ color: '#BDD7EE' }}>Add Service</Link>
      <Link to='/add-record'  style={{ color: '#BDD7EE' }}>Add Record</Link>
      <Link to='/add-payment' style={{ color: '#BDD7EE' }}>Add Payment</Link>
      <Link to='/records'     style={{ color: '#BDD7EE' }}>Records</Link>
      <Link to='/report'      style={{ color: '#BDD7EE' }}>Report</Link>

      <button onClick={handleLogout} style={{ marginLeft: 'auto', background: '#E74C3C', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
