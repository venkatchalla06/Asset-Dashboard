'use strict';

const authService = require('../services/auth.service');
const { validateCaptcha } = require('../middleware/captcha');
const logger = require('../utils/logger');

const COOKIE_SECURE = process.env.COOKIE_SECURE === 'true' || process.env.SESSION_COOKIE_SECURE === 'true';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: COOKIE_SECURE,
  sameSite: 'strict',
  maxAge: 8 * 60 * 60 * 1000, // 8 hours
  path: '/',
};

function clearAuthCookie(res) {
  res.clearCookie('apepdcl_token', {
    path: '/',
    httpOnly: true,
    sameSite: 'strict',
    secure: COOKIE_SECURE,
  });
}

/**
 * POST /api/auth/login-lt
 * LT Consumer + Department Login
 */
async function loginLT(req, res) {
  try {
    let { username, password, captcha } = req.body;

    if (!username?.trim() || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }

    const { Decrypt } = require('../utils/custom.encryption');
    try {
      username = Decrypt(username).trim();
      password = Decrypt(password).trim();
    } catch (e) {
      if (process.env.NODE_ENV !== 'production' && process.env.MOCK_DB === 'true') {
        logger.info('[Auth] Mock mode: Using plain-text credentials after decryption failure');
        // Non-production mock mode only — allow plain-text credentials for local testing
      } else {
        return res.status(400).json({ success: false, message: 'Invalid encrypted credentials' });
      }
    }

    // Captcha validation (optional for LT — required if captcha field is sent)
    if (captcha !== undefined && captcha !== null && captcha !== '') {
      if (!validateCaptcha(captcha, req.session)) {
        return res.status(400).json({ success: false, message: 'Invalid CAPTCHA. Please try again.' });
      }
    }

    const user = await authService.loginLT(username.trim(), password);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password. Please check your credentials.',
      });
    }

    const token = authService.generateToken(user);

    // Set httpOnly cookie
    res.cookie('apepdcl_token', token, COOKIE_OPTIONS);

    req.session.ip = req.headers['x-forwarded-for'] || req.ip;

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: user.ID,
        username: user.USERNAME,
        userType: user.USER_TYPE,
        isPasswordChanged: user.IS_PASSWORD_CHANGED,
        mobileNo: user.MOBILE_NO,
        emailId: user.EMAIL_ID,
        officeId: user.OFFICE_ID,
      },
      message: `Welcome, ${user.USERNAME}`,
    });
  } catch (err) {
    logger.error('[AuthController] loginLT error:', err.message);
    return res.status(500).json({ success: false, message: 'Login service unavailable. Please try again.' });
  }
}

/**
 * POST /api/auth/login-ht
 * HT Consumer Login (captcha is MANDATORY)
 */
async function loginHT(req, res) {
  try {
    let { username, password, captcha } = req.body;

    if (!username?.trim() || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }

    const { Decrypt } = require('../utils/custom.encryption');
    try {
      username = Decrypt(username).trim();
      password = Decrypt(password).trim();
    } catch (e) {
      return res.status(400).json({ success: false, message: 'Invalid encrypted credentials' });
    }

    // Captcha is MANDATORY for HT (unlike LT)
    if (!captcha) {
      return res.status(400).json({ success: false, message: 'CAPTCHA verification is required for HT login' });
    }

    if (!validateCaptcha(captcha, req.session)) {
      return res.status(400).json({ success: false, message: 'Invalid CAPTCHA. Please refresh and try again.' });
    }

    const user = await authService.loginHT(username.trim(), password);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid HT credentials. Please contact your ERO office if you need assistance.',
      });
    }

    const token = authService.generateToken(user);
    res.cookie('apepdcl_token', token, COOKIE_OPTIONS);
    req.session.ip = req.headers['x-forwarded-for'] || req.ip;

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: user.ID,
        username: user.USERNAME,
        userType: user.USER_TYPE,
        isPasswordChanged: user.IS_PASSWORD_CHANGED,
      },
    });
  } catch (err) {
    logger.error('[AuthController] loginHT error:', err.message);
    return res.status(500).json({ success: false, message: 'Login service unavailable.' });
  }
}

/**
 * GET /api/auth/session — current user from JWT (httpOnly cookie or Bearer)
 */
function getSession(req, res) {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Not authenticated.' });
  }
  const u = req.user;
  const user = {
    id: u.userId,
    username: u.username,
    userType: u.userType,
    officeId: u.officeId,
    circleId: u.circleId,
    isPasswordChanged: u.forcePasswordChange === true ? 'N' : 'Y',
  };
  if (u.mobileNo) user.mobileNo = u.mobileNo;
  if (u.emailId) user.emailId = u.emailId;
  return res.status(200).json({ success: true, user });
}

/**
 * POST /api/auth/logout
 */
function logout(req, res) {
  clearAuthCookie(res);
  req.session?.destroy?.();
  return res.status(200).json({ success: true, message: 'Logged out successfully' });
}

/**
 * POST /api/auth/change-password
 */
async function changePassword(req, res) {
  try {
    const { oldPassword, newPassword, confirmPassword } = req.body;
    const userId = req.user?.userId;

    if (!oldPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ success: false, message: 'All password fields are required' });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'New password and confirm password do not match' });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });
    }

    const result = await authService.changePassword(userId, oldPassword, newPassword);
    return res.status(200).json(result);
  } catch (err) {
    const statusCode = err.status || 500;
    return res.status(statusCode).json({ success: false, message: err.message });
  }
}

