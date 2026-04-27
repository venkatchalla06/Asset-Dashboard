const express = require('express');
const router = express.Router();
const {
  register, login, getMe, updateProfile, changePassword, getUsers, updateUser
} = require('../controllers/authController');
const { verifyToken, authorize } = require('../middleware/auth');

router.post('/login', login);

router.use(verifyToken);

router.get('/me',              getMe);
router.put('/profile',         updateProfile);
router.post('/change-password', changePassword);
router.get('/users',           authorize('System Admin', 'Auditor'), getUsers);
router.post('/register',       authorize('System Admin'), register);
router.put('/users/:id',       authorize('System Admin'), updateUser);

module.exports = router;
