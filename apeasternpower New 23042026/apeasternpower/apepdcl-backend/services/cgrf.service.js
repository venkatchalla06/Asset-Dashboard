'use strict';

const fs = require('fs');
const path = require('path');
const cgrfDao = require('../dao/cgrf.dao');
const logger = require('../utils/logger');
const DMSUtil = require('../utils/dms.util');

const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

class CGRFService {
  /**
   * P5-C: Handle file uploads with MIME whitelist validation and DMS pipe
   */
  static async handleFileUploads(compId, files) {
    const timestamp = new Date().toISOString().replace(/[-:T.]/g, '').slice(0, 15);
    const cleanCompId = compId.replace(/\//g, '');
    const dmsTargetFolder = `/CGRF/${new Date().getFullYear()}`;

    const processFile = async (fileKey, legacySuffix) => {
      if (files[fileKey] && files[fileKey][0]) {
        const file = files[fileKey][0];

        // P5-C: MIME whitelist check
        if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
          throw { status: 400, message: `Invalid file type for ${fileKey}. Allowed: PDF, JPEG, PNG` };
        }

        const ext = path.extname(file.originalname);
        const name = `C.C.NO.${cleanCompId}-${timestamp}${legacySuffix}${ext}`;
        
        // Mutate originalname to desired name for DMS
        file.originalname = name;

        // Upload to DMS memory stream
        try {
          const dmsPath = await DMSUtil.uploadFile(file, dmsTargetFolder);
          return dmsPath;
        } catch (e) {
          logger.warn(`DMS Upload failed for ${name}, returning fallback`);
          return `${dmsTargetFolder}/${name}`;
        }
      }
      return '';
    };

    const [filename, filenameCmpnt, optCompAddrdsFile] = await Promise.all([
      processFile('filename', ''),
      processFile('filenameCmpnt', '-proof'),
      processFile('optCompAddrdsFile', '-addr')
    ]);

    return {
      filename,
      filenameCmpnt,
      optCompAddrdsFile
    };
  }

  /**
   * P4-C: Submit complaint — includes CAREOF_NAME, NOMINE_PHONE_NO, LANGUAGE_USED
   * SMS and email notifications REMOVED per June 2025 business requirements
   */
  static async submitComplaint(compObj, files, ipAddress) {
    try {
      const compId = await cgrfDao.generateNextComplaintId();
      const uploadedFiles = await this.handleFileUploads(compId, files);

      const dbPayload = {
        COMPLAINTID: compId,
        SCNO: compObj.consumer_no,
        CATEGORY: compObj.category1,
        CONSUNAME: (compObj.complainant_name || '').toUpperCase(),
        ADD1: compObj.complainant_address1,
        ADD2: compObj.complainant_address2,
        ADD3: compObj.complainant_address3,
        ADD4: compObj.complainant_address4,
        DISTRICT: compObj.circle,
        MANDAL: compObj.mandal,
        PHONENO: compObj.phone_number,
        EMAIL: compObj.email_id,
        COMPLAINTYPE: compObj.nature_grievance,
        USER_NAME: compObj.complainant_name,
        IPADDRESS: ipAddress,
        CAT_OTHERS: (compObj.othCatText || '').replace(/[\n\r]/g, ' '),
        COMP_TYPE_OTHER: (compObj.othNaGrText || '').replace(/[\n\r]/g, ' '),
        CONSUMER_TYPE: compObj.typeRadVal === 'Indiviudual' ? `${compObj.typeRadVal}-${compObj.subtypeRadVal}` : compObj.typeRadVal,
        LT_HT_REGNO: compObj.htltradio,
        FAX_NO: compObj.fax_no,
        NATURE_OF_RELIEF: compObj.nature_relief,
        CONSUMER_NAME_BLOCK: (compObj.signtr || '').toUpperCase(),
        NOMINATE_NAME: (compObj.nominate || '').toUpperCase(),
        NOMINATE_ADDRESS: compObj.nominate_address,
        PENDING_COURTCASE: compObj.courtCase,
        COURTCASE_DETAILS: (compObj.courtCaseDetails || '').replace(/[\n\r]/g, ' '),
        CAUSE_OF_ACTION_DT: compObj.causeOfActionDate,
        OTHER_INFO: (compObj.othRelInfo || '').replace(/[\n\r]/g, ' '),
        AADHAARNO: compObj.aadhaarNo,
        PREVIOUS_COMP_ADDRSD: compObj.compAddressed,
        PRAYER_TO_CGRF: compObj.taRelief,
        FILE_NAME: uploadedFiles.filename,
        OTH_PROOF_DOC: uploadedFiles.filenameCmpnt,
        PREVIOUS_COMP_ADDRSD_FILE: uploadedFiles.optCompAddrdsFile,
        // P4-C: Additional fields
        CAREOF_NAME: compObj.careofName || '',
        NOMINE_PHONE_NO: compObj.nominePhone || '',
        LANGUAGE_USED: compObj.langUsed || '',
      };

      await cgrfDao.saveCgrfComplaint(dbPayload);

      // SMS and email notifications removed per June 2025 business requirements

      return { success: true, complaintId: compId };
    } catch (err) {
      logger.error(`[CGRF Service] Error submitting complaint: ${err.message}`);
      throw err;
    }
  }

  static async getConsumerComplaintDetails(id) {
    const details = await cgrfDao.getConsumerComplaintDetails(id);
    if (!details) {
      return null;
    }
    return details;
  }

  static async cgrfDropDownData(params) {
    return cgrfDao.cgrfDropDownData(params);
  }
}

module.exports = CGRFService;
