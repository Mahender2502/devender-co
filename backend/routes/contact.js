const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { name, email, phone, service, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and message are required fields.'
    });
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.'
    });
  }

  // Log the submission (in production, integrate with email service or database)
  console.log('--- New Contact Form Submission ---');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Phone:', phone || 'Not provided');
  console.log('Service:', service || 'Not specified');
  console.log('Message:', message);
  console.log('----------------------------------');

  res.status(200).json({
    success: true,
    message: 'Thank you for reaching out. We will get back to you shortly.'
  });
});

module.exports = router;
