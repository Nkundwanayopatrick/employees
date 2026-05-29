import React, { useState, useEffect } from 'react';
import API from '../api/axios';

function DepartmentForm() {
  const [formData, setFormData] = useState({
    departmentCode: '',
    departmentName: '',
    grossSalary: ''
  });
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await API.get('/departments');
      setDepartments(res.data);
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
      await API.post('/departments', { ...formData, grossSalary: Number(formData.grossSalary) });
      setMessage({ type: 'success', text: 'Department added successfully!' });
      setFormData({ departmentCode: '', departmentName: '', grossSalary: '' });
      fetchDepartments();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error adding department' });
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">Department Management</h2>

      {message.text && (
        <div className={`px-4 py-3 rounded mb-4 ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-400' : 'bg-red-100 text-red-700 border border-red-400'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Department Code</label>
                <input type="text" name="departmentCode" value={formData.departmentCode} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" placeholder="e.g. CW, ST, MC, ADMS" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Department Name</label>
                <input type="text" name="departmentName" value={formData.departmentName} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Gross Salary (RWF)</label>
                <input type="number" name="grossSalary" value={formData.grossSalary} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
            </div>

            <div className="mt-6">
              <button type="submit" className="bg-blue-900 text-white px-6 py-2 rounded hover:bg-blue-800">Save Department</button>
            </div>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md overflow-auto max-h-96">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Registered Departments</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left">Code</th>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-right">Gross Salary (RWF)</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => (
                <tr key={dept._id} className="border-b hover:bg-gray-50">
                  <td className="p-2 font-bold">{dept.departmentCode}</td>
                  <td className="p-2">{dept.departmentName}</td>
                  <td className="p-2 text-right">{dept.grossSalary.toLocaleString()}</td>
                </tr>
              ))}
              {departments.length === 0 && (
                <tr><td colSpan="3" className="p-2 text-center text-gray-500">No departments registered</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DepartmentForm;
