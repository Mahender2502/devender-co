const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  credentials: true
}));
app.use(express.json());

// Routes
const contactRoutes = require('./routes/contact');
const consultationRoutes = require('./routes/consultation');

app.use('/api/contact', contactRoutes);
app.use('/api/consultation', consultationRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Devender and Co API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
