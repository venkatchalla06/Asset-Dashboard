'use strict';

const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { verifyToken } = require('../middleware/auth');
const csurf = require('csurf');
const rateLimit = require('express-rate-limit');

const csrfProtection = csurf({ cookie: true });

// Under NODE_ENV=test the E2E suite intentionally exercises login multiple
// times across parallel workers; raise the limit so the limiter isn't the
// bottleneck during test runs. Production values are preserved.
const IS_TEST = process.env.NODE_ENV === 'test' || process.env.RATE_LIMIT_TEST_MODE === 'true';
const loginLimiter = rateLimit({
  windowMs: IS_TEST ? 60 * 1000 : 15 * 60 * 1000, // 1 min in test, 15 min in prod
  max: IS_TEST ? 200 : 5,
  message: { success: false, message: 'Too many login attempts, please try again after 15 minutes' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Session (cookie or Bearer)
router.get('/session', verifyToken, authController.getSession);

// Public routes
router.post('/login-lt', loginLimiter, authController.loginLT);
router.post('/login-lt-otp/request', loginLimiter, authController.requestLtLoginOtp);
router.post('/login-lt-otp/verify', loginLimiter, authController.verifyLtLoginOtp);
router.post('/login-ht', loginLimiter, authController.loginHT);
router.post('/logout', authController.logout);

// Protected routes
router.post('/change-password', verifyToken, authController.changePassword);

// Registration & OTP
router.post('/validate-username', loginLimiter, authController.validateUsername);
router.post('/generate-otp', loginLimiter, authController.generateOtp);
router.post('/verify-otp', loginLimiter, authController.verifyOtp);
router.post('/register', loginLimiter, authController.registerUser);
router.post('/register-ht', loginLimiter, authController.registerHT);

// Password Reset
router.post('/forgot-password-otp', loginLimiter, authController.forgotPasswordOtp);
router.post('/reset-password', loginLimiter, authController.resetPassword);

module.exports = router;
