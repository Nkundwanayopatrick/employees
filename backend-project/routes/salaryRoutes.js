const express = require('express');
const router = express.Router();
const Salary = require('../models/Salary');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  try {
    const { employeeNumber, departmentCode, grossSalary, totalDeduction, netSalary, month } = req.body;

    const salary = new Salary({
      employeeNumber,
      departmentCode,
      grossSalary,
      totalDeduction,
      netSalary,
      month
    });

    const savedSalary = await salary.save();
    res.status(201).json(savedSalary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const salaries = await Salary.find();
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const salary = await Salary.findById(req.params.id);
    if (!salary) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    res.json(salary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const { employeeNumber, departmentCode, grossSalary, totalDeduction, netSalary, month } = req.body;

    const updatedSalary = await Salary.findByIdAndUpdate(
      req.params.id,
      { employeeNumber, departmentCode, grossSalary, totalDeduction, netSalary, month },
      { new: true, runValidators: true }
    );

    if (!updatedSalary) {
      return res.status(404).json({ message: 'Salary record not found' });
    }

    res.json(updatedSalary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const deletedSalary = await Salary.findByIdAndDelete(req.params.id);

    if (!deletedSalary) {
      return res.status(404).json({ message: 'Salary record not found' });
    }

    res.json({ message: 'Salary record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
