const router = require('express').Router();
const Route = require('../models/Route');
router.get('/', async (req, res) => { try { res.json(await Route.find().sort({ routeName: 1 })); } catch (e) { res.status(500).json({ message: e.message }); } });
router.post('/', async (req, res) => { try { res.status(201).json(await Route.create(req.body)); } catch (e) { res.status(400).json({ message: e.message }); } });
router.put('/:id', async (req, res) => { try { const item = await Route.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!item) return res.status(404).json({ message: 'Route not found' }); res.json(item); } catch (e) { res.status(400).json({ message: e.message }); } });
router.delete('/:id', async (req, res) => { try { const item = await Route.findByIdAndDelete(req.params.id); if (!item) return res.status(404).json({ message: 'Route not found' }); res.json({ message: 'Route deleted' }); } catch (e) { res.status(500).json({ message: e.message }); } });
module.exports = router;
