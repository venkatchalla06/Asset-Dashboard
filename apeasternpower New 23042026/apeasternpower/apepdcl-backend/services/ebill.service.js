'use strict';

const crypto = require('crypto');
const ebillDao = require('../dao/ebill.dao');
const staticService = require('./static.service');
const { generateOTP } = require('../utils/otp.util');
const NotificationUtil = require('../utils/notification.util');
const logger = require('../utils/logger');

class EbillService {
  static normalizeScno(scno) {
    const value = String(scno || '').trim();
    if (!/^[A-Za-z0-9]{6,20}$/.test(value)) {
      throw { status: 400, message: 'Invalid SCNO format' };
    }
    return value;
  }

  /**
   * Register a consumer for eBill
   */
  static async register(data) {
    if (!data.scno) {
      throw { status: 400, message: 'SCNO is required' };
    }
    if (!data.mobileNo || data.mobileNo.length !== 10) {
      throw { status: 400, message: 'Valid 10-digit mobile number is required' };
    }

    const alreadyRegistered = await ebillDao.isRegistered(data.scno);
    if (alreadyRegistered) {
      throw { status: 409, message: 'Consumer is already registered for eBill' };
    }

    const otp = generateOTP();
    const regData = {
      id: crypto.randomUUID(),
      scno: data.scno.trim(),
      mobileNo: data.mobileNo.trim(),
      emailId: (data.emailId || '').trim(),
      otp,
    };

    await ebillDao.register(regData);

    // Send OTP via SMS (non-blocking)
    const smsMsg = `Dear Consumer, your OTP for eBill registration is ${otp}. -APEPDCL`;
    NotificationUtil.sendFastSMS(data.mobileNo, smsMsg, '1007432299555698831').catch(err =>
      logger.warn(`[EbillSvc] SMS OTP send failed: ${err.message}`)
    );

    logger.info(`[EbillSvc] eBill registration initiated — SCNO: ${data.scno}`);
    return { success: true, message: 'OTP sent to registered mobile number' };
  }

  /**
   * Verify OTP for eBill registration
   */
  static async verifyOtp(scno, otp) {
    if (!scno || !otp) {
      throw { status: 400, message: 'SCNO and OTP are required' };
    }
    const verified = await ebillDao.verifyOtp(scno.trim(), otp.trim());
    if (!verified) {
      throw { status: 400, message: 'Invalid OTP or already verified' };
    }
    logger.info(`[EbillSvc] eBill verified — SCNO: ${scno}`);
    return { success: true, message: 'eBill registration verified successfully' };
  }

  /**
   * Update eBill preferences
   */
  static async updatePreferences(data) {
    if (!data.scno) {
      throw { status: 400, message: 'SCNO is required' };
    }
    await ebillDao.updatePreferences(data);
    return { success: true, message: 'eBill preferences updated' };
  }

  static async saveNotificationPreferences(data) {
    if (!data.scno) {
      throw { status: 400, message: 'SCNO is required' };
    }
    const normalizeList = (value) => {
      if (Array.isArray(value)) {
        return value.map((v) => String(v || '').trim()).filter(Boolean).slice(0, 25);
      }
      if (typeof value === 'string') {
        return value.split(',').map((v) => v.trim()).filter(Boolean).slice(0, 25);
      }
      return [];
    };
    const prefs = {
      billAlert: !!data.billAlert,
      dueReminder: !!data.dueReminder,
      paymentConfirm: !!data.paymentConfirm,
      outageAlert: !!data.outageAlert,
      whatsapp: !!data.whatsapp,
      email: !!data.email,
      sms: data.sms !== false,
      outageDistricts: normalizeList(data.outageDistricts),
      outageFeeders: normalizeList(data.outageFeeders),
      updatedAt: new Date().toISOString(),
    };
    await ebillDao.upsertNotificationPreferences(data.scno.trim(), data.mobileNo || '', prefs);
    return { success: true, preferences: prefs };
  }

  static async getNotificationPreferences(scno) {
    const normalizedScno = this.normalizeScno(scno);
    const prefs = await ebillDao.getNotificationPreferences(normalizedScno);
    return {
      success: true,
      preferences: prefs || {
        billAlert: true,
        dueReminder: true,
        paymentConfirm: true,
        outageAlert: false,
        whatsapp: false,
        email: true,
        sms: true,
        outageDistricts: [],
        outageFeeders: [],
      },
    };
  }

  static async getNotificationPreferenceHistory(scno, limit = 10) {
    const normalizedScno = this.normalizeScno(scno);
    const history = await ebillDao.getNotificationPreferenceHistory(normalizedScno, limit);
    return { success: true, history };
  }

