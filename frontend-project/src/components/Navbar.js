import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/');
  };

  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-xl font-bold">SmartPark - EPMS</h1>
            <div className="flex space-x-4">
              <Link to="/employee" className="hover:bg-blue-700 px-3 py-2 rounded">Employee</Link>
              <Link to="/department" className="hover:bg-blue-700 px-3 py-2 rounded">Department</Link>
              <Link to="/salary" className="hover:bg-blue-700 px-3 py-2 rounded">Salary</Link>
              <Link to="/reports" className="hover:bg-blue-700 px-3 py-2 rounded">Reports</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm">Welcome, {localStorage.getItem('username')}</span>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
