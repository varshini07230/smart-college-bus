const mongoose = require('mongoose');
const busSchema = new mongoose.Schema({
  busNumber: { type: String, required: true, unique: true, trim: true },
  routeName: { type: String, required: true, trim: true },
  driverName: { type: String, default: 'Not assigned', trim: true },
  status: { type: String, enum: ['Active', 'Maintenance', 'Delayed'], default: 'Active' },
  capacity: { type: Number, default: 40, min: 1 }
}, { timestamps: true });
module.exports = mongoose.model('Bus', busSchema);