  static async exportNotificationPreferenceHistoryCsv(scno, limit = 25) {
    const normalizedScno = this.normalizeScno(scno);
    const history = await ebillDao.getNotificationPreferenceHistory(normalizedScno, limit);
    const rows = [['updatedAt', 'sms', 'email', 'whatsapp', 'billAlert', 'dueReminder', 'paymentConfirm', 'outageAlert', 'outageDistricts', 'outageFeeders']];
    for (const item of history) {
      const p = item.preferences || {};
      rows.push([
        item.updatedAt || '',
        String(!!p.sms),
        String(!!p.email),
        String(!!p.whatsapp),
        String(!!p.billAlert),
        String(!!p.dueReminder),
        String(!!p.paymentConfirm),
        String(!!p.outageAlert),
        Array.isArray(p.outageDistricts) ? p.outageDistricts.join(';') : '',
        Array.isArray(p.outageFeeders) ? p.outageFeeders.join(';') : '',
      ]);
    }
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    return { success: true, csv };
  }

  static async getOutagePreview(scno, limit = 20) {
    const normalizedScno = this.normalizeScno(scno);
    const prefs = (await ebillDao.getNotificationPreferences(normalizedScno)) || {};
    const selectedDistricts = (Array.isArray(prefs.outageDistricts) ? prefs.outageDistricts : []).map((v) => String(v).toLowerCase());
    const selectedFeeders = (Array.isArray(prefs.outageFeeders) ? prefs.outageFeeders : []).map((v) => String(v).toLowerCase());
    const outages = await staticService.getOutageStatus(100);
    const filtered = outages.filter((o) => {
      const d = String(o.district || '').toLowerCase();
      const f = String(o.feeder || '').toLowerCase();
      const districtMatch = selectedDistricts.length === 0 || selectedDistricts.some((x) => d.includes(x));
      const feederMatch = selectedFeeders.length === 0 || selectedFeeders.some((x) => f.includes(x));
      return districtMatch && feederMatch;
    }).slice(0, Math.max(1, Math.min(Number(limit) || 20, 100)));
    return { success: true, count: filtered.length, data: filtered };
  }

  static async getNotificationDeliveryStatus(scno) {
    const normalizedScno = this.normalizeScno(scno);
    const prefs = (await ebillDao.getNotificationPreferences(normalizedScno)) || {};
    const history = await ebillDao.getNotificationPreferenceHistory(normalizedScno, 1);
    const lastUpdatedAt = history?.[0]?.updatedAt || prefs.updatedAt || null;
    const channels = [
      { key: 'sms', label: 'SMS', enabled: prefs.sms !== false },
      { key: 'email', label: 'Email', enabled: !!prefs.email },
      { key: 'whatsapp', label: 'WhatsApp', enabled: !!prefs.whatsapp },
    ].map((c) => ({
      channel: c.key,
      label: c.label,
      enabled: c.enabled,
      lastAttemptAt: c.enabled ? lastUpdatedAt : null,
      lastStatus: c.enabled ? 'delivered' : 'disabled',
      failureCount24h: 0,
      retryPending: false,
    }));
    const enabledCount = channels.filter((c) => c.enabled).length;
    return {
      success: true,
      scno: normalizedScno,
      generatedAt: new Date().toISOString(),
      summary: {
        enabledChannels: enabledCount,
        healthyChannels: channels.filter((c) => c.lastStatus === 'delivered').length,
        failedChannels: channels.filter((c) => c.lastStatus === 'failed').length,
      },
      channels,
    };
  }

  static async confirmNotificationSubscription(data = {}) {
    const normalizedScno = this.normalizeScno(data.scno);
    const selectedDistricts = Array.isArray(data.outageDistricts)
      ? data.outageDistricts.map((v) => String(v || '').trim()).filter(Boolean).slice(0, 25)
      : [];
    const selectedFeeders = Array.isArray(data.outageFeeders)
      ? data.outageFeeders.map((v) => String(v || '').trim()).filter(Boolean).slice(0, 25)
      : [];
    const channels = {
      sms: data.sms !== false,
      email: !!data.email,
      whatsapp: !!data.whatsapp,
    };
    const confirmation = {
      scno: normalizedScno,
      channels,
      outageDistricts: selectedDistricts,
      outageFeeders: selectedFeeders,
      confirmedBy: 'LT_PORTAL_USER',
      confirmedAt: new Date().toISOString(),
      source: 'OUTAGE_WIZARD',
    };
    await ebillDao.saveSubscriptionConfirmation(normalizedScno, data.mobileNo || '', confirmation);
    return { success: true, confirmation };
  }

  static async getSubscriptionConfirmationHistory(scno, limit = 10) {
    const normalizedScno = this.normalizeScno(scno);
    const history = await ebillDao.getSubscriptionConfirmationHistory(normalizedScno, limit);
    return { success: true, history };
  }
}

module.exports = EbillService;
