const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Department = require('./models/Department');

dotenv.config();

const departments = [
  { departmentCode: 'CW', departmentName: 'Carwash', grossSalary: 300000 },
  { departmentCode: 'ST', departmentName: 'Stock', grossSalary: 200000 },
  { departmentCode: 'MC', departmentName: 'Mechanic', grossSalary: 450000 },
  { departmentCode: 'ADMS', departmentName: 'Administration Staff', grossSalary: 600000 }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    await Department.deleteMany({});
    console.log('Existing departments cleared');

    await Department.insertMany(departments);
    console.log('Departments seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();
