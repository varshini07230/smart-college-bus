const router = require('express').Router();
const Trip = require('../models/Trip');
router.get('/', async (req, res) => { try { const filter = {}; if (req.query.busNumber) filter.busNumber = req.query.busNumber; if (req.query.driverName) filter.driverName = req.query.driverName; res.json(await Trip.find(filter).sort({ tripDate: -1 })); } catch (e) { res.status(500).json({ message: e.message }); } });
router.post('/', async (req, res) => { try { res.status(201).json(await Trip.create(req.body)); } catch (e) { res.status(400).json({ message: e.message }); } });
router.patch('/:id/status', async (req, res) => { try { if (!['Upcoming', 'Active', 'Completed'].includes(req.body.status)) return res.status(400).json({ message: 'Invalid trip status' }); const trip = await Trip.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }); if (!trip) return res.status(404).json({ message: 'Trip not found' }); res.json(trip); } catch (e) { res.status(400).json({ message: e.message }); } });
module.exports = router;
