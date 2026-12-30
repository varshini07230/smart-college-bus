const mongoose = require('mongoose');
const tripSchema = new mongoose.Schema({
  busNumber: { type: String, required: true },
  driverName: { type: String, required: true },
  routeName: { type: String, required: true },
  passengers: { type: Number, default: 0, min: 0 },
  status: { type: String, enum: ['Upcoming', 'Active', 'Completed'], default: 'Upcoming' },
  tripDate: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('Trip', tripSchema);
