const Expense = require('../models/Expense');


exports.getAll = async (req, res) => {
try {
const expenses = await Expense.find().sort({ date: -1 });
res.json(expenses);
} catch (err) {
res.status(500).json({ error: 'Server error' });
}
};


exports.create = async (req, res) => {
try {
const { title, amount, category, date } = req.body;
const expense = new Expense({ title, amount, category, date });
await expense.save();
res.status(201).json(expense);
} catch (err) {
res.status(400).json({ error: 'Invalid data' });
}
};


exports.delete = async (req, res) => {
try {
const removed = await Expense.findByIdAndDelete(req.params.id);
if (!removed) return res.status(404).json({ error: 'Not found' });
res.json({ message: 'Deleted' });
} catch (err) {
res.status(500).json({ error: 'Server error' });
}
};


// Optional: summary by category
exports.summary = async (req, res) => {
try {
const pipeline = [
{ $group: { _id: '$category', total: { $sum: '$amount' } } },
{ $project: { category: '$_id', total: 1, _id: 0 } }
];
const result = await Expense.aggregate(pipeline);
const totalSpent = result.reduce((s, r) => s + r.total, 0);
res.json({ totalSpent, byCategory: result });
} catch (err) {
res.status(500).json({ error: 'Server error' });
}
};