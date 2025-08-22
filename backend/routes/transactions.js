const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const mongoose = require('mongoose');
const auth = require('../middleware/auth');

// Create transaction - protected
router.post('/', auth, async (req, res) => {
  try {
    const { type, amount, category, description, date } = req.body;
    const t = new Transaction({ user: req.user.id, type, amount, category, description, date });
    await t.save();
    res.status(201).json(t);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get transactions for logged-in user with optional filters
router.get('/', auth, async (req, res) => {
  try {
    const { from, to, type } = req.query;
    const filter = { user: req.user.id };
    if (type) filter.type = type;
    if (from || to) filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
    const tx = await Transaction.find(filter).sort({ date: -1 });
    res.json(tx);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete transaction
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: 'Invalid id' });
    const tx = await Transaction.findOneAndDelete({ _id: id, user: req.user.id });
    if (!tx) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Summary for a given month (totals, category breakdown, daily income vs expense)
router.get('/summary', auth, async (req, res) => {
  try {
    let { year, month } = req.query;
    const match = { user: new mongoose.Types.ObjectId(req.user.id) };
    if (year && month) {
      const y = parseInt(year);
      const m = parseInt(month) - 1;
      const start = new Date(Date.UTC(y, m, 1));
      const end = new Date(Date.UTC(y, m + 1, 1));
      match.date = { $gte: start, $lt: end };
    }
    const totals = await Transaction.aggregate([
      { $match: match },
      { $group: { _id: '$type', total: { $sum: '$amount' } } }
    ]);
    const byCategory = await Transaction.aggregate([
      { $match: match },
      { $group: { _id: { category: '$category', type: '$type' }, total: { $sum: '$amount' } } },
      { $project: { category: '$_id.category', type: '$_id.type', total: 1, _id: 0 } },
      { $sort: { total: -1 } }
    ]);
    const daily = await Transaction.aggregate([
      { $match: match },
      {
        $group: {
          _id: { day: { $dayOfMonth: '$date' } },
          income: { $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] } },
          expense: { $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] } }
        }
      },
      { $sort: { '_id.day': 1 } },
      { $project: { day: '$_id.day', income: 1, expense: 1, _id: 0 } }
    ]);
    res.json({ totals, byCategory, daily });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Monthly summary across months (income vs expense by month)
router.get('/monthly', auth, async (req, res) => {
  try {
    const monthly = await Transaction.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(req.user.id) } },
      {
        $group: {
          _id: { month: { $month: '$date' }, year: { $year: '$date' }, type: '$type' },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);
    res.json(monthly);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
