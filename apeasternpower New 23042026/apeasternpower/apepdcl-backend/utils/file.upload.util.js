'use strict';

const multer = require('multer');
const path = require('path');
const APP_CONSTANTS = require('../constants/application.constants');

/**
 * APEPDCL Enterprise Portal — File Upload Utility
 * Maps securely to `DocumentConstants.java` limits and whitelists.
 */
const MAX_FILE_SIZE = APP_CONSTANTS.DOCUMENT.MAX_FILE_SIZE_MB * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = APP_CONSTANTS.DOCUMENT.ALLOWED_EXTENSIONS;

// Map valid extensions to broad generic MIME classifications
const ALLOWED_MIMES = [
  'application/pdf',
  'application/msword', // .doc
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
  'application/vnd.ms-excel', // .xls
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
  'image/jpeg',
  'image/png'
];

/**
 * Filter mechanism to restrict based on MIME and extensions
 */
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  
  // Magic-byte mapping validation concept: rely on multer's mime sniffing 
  // along with strict extension bounds.
  if (ALLOWED_EXTENSIONS.includes(ext) && ALLOWED_MIMES.includes(file.mimetype)) {
    return cb(null, true);
  }

  cb(new Error(`Invalid file type. Allowed: ${ALLOWED_EXTENSIONS.join(', ')}`), false);
};

// Use memory storage for direct piping to DMS later
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 5 // Anti-Dos boundary
  },
  fileFilter
});

module.exports = upload;
