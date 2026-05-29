const express = require('express');
const router = express.Router();
const Department = require('../models/Department');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  try {
    const { departmentCode, departmentName, grossSalary } = req.body;

    const existingDept = await Department.findOne({ departmentCode });
    if (existingDept) {
      return res.status(400).json({ message: 'Department code already exists' });
    }

    const department = new Department({
      departmentCode,
      departmentName,
      grossSalary
    });

    const savedDepartment = await department.save();
    res.status(201).json(savedDepartment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:code', auth, async (req, res) => {
  try {
    const department = await Department.findOne({ departmentCode: req.params.code });
    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }
    res.json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
