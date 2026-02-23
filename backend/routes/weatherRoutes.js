const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

// @route   GET /api/weather
// @desc    Get current weather and 5-day forecast for a city
// @access  Public
router.get('/', weatherController.getWeather);

module.exports = router;
