import React, { useState, useEffect } from 'react';
import API from '../api/axios';

function SalaryForm() {
  const [formData, setFormData] = useState({
    employeeNumber: '',
    departmentCode: '',
    grossSalary: '',
    totalDeduction: '',
    netSalary: '',
    month: ''
  });
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(true);

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchSalaries = async () => {
    try {
      const res = await API.get('/salaries');
      setSalaries(res.data);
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

  const fetchDepartments = async () => {
    try {
      const res = await API.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    const name = e.target.name;

    if (name === 'employeeNumber') {
      const emp = employees.find(e => e.employeeNumber === value);
      if (emp) {
        const dept = departments.find(d => d.departmentCode === emp.departmentCode);
        const gross = dept ? dept.grossSalary : 0;
        const deduction = Number(formData.totalDeduction) || 0;
        setFormData({
          ...formData,
          employeeNumber: value,
          departmentCode: emp.departmentCode,
          grossSalary: gross,
          netSalary: gross - deduction
        });
      } else {
        setFormData({ ...formData, [name]: value });
      }
    } else {
      const updated = { ...formData, [name]: value };
      if (name === 'totalDeduction' || name === 'grossSalary') {
        const gross = name === 'grossSalary' ? Number(value) : Number(formData.grossSalary);
        const deduction = name === 'totalDeduction' ? Number(value) : Number(formData.totalDeduction);
        updated.netSalary = gross - deduction;
      }
      setFormData(updated);
    }
  };

  const resetForm = () => {
    setFormData({
      employeeNumber: '',
      departmentCode: '',
      grossSalary: '',
      totalDeduction: '',
      netSalary: '',
      month: ''
    });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/salaries/${editId}`, {
          ...formData,
          grossSalary: Number(formData.grossSalary),
          totalDeduction: Number(formData.totalDeduction),
          netSalary: Number(formData.netSalary)
        });
        setMessage({ type: 'success', text: 'Salary updated successfully!' });
        setEditId(null);
      } else {
        await API.post('/salaries', {
          ...formData,
          grossSalary: Number(formData.grossSalary),
          totalDeduction: Number(formData.totalDeduction),
          netSalary: Number(formData.netSalary)
        });
        setMessage({ type: 'success', text: 'Salary added successfully!' });
      }
      resetForm();
      fetchSalaries();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error saving salary' });
    }
  };

  const handleEdit = (salary) => {
    setFormData({
      employeeNumber: salary.employeeNumber,
      departmentCode: salary.departmentCode,
      grossSalary: salary.grossSalary,
      totalDeduction: salary.totalDeduction,
      netSalary: salary.netSalary,
      month: salary.month
    });
    setEditId(salary._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this salary record?')) {
      try {
        await API.delete(`/salaries/${id}`);
        setMessage({ type: 'success', text: 'Salary record deleted successfully!' });
        fetchSalaries();
      } catch (err) {
        setMessage({ type: 'error', text: 'Error deleting salary' });
      }
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">Salary Management</h2>

      {message.text && (
        <div className={`px-4 py-3 rounded mb-4 ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-400' : 'bg-red-100 text-red-700 border border-red-400'}`}>
          {message.text}
        </div>
      )}

      <div className="mb-4">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-800"
        >
          {showForm ? 'Hide Form' : 'Add New Salary'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4">{editId ? 'Update Salary' : 'Add Salary'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Employee</label>
                <select name="employeeNumber" value={formData.employeeNumber} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required>
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp._id} value={emp.employeeNumber}>{emp.employeeNumber} - {emp.firstName} {emp.lastName}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Department</label>
                <input type="text" name="departmentCode" value={formData.departmentCode} className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100" readOnly />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Month</label>
                <input type="month" name="month" value={formData.month} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Gross Salary (RWF)</label>
                <input type="number" name="grossSalary" value={formData.grossSalary} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required readOnly />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Total Deduction (RWF)</label>
                <input type="number" name="totalDeduction" value={formData.totalDeduction} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-1">Net Salary (RWF)</label>
                <input type="number" name="netSalary" value={formData.netSalary} className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100" readOnly />
              </div>
            </div>

            <div className="mt-4 flex space-x-4">
              <button type="submit" className="bg-blue-900 text-white px-6 py-2 rounded hover:bg-blue-800">
                {editId ? 'Update Salary' : 'Save Salary'}
              </button>
              {editId && (
                <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">Cancel</button>
              )}
            </div>
          </form>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md overflow-auto">
        <h3 className="text-lg font-bold text-gray-700 mb-4">Salary Records</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Employee</th>
              <th className="p-2 text-left">Dept</th>
              <th className="p-2 text-right">Gross Salary</th>
              <th className="p-2 text-right">Deduction</th>
              <th className="p-2 text-right">Net Salary</th>
              <th className="p-2 text-left">Month</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {salaries.map((sal) => (
              <tr key={sal._id} className="border-b hover:bg-gray-50">
                <td className="p-2">{sal.employeeNumber}</td>
                <td className="p-2">{sal.departmentCode}</td>
                <td className="p-2 text-right">{sal.grossSalary.toLocaleString()}</td>
                <td className="p-2 text-right">{sal.totalDeduction.toLocaleString()}</td>
                <td className="p-2 text-right font-bold">{sal.netSalary.toLocaleString()}</td>
                <td className="p-2">{sal.month}</td>
                <td className="p-2 text-center">
                  <button onClick={() => handleEdit(sal)} className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600 text-xs">Edit</button>
                  <button onClick={() => handleDelete(sal._id)} className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-xs">Delete</button>
                </td>
              </tr>
            ))}
            {salaries.length === 0 && (
              <tr><td colSpan="7" className="p-2 text-center text-gray-500">No salary records found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SalaryForm;
