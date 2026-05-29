import React, { useState, useEffect } from 'react';
import API from '../api/axios';

function Reports() {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filterMonth, setFilterMonth] = useState('');
  const [filterDept, setFilterDept] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [salRes, empRes, deptRes] = await Promise.all([
        API.get('/salaries'),
        API.get('/employees'),
        API.get('/departments')
      ]);
      setSalaries(salRes.data);
      setEmployees(empRes.data);
      setDepartments(deptRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getEmployeeName = (empNo) => {
    const emp = employees.find(e => e.employeeNumber === empNo);
    return emp ? `${emp.firstName} ${emp.lastName}` : empNo;
  };

  const getDepartmentName = (code) => {
    const dept = departments.find(d => d.departmentCode === code);
    return dept ? dept.departmentName : code;
  };

  const filteredSalaries = salaries.filter(sal => {
    let match = true;
    if (filterMonth && sal.month !== filterMonth) match = false;
    if (filterDept && sal.departmentCode !== filterDept) match = false;
    return match;
  });

  const totalGross = filteredSalaries.reduce((sum, s) => sum + s.grossSalary, 0);
  const totalDeductions = filteredSalaries.reduce((sum, s) => sum + s.totalDeduction, 0);
  const totalNet = filteredSalaries.reduce((sum, s) => sum + s.netSalary, 0);

  const months = [...new Set(salaries.map(s => s.month))].sort();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">Payroll Reports</h2>

      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-1">Filter by Month</label>
            <select value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded">
              <option value="">All Months</option>
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-1">Filter by Department</label>
            <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded">
              <option value="">All Departments</option>
              {departments.map(d => <option key={d.departmentCode} value={d.departmentCode}>{d.departmentCode} - {d.departmentName}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={() => { setFilterMonth(''); setFilterDept(''); }} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">Clear Filters</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-900 text-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-bold">Total Gross Salary</h3>
          <p className="text-2xl font-bold mt-2">{totalGross.toLocaleString()} RWF</p>
        </div>
        <div className="bg-red-700 text-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-bold">Total Deductions</h3>
          <p className="text-2xl font-bold mt-2">{totalDeductions.toLocaleString()} RWF</p>
        </div>
        <div className="bg-green-700 text-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-bold">Total Net Salary</h3>
          <p className="text-2xl font-bold mt-2">{totalNet.toLocaleString()} RWF</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md overflow-auto">
        <h3 className="text-lg font-bold text-gray-700 mb-4">Detailed Report</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Employee</th>
              <th className="p-2 text-left">Department</th>
              <th className="p-2 text-right">Gross Salary</th>
              <th className="p-2 text-right">Deduction</th>
              <th className="p-2 text-right">Net Salary</th>
              <th className="p-2 text-left">Month</th>
            </tr>
          </thead>
          <tbody>
            {filteredSalaries.map((sal) => (
              <tr key={sal._id} className="border-b hover:bg-gray-50">
                <td className="p-2">{getEmployeeName(sal.employeeNumber)}</td>
                <td className="p-2">{getDepartmentName(sal.departmentCode)}</td>
                <td className="p-2 text-right">{sal.grossSalary.toLocaleString()}</td>
                <td className="p-2 text-right">{sal.totalDeduction.toLocaleString()}</td>
                <td className="p-2 text-right font-bold">{sal.netSalary.toLocaleString()}</td>
                <td className="p-2">{sal.month}</td>
              </tr>
            ))}
            {filteredSalaries.length === 0 && (
              <tr><td colSpan="6" className="p-2 text-center text-gray-500">No records found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;
