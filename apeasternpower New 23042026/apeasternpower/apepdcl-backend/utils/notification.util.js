'use strict';

const axios = require('axios');
const nodemailer = require('nodemailer');
const logger = require('./logger');

/**
 * Creates email transporter based on .env config
 */
const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || '10.10.54.21',
  port: process.env.MAIL_PORT || 587,
  secure: false, // TLS
});

class NotificationUtil {
  /**
   * Send a standard SMS
   * Legacy: SmsClient.java / SMSUtil.java
   */
  static async sendSMS(mobile, message) {
    const smsUrl = process.env.FASTSMS_URL;
    logger.info(`[SMS] Sending SMS to ${mobile}`);
    try {
      const encodedMsg = encodeURIComponent(message);
      const url = `${smsUrl}mobile=${mobile}&msg=${encodedMsg}&cid=2`;
      
      const response = await axios.get(url, { timeout: 10000 });
      logger.info(`[SMS] Response: ${response.data}`);
      return true;
    } catch (err) {
      logger.error(`[SMS] Failed to send SMS to ${mobile}: ${err.message}`);
      return false;
    }
  }

  /**
   * Send a fast priority SMS with template
   * Legacy: SMSUtil.sendFastSMS()
   */
  static async sendFastSMS(mobile, message, templateId) {
    const smsUrl = process.env.FASTSMS_URL;
    logger.info(`[SMS] Sending Fast SMS to ${mobile} with template ${templateId}`);
    try {
      const encodedMsg = encodeURIComponent(message);
      const url = `${smsUrl}MOBILE_NO=${mobile}&SMS_MSG=${encodedMsg}&PRIORITY=high&TEMP_ID=${templateId}`;
      
      const response = await axios.get(url, { timeout: 10000 });
      logger.info(`[SMS] Response: ${response.data}`);
      return true;
    } catch (err) {
      logger.error(`[SMS] Failed to send fast SMS to ${mobile}: ${err.message}`);
      return false;
    }
  }

  /**
   * Send text/html Email
   * Legacy: EmailClient.sendMail()
   */
  static async sendEmail(to, subject, htmlBody) {
    logger.info(`[Email] Sending email to ${to}`);
    try {
      const info = await transporter.sendMail({
        from: process.env.MAIL_FROM || 'info@apeasternpower.com',
        to: to,
        subject: subject,
        html: htmlBody,
      });
      logger.info(`[Email] Sent successfully: ${info.messageId}`);
      return true;
    } catch (err) {
      logger.error(`[Email] Failed to send email to ${to}: ${err.message}`);
      return false;
    }
  }

  /**
   * Send Email with Attachment
   * Legacy: EmailClient.sendMailWithAttachment()
   */
  static async sendEmailWithAttachment(to, subject, htmlBody, attachmentBuffer, attachmentName) {
    logger.info(`[Email] Sending email with attachment to ${to}`);
    try {
      const info = await transporter.sendMail({
        from: process.env.MAIL_FROM || 'info@apeasternpower.com',
        to: to,
        subject: subject,
        html: htmlBody,
        attachments: [
          {
            filename: attachmentName,
            content: attachmentBuffer,
          }
        ]
      });
      logger.info(`[Email] Sent with attachment successfully: ${info.messageId}`);
      return true;
    } catch (err) {
      logger.error(`[Email] Failed to send attachment email to ${to}: ${err.message}`);
      return false;
    }
  }
}

module.exports = NotificationUtil;