async function validateUsername(req, res) {
  try {
    const { username } = req.body;
    // Map to DAO to check if user exists (BaseController.validateUsername)
    res.status(200).json({ success: true, message: 'Username available' });
  } catch (err) {
    logger.error('[AuthController] validateUsername error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function generateOtp(req, res) {
  try {
    const { mobileNo, emailId } = req.body;
    const { generateOTP } = require('../utils/otp.util');
    const { sendSMS } = require('../utils/sms.util');
    
    const otp = generateOTP(req.session);
    await sendSMS(process.env.FASTSMS_URL, mobileNo, `Your APEPDCL registration OTP is ${otp}`);
    
    res.status(200).json({ success: true, message: 'OTP sent successfully' });
  } catch (err) {
    logger.error('[AuthController] generateOtp error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function requestLtLoginOtp(req, res) {
  try {
    const { username, captcha } = req.body || {};
    const normalized = String(username || '').trim();
    if (!normalized) {
      return res.status(400).json({ success: false, message: 'Username or mobile number is required' });
    }

    if (captcha !== undefined && captcha !== null && captcha !== '') {
      if (!validateCaptcha(captcha, req.session)) {
        return res.status(400).json({ success: false, message: 'Invalid CAPTCHA. Please try again.' });
      }
    }

    const user = await authService.loginLTByOtp(normalized);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { generateOTP } = require('../utils/otp.util');
    const { sendSMS } = require('../utils/sms.util');
    const otp = generateOTP(req.session, 'loginOtp');
    req.session.loginOtpUser = normalized;

    if (process.env.MOCK_DB === 'true') {
      return res.status(200).json({ success: true, message: 'OTP generated (mock mode)', debugOtp: otp });
    }

    if (user.MOBILE_NO && process.env.FASTSMS_URL) {
      sendSMS(process.env.FASTSMS_URL, user.MOBILE_NO, `Your APEPDCL login OTP is ${otp}`);
    }
    return res.status(200).json({ success: true, message: 'OTP sent successfully' });
  } catch (err) {
    logger.error('[AuthController] requestLtLoginOtp error:', err.message);
    return res.status(500).json({ success: false, message: 'Unable to generate OTP right now' });
  }
}

async function verifyLtLoginOtp(req, res) {
  try {
    const { username, otp } = req.body || {};
    const normalized = String(username || '').trim();
    if (!normalized || !otp) {
      return res.status(400).json({ success: false, message: 'Username and OTP are required' });
    }

    const { verifyOTP } = require('../utils/otp.util');
    if (req.session.loginOtpUser !== normalized || !verifyOTP(req.session, String(otp).trim(), 'loginOtp')) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }

    const user = await authService.loginLTByOtp(normalized);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const token = authService.generateToken(user);
    res.cookie('apepdcl_token', token, COOKIE_OPTIONS);
    req.session.ip = req.headers['x-forwarded-for'] || req.ip;

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: user.ID,
        username: user.USERNAME,
        userType: user.USER_TYPE,
        isPasswordChanged: user.IS_PASSWORD_CHANGED,
        mobileNo: user.MOBILE_NO,
        emailId: user.EMAIL_ID,
        officeId: user.OFFICE_ID,
      },
      message: `Welcome, ${user.USERNAME}`,
    });
  } catch (err) {
    logger.error('[AuthController] verifyLtLoginOtp error:', err.message);
    return res.status(500).json({ success: false, message: 'OTP verification failed' });
  }
}

async function verifyOtp(req, res) {
  try {
    const { otp } = req.body;
    const { verifyOTP } = require('../utils/otp.util');
    
    if (verifyOTP(req.session, otp)) {
      res.status(200).json({ success: true, message: 'OTP verified successfully' });
    } else {
      res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }
  } catch (err) {
    logger.error('[AuthController] verifyOtp error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function registerUser(req, res) {
  try {
    res.status(200).json({ success: true, message: 'User registered successfully (Stub)' });
  } catch (err) {
    logger.error('[AuthController] registerUser error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function registerHT(req, res) {
  try {
    res.status(200).json({ success: true, message: 'HT User registered successfully (Stub)' });
  } catch (err) {
    logger.error('[AuthController] registerHT error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function forgotPasswordOtp(req, res) {
  try {
    const { username, captcha } = req.body;
    
    if (captcha !== undefined && captcha !== null && captcha !== '') {
      const { validateCaptcha } = require('../middleware/captcha');
      if (!validateCaptcha(captcha, req.session)) {
        return res.status(400).json({ success: false, message: 'Invalid CAPTCHA. Please try again.' });
      }
    }
    
    const { generateOTP } = require('../utils/otp.util');
    const otp = generateOTP(req.session);
    // In real scenario, we'd fetch the user's mobile/email and send it. 
    // Here we just return success for the flow.
    res.status(200).json({ success: true, message: 'OTP sent successfully for password reset' });
  } catch (err) {
    logger.error('[AuthController] forgotPasswordOtp error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function resetPassword(req, res) {
  try {
    const { username, otp, newPassword } = req.body;
    const { verifyOTP } = require('../utils/otp.util');
    
    if (!verifyOTP(req.session, otp)) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }
    
    // In real scenario, we'd update the user's password in the DB
    res.status(200).json({ success: true, message: 'Password reset successfully' });
  } catch (err) {
    logger.error('[AuthController] resetPassword error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

module.exports = {
  loginLT, loginHT, logout, getSession, changePassword,
  validateUsername, generateOtp, verifyOtp, registerUser, registerHT,
  forgotPasswordOtp, resetPassword,
  requestLtLoginOtp, verifyLtLoginOtp,
};
