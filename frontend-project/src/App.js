import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import EmployeeForm from './components/EmployeeForm';
import DepartmentForm from './components/DepartmentForm';
import SalaryForm from './components/SalaryForm';
import Reports from './components/Reports';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/" />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/*" element={
          <PrivateRoute>
            <div className="min-h-screen bg-gray-100">
              <Navbar />
              <div className="max-w-7xl mx-auto">
                <Routes>
                  <Route path="/employee" element={<EmployeeForm />} />
                  <Route path="/department" element={<DepartmentForm />} />
                  <Route path="/salary" element={<SalaryForm />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="*" element={<Navigate to="/employee" />} />
                </Routes>
              </div>
            </div>
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
