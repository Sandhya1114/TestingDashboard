const express = require('express');
const { body } = require('express-validator');
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  changePassword
} = require('../controllers/userController');
const { authenticate, authorize, checkPermission } = require('../middleware/auth');

const router = express.Router();

router.get(
  '/',
  authenticate,
  checkPermission('READ_USER'),
  getAllUsers
);

router.get(
  '/:id',
  authenticate,
  checkPermission('READ_USER'),
  getUserById
);

router.put(
  '/:id',
  authenticate,
  checkPermission('UPDATE_USER'),
  updateUser
);

router.delete(
  '/:id',
  authenticate,
  authorize('SUPER_ADMIN', 'ADMIN'),
  checkPermission('DELETE_USER'),
  deleteUser
);

router.patch(
  '/:id/password',
  authenticate,
  [body('newPassword').isLength({ min: 6 })],
  changePassword
);

module.exports = router;
