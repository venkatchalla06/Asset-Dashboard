'use strict';

/**
 * APEPDCL Enterprise Portal — Validation Utility
 * Derived from legacy ValidationUtil.java and AadharValidator.java.
 */

class ValidationUtil {
  /**
   * Validate SCNO format (8 or 16 digits)
   * @param {string} scno 
   * @returns {boolean}
   */
  static isValidScno(scno) {
    if (!scno) return false;
    const sanitized = scno.trim();
    return /^\d{8}$/.test(sanitized) || /^\d{16}$/.test(sanitized);
  }

  /**
   * Validate Mobile Number (10 digits starting with 6-9)
   * @param {string} mobile 
   * @returns {boolean}
   */
  static isValidMobile(mobile) {
    if (!mobile) return false;
    return /^[6-9]\d{9}$/.test(mobile.trim());
  }

  /**
   * Validate Email (RFC 5322 compliant)
   * @param {string} email 
   * @returns {boolean}
   */
  static isValidEmail(email) {
    if (!email) return false;
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email.trim().toLowerCase());
  }

  /**
   * Sanitize Input string (trim and remove extra spaces)
   * Note: XSS is handled globally by xss-clean middleware.
   * @param {string} str 
   * @returns {string}
   */
  static sanitizeInput(str) {
    if (!str) return '';
    return str.replace(/\s+/g, ' ').trim();
  }

  /**
   * Validate multiple conditions or throw error
   * @param {Array<{condition: boolean, message: string}>} conditions 
   * @throws {object} { status: 400, message }
   */
  static validateOrThrow(conditions) {
    for (const c of conditions) {
      if (!c.condition) {
        throw { status: 400, message: c.message };
      }
    }
  }

  /**
   * Check if Aadhaar is a repeated invalid sequence (e.g., 999999999999)
   * @param {string} s 
   * @returns {boolean}
   */
  static invalidAadharList(s) {
    const invalidAadhars = [
      "999999999999", "888888888888", "777777777777", "666666666666",
      "555555555555", "444444444444", "333333333333", "222222222222",
      "111111111111", "000000000000"
    ];
    return invalidAadhars.includes(s);
  }

  /**
   * Validate Aadhaar Number using Verhoeff Algorithm
   * @param {string} num - 12 digit Aadhaar number
   * @returns {boolean}
   */
  static isValidAadhaar(num) {
    if (!num || num.length !== 12 || !/^\d{12}$/.test(num)) {
      return false;
    }

    if (ValidationUtil.invalidAadharList(num)) {
      return false;
    }

    const d = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
      [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
      [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
      [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
      [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
      [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
      [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
      [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
      [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
    ];

    const p = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
      [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
      [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
      [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
      [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
      [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
      [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
    ];

    try {
      let c = 0;
      let reversedNum = num.split('').reverse().map(Number);
      
      for (let i = 0; i < reversedNum.length; i++) {
        c = d[c][p[i % 8][reversedNum[i]]];
      }

      return (c === 0);
    } catch (e) {
      return false;
    }
  }
}

module.exports = ValidationUtil;
