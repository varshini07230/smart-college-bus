const router = require('express').Router();
const User = require('../models/User');
router.get('/', async (req, res) => { try { const filter = req.query.role ? { role: req.query.role } : {}; res.json(await User.find(filter).select('-__v').sort({ name: 1 })); } catch (e) { res.status(500).json({ message: e.message }); } });
router.post('/', async (req, res) => { try { res.status(201).json(await User.create(req.body)); } catch (e) { res.status(400).json({ message: e.code === 11000 ? 'Email already exists.' : e.message }); } });
router.put('/:id', async (req, res) => { try { const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!user) return res.status(404).json({ message: 'User not found' }); res.json(user); } catch (e) { res.status(400).json({ message: e.message }); } });
router.delete('/:id', async (req, res) => { try { const user = await User.findByIdAndDelete(req.params.id); if (!user) return res.status(404).json({ message: 'User not found' }); res.json({ message: 'User deleted' }); } catch (e) { res.status(500).json({ message: e.message }); } });
module.exports = router;
