'use strict';

/**
 * APEPDCL Enterprise Portal — Centralized Application Constants
 * Derived from legacy ApplicationConstants.java, CGRFConstants.java, 
 * DocumentConstants.java, ServiceURIConstants.java, and PropertyConstants.java.
 */

const APP_CONSTANTS = Object.freeze({
  APP: {
    RECORD_STATUS_ACTIVE: 'ACTIVE',
    RECORD_STATUS_INACTIVE: 'INACTIVE',
    USER_TYPES: {
      LT: 'LT',
      HT: 'HT',
      DDO: 'DDO',
      DEPTCSC: 'DEPTCSC',
      APNACSC: 'APNACSC'
    }
  },

  CGRF: {
    STATUS_ACTIVE: 'ACTIVE',
    STATUS_RETURNED: 'RETURNED',
    STATUS_CLOSED: 'CLOSED',
    COMPLAINT_PREFIX: 'C.C.NO.',
    DOC_TYPES: {
      ORDER: 'ORDER',
      HEARING: 'HEARING_NOTICE',
      PETITION: 'PETITION'
    }
  },

  DOCUMENT: {
    UPLOAD_TYPES: [
      'NEWS', 
      'NOTICE', 
      'TENDER', 
      'REPORT', 
      'CIRCULAR', 
      'TARIFF_ORDER', 
      'ARR_FILING'
    ],
    MAX_FILE_SIZE_MB: 10,
    ALLOWED_EXTENSIONS: ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.jpeg', '.jpg', '.png']
  },

  PAYMENT: {
    STATUS_SUCCESS: 'SUCCESS',
    STATUS_FAILED: 'FAILED',
    STATUS_PENDING: 'PENDING',
    GATEWAYS: {
      PAYU: 'PAYU',
      BILLDESK: 'BILLDESK',
      PAYTM: 'PAYTM',
      FEDERAL: 'FEDERAL',
      SBIEPAY: 'SBIEPAY',
      PHICOMMERCE: 'PHICOMMERCE',
      BOB: 'BOB'
    }
  },

  SERVICE_URI: {
    FASTSMS: process.env.FASTSMS_URL || 'https://epsms.apeasternpower.com/smsOTP?',
    SMS_COMPLAINT: process.env.SMS_COMPLAINT_URL || 'http://59.144.184.78:9001/epdcl/sms/SMSComplaint.jsp?',
    EP_WHATSAPP: process.env.EPWHATSAPP_URL || 'https://epwhatsapp.apeasternpower.com/api/v1/',
    DMS_AUTHORIZE: process.env.DMS_AUTHORIZE || 'https://dms.apeasternpower.com/api/v2/authorize',
    SM_AUTH: process.env.SM_AUTH_URL || 'https://smapi.apeasternpower.com/authenticate',
    SM_PREPAID_SMS: process.env.SM_PREPAID_SMS_URL || 'https://smapi.apeasternpower.com/rest/services/api/v1/prePaidSms',
    SM_PREPAID_RECONNECT: process.env.SM_PREPAID_RECONNECT_URL || 'https://smapi.apeasternpower.com/rest/services/api/v1/pushRCDCReqAPEPDCLtoMDMS',
    AADHAAR: process.env.AADHAAR_URL || 'https://thirdpartyapp.apeasternpower.com/v1/irAadharSeeding'
  }
});

module.exports = APP_CONSTANTS;
