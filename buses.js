const router = require('express').Router();
const Bus = require('../models/Bus');
router.get('/', async (req, res) => { try { res.json(await Bus.find().sort({ busNumber: 1 })); } catch (e) { res.status(500).json({ message: e.message }); } });
router.post('/', async (req, res) => { try { const bus = await Bus.create(req.body); res.status(201).json(bus); } catch (e) { res.status(400).json({ message: e.code === 11000 ? 'That bus number already exists.' : e.message }); } });
router.put('/:id', async (req, res) => { try { const bus = await Bus.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!bus) return res.status(404).json({ message: 'Bus not found' }); res.json(bus); } catch (e) { res.status(400).json({ message: e.message }); } });
router.delete('/:id', async (req, res) => { try { const bus = await Bus.findByIdAndDelete(req.params.id); if (!bus) return res.status(404).json({ message: 'Bus not found' }); res.json({ message: 'Bus deleted' }); } catch (e) { res.status(500).json({ message: e.message }); } });
module.exports = router;
