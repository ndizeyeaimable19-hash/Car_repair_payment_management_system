import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/Api';

function Login() {
  // 'user' holds the current values typed into the form
  // setUser updates those values
  const [user, setUser] = useState({ username: '', password: '' });

  // 'error' holds any error message to show the user
  const [error, setError] = useState('');

  // 'loading' prevents double-clicking the button
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // handleLogin is called when the user clicks the Login button
  const handleLogin = async () => {
    // Clear previous error
    setError('');

    // Basic validation — check that fields are not empty
    if (!user.username || !user.password) {
      setError('Please enter both username and password');
      return; // Stop — do not send request
    }

    setLoading(true); // Show loading state

    try {
      // API.post sends: POST http://localhost:5000/api/auth/login
      // The second argument { ...user } sends username and password
      const response = await API.post('/auth/login', user);

      // On success: response.data.success === true
      if (response.data.success) {
        // Save login state in localStorage
        // localStorage persists even if the page is refreshed
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', response.data.username);

        // Redirect to Dashboard page
        navigate('/dashboard');
      }
    } catch (err) {
      // err.response.data.message = error message from backend
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f4f8' }}>
      <div style={{ background: 'white', padding: '40px', borderRadius: '8px', width: '360px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', color: '#1F4E79', marginBottom: '24px' }}>CRPMS Login</h2>

        {/* Show error message if it exists */}
        {error && <p style={{ color: 'red', marginBottom: '12px' }}>{error}</p>}

        <input
          placeholder='Username'
          value={user.username}
          // onChange runs every time the user types a character
          // spread operator {...user} keeps the old values
          // username: e.target.value updates only the username
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          style={{ width: '100%', padding: '10px', marginBottom: '12px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }}
        />

        <input
          type='password'
          placeholder='Password'
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          style={{ width: '100%', padding: '10px', marginBottom: '16px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{ width: '100%', padding: '12px', background: '#1F4E79', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' }}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </div>
    </div>
  );
}

export default Login;
