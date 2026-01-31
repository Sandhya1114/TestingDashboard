const express = require('express');
const { getDashboardStats, getPermissions } = require('../controllers/dashboardController');
const { authenticate, checkPermission } = require('../middleware/auth');

const router = express.Router();

router.get(
  '/stats',
  authenticate,
  checkPermission('VIEW_DASHBOARD'),
  getDashboardStats
);

router.get(
  '/permissions',
  authenticate,
  getPermissions
);

module.exports = router;
