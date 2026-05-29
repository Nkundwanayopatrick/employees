import React, { useState, useEffect } from 'react';
import API from '../api/axios';

function EmployeeForm() {
  const [formData, setFormData] = useState({
    employeeNumber: '',
    firstName: '',
    lastName: '',
    position: '',
    address: '',
    telephone: '',
    gender: 'Male',
    hiredDate: '',
    departmentCode: 'CW'
  });
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchDepartments();
    fetchEmployees();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await API.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await API.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/employees', formData);
      setMessage({ type: 'success', text: 'Employee added successfully!' });
      setFormData({
        employeeNumber: '',
        firstName: '',
        lastName: '',
        position: '',
        address: '',
        telephone: '',
        gender: 'Male',
        hiredDate: '',
        departmentCode: 'CW'
      });
      fetchEmployees();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error adding employee' });
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">Employee Registration</h2>

      {message.text && (
        <div className={`px-4 py-3 rounded mb-4 ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-400' : 'bg-red-100 text-red-700 border border-red-400'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Employee Number</label>
                <input type="text" name="employeeNumber" value={formData.employeeNumber} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Position</label>
                <input type="text" name="position" value={formData.position} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 text-sm font-bold mb-1">Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Telephone</label>
                <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Hired Date</label>
                <input type="date" name="hiredDate" value={formData.hiredDate} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Department</label>
                <select name="departmentCode" value={formData.departmentCode} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500">
                  {departments.map((dept) => (
                    <option key={dept.departmentCode} value={dept.departmentCode}>{dept.departmentCode} - {dept.departmentName}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6">
              <button type="submit" className="bg-blue-900 text-white px-6 py-2 rounded hover:bg-blue-800">Save Employee</button>
            </div>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md overflow-auto max-h-96">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Registered Employees</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left">No</th>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Department</th>
                <th className="p-2 text-left">Position</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, idx) => (
                <tr key={emp._id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{emp.employeeNumber}</td>
                  <td className="p-2">{emp.firstName} {emp.lastName}</td>
                  <td className="p-2">{emp.departmentCode}</td>
                  <td className="p-2">{emp.position}</td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr><td colSpan="4" className="p-2 text-center text-gray-500">No employees registered</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmployeeForm;
