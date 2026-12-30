const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : true }));
app.use(express.json({ limit: '100kb' }));

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  email: { type: String, trim: true, lowercase: true, maxlength: 150 },
  location: { type: String, required: true, enum: ['Erode', 'Tiruppur', 'Coimbatore', 'Karur'] },
  area: { type: String, trim: true, maxlength: 50 },
  requirement: { type: String, required: true, maxlength: 100 },
  createdAt: { type: Date, default: Date.now }
});
const Enquiry = mongoose.model('Enquiry', enquirySchema);
const memoryEnquiries = [];

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'SREE BUILDERS API', database: mongoose.connection.readyState === 1 ? 'connected' : 'memory mode' }));
app.post('/api/enquiries', async (req, res) => {
  try {
    const { name, phone, email = '', location, area = '', requirement } = req.body || {};
    if (!name || !phone || !location || !requirement) return res.status(400).json({ message: 'Please fill in all required fields.' });
    if (!/^[0-9+ ()-]{8,30}$/.test(String(phone))) return res.status(400).json({ message: 'Please enter a valid phone number.' });
    const payload = { name: String(name).trim(), phone: String(phone).trim(), email: String(email).trim(), location, area: String(area).trim(), requirement };
    if (mongoose.connection.readyState === 1) {
      const saved = await Enquiry.create(payload);
      return res.status(201).json({ message: 'Enquiry received', id: saved._id });
    }
    const saved = { ...payload, id: `local-${Date.now()}`, createdAt: new Date().toISOString() };
    memoryEnquiries.push(saved);
    return res.status(201).json({ message: 'Enquiry received (temporary in-memory storage)', id: saved.id });
  } catch (error) {
    console.error('Enquiry error:', error.message);
    return res.status(500).json({ message: 'Server error. Please try again or call the company.' });
  }
});

const port = process.env.PORT || 5000;
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection failed:', err.message));
} else {
  console.log('MONGODB_URI not set: enquiries will be stored in memory until server restarts.');
}
app.listen(port, () => console.log(`SREE BUILDERS API running on http://localhost:${port}`));
