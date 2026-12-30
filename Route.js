const mongoose = require('mongoose');
const routeSchema = new mongoose.Schema({
  routeName: { type: String, required: true, trim: true },
  busNumber: { type: String, required: true, trim: true },
  stops: [{ name: { type: String, required: true }, scheduledTime: { type: String, required: true } }]
}, { timestamps: true });
module.exports = mongoose.model('Route', routeSchema);
