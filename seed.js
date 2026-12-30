require('dotenv').config();
const mongoose = require('mongoose');
const Bus = require('./models/Bus');
const Route = require('./models/Route');
const User = require('./models/User');
const Trip = require('./models/Trip');
async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campusbus');
  await Promise.all([Bus.deleteMany({}), Route.deleteMany({}), User.deleteMany({}), Trip.deleteMany({})]);
  await Bus.insertMany([
    { busNumber: 'CB-08', routeName: 'North Gate Loop', driverName: 'R. Kumar', status: 'Active', capacity: 40 },
    { busNumber: 'CB-12', routeName: 'East Residency', driverName: 'S. Prakash', status: 'Active', capacity: 40 },
    { busNumber: 'CB-03', routeName: 'City Centre Route', driverName: 'M. Anand', status: 'Maintenance', capacity: 40 },
    { busNumber: 'CB-16', routeName: 'West Hostel Line', driverName: 'K. Suresh', status: 'Delayed', capacity: 40 }
  ]);
  await Route.insertMany([
    { routeName: 'North Gate Loop', busNumber: 'CB-08', stops: [{ name: 'North Gate', scheduledTime: '08:15 AM' }, { name: 'Library Junction', scheduledTime: '08:25 AM' }, { name: 'Main Campus', scheduledTime: '08:40 AM' }] },
    { routeName: 'East Residency', busNumber: 'CB-12', stops: [{ name: 'East Residency', scheduledTime: '08:15 AM' }, { name: 'Main Campus', scheduledTime: '08:40 AM' }] }
  ]);
  await User.insertMany([
    { name: 'Varsha Admin', email: 'admin@campusbus.demo', role: 'admin' },
    { name: 'Alex Student', email: 'student@campusbus.demo', role: 'student', busNumber: 'CB-08' },
    { name: 'R. Kumar', email: 'driver@campusbus.demo', role: 'driver', busNumber: 'CB-08' }
  ]);
  await Trip.create({ busNumber: 'CB-08', driverName: 'R. Kumar', routeName: 'North Gate Loop', passengers: 32, status: 'Upcoming' });
  console.log('Demo data inserted.'); await mongoose.disconnect();
}
seed().catch(err => { console.error(err); process.exit(1); });
