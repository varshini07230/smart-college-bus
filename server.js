require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const busRoutes = require('./routes/buses');
const routeRoutes = require('./routes/routes');
const userRoutes = require('./routes/users');
const tripRoutes = require('./routes/trips');
const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ message: 'CampusBus API is running' }));
app.use('/api/buses', busRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trips', tripRoutes);
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campusbus';
mongoose.connect(MONGODB_URI)
  .then(() => { console.log('Connected to MongoDB'); app.listen(PORT, () => console.log(`CampusBus API: http://localhost:${PORT}`)); })
  .catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
