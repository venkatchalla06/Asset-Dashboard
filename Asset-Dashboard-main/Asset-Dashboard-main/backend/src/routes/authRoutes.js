const express = require('express');
const router = express.Router();
const {
  register, login, getMe, updateProfile, changePassword, getUsers, updateUser
} = require('../controllers/authController');
const { verifyToken, authorize } = require('../middleware/auth');
const { loginRateLimit } = require('../middleware/rateLimit');
const { loginValidators, validate } = require('../middleware/validators');

router.post('/login', loginRateLimit, loginValidators, validate, login);

router.use(verifyToken);

router.get('/me',              getMe);
router.put('/profile',         updateProfile);
router.post('/change-password', changePassword);
router.get('/users',           authorize('System Admin', 'DEE/IT'), getUsers);
router.post('/register',       authorize('System Admin', 'DEE/IT'), register);
router.put('/users/:id',       authorize('System Admin', 'DEE/IT'), updateUser);

module.exports = router;
