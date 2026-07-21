const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { name, email, phone, service, preferredDate, consultationMode, message } = req.body;

  // Validation
  if (!name || !email || !phone || !service) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, phone, and service are required fields.'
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

  // Phone format validation (basic)
  const phoneRegex = /^[+]?[\d\s()-]{7,15}$/;
  if (!phoneRegex.test(phone)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid phone number.'
    });
  }

  // Log the submission
  console.log('--- New Consultation Request ---');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Phone:', phone);
  console.log('Service:', service);
  console.log('Preferred Date/Time:', preferredDate || 'Not specified');
  console.log('Mode:', consultationMode || 'Not specified');
  console.log('Message:', message || 'None');
  console.log('-------------------------------');

  res.status(200).json({
    success: true,
    message: 'Your consultation request has been received. Our team will contact you to confirm the appointment.'
  });
});

module.exports = router;
