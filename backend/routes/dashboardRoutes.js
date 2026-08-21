const express = require('express');
const router = express.Router();
const { getStatistics, getAdminDashboardData } = require('../controllers/dashboardController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Public/Basic statistics endpoint
router.get('/statistics', getStatistics);

// Protected Admin Dashboard endpoint
router.get('/admin', protect, adminOnly, getAdminDashboardData);

module.exports = router;
