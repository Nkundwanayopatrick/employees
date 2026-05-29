import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import API from '../api/axios';

function Login() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [error, setError] = useState('');
  const [regErrors, setRegErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  React.useEffect(() => {
    if (searchParams.get('registered') === 'true') {
      setSuccessMessage('Registration successful! Please login with your credentials.');
      setIsRegistering(false);
    }
  }, [searchParams]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/auth', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      navigate('/employee');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  const validateRegistration = () => {
    const errors = {};
    if (!regName.trim()) errors.name = 'Full name is required';
    if (!regEmail.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail)) errors.email = 'Invalid email format';
    if (!regPassword) errors.password = 'Password is required';
    else if (regPassword.length < 8) errors.password = 'Password must be at least 8 characters';
    if (!regConfirm) errors.confirm = 'Please confirm your password';
    else if (regPassword !== regConfirm) errors.confirm = 'Passwords do not match';
    return errors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegErrors({});
    setError('');
    const errors = validateRegistration();
    if (Object.keys(errors).length > 0) {
      setRegErrors(errors);
      return;
    }
    try {
      await API.post('/auth/register', { name: regName, email: regEmail, password: regPassword });
      navigate('/?registered=true');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError('');
    setSuccessMessage('');
    setRegErrors({});
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-900">SmartPark</h1>
          <p className="text-gray-600 mt-2">Employee Payroll Management System</p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {successMessage}
          </div>
        )}

        {!isRegistering ? (
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Username / Email</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-900 text-white py-2 rounded hover:bg-blue-800"
            >
              Login
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={toggleMode}
                className="text-blue-700 hover:underline font-medium"
              >
                Register here
              </button>
            </p>

            <p className="text-center text-xs text-gray-400 mt-2">
              Default: admin / admin123
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-blue-500 ${regErrors.name ? 'border-red-500' : 'border-gray-300'}`}
                required
              />
              {regErrors.name && <p className="text-red-500 text-xs mt-1">{regErrors.name}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-blue-500 ${regErrors.email ? 'border-red-500' : 'border-gray-300'}`}
                required
              />
              {regErrors.email && <p className="text-red-500 text-xs mt-1">{regErrors.email}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
              <input
                type="password"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-blue-500 ${regErrors.password ? 'border-red-500' : 'border-gray-300'}`}
                required
              />
              {regErrors.password && <p className="text-red-500 text-xs mt-1">{regErrors.password}</p>}
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2">Confirm Password</label>
              <input
                type="password"
                value={regConfirm}
                onChange={(e) => setRegConfirm(e.target.value)}
                className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-blue-500 ${regErrors.confirm ? 'border-red-500' : 'border-gray-300'}`}
                required
              />
              {regErrors.confirm && <p className="text-red-500 text-xs mt-1">{regErrors.confirm}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-600"
            >
              Register
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">
              Already have an account?{' '}
              <button
                type="button"
                onClick={toggleMode}
                className="text-blue-700 hover:underline font-medium"
              >
                Login here
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
