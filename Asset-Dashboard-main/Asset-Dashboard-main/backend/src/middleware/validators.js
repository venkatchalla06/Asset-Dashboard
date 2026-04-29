const { body, validationResult } = require('express-validator');

const ALLOWED_ASSET_STATUS = ['Running', 'Stopped', 'Decommissioned', 'Maintenance'];
const ALLOWED_PATCH_STATUS = ['Up to Date', 'In Progress', 'Pending', 'Not Applicable'];
const ALLOWED_AV_STATUS = ['Installed', 'Not Installed', 'Expired', 'N/A'];
const ALLOWED_BACKUP_STATUS = ['Yes', 'No', 'In Progress', 'N/A'];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors: errors.array().map((e) => ({ field: e.path, message: e.msg }))
  });
};

const assetUpsertValidators = [
  body('hostname').trim().notEmpty().withMessage('Hostname is required'),
  body('ipAddress').trim().notEmpty().withMessage('IP address is required')
    .matches(/^(\d{1,3}\.){3}\d{1,3}$/).withMessage('Invalid IPv4 format'),
  body('vlan').optional({ nullable: true }).isInt({ min: 0, max: 255 }).withMessage('VLAN must be between 0 and 255'),
  body('status').optional().isIn(ALLOWED_ASSET_STATUS).withMessage(`Status must be one of: ${ALLOWED_ASSET_STATUS.join(', ')}`),
  body('patchStatus').optional().isIn(ALLOWED_PATCH_STATUS).withMessage(`Patch status must be one of: ${ALLOWED_PATCH_STATUS.join(', ')}`),
  body('antivirusStatus').optional().isIn(ALLOWED_AV_STATUS).withMessage(`Antivirus status must be one of: ${ALLOWED_AV_STATUS.join(', ')}`),
  body('backupStatus').optional().isIn(ALLOWED_BACKUP_STATUS).withMessage(`Backup status must be one of: ${ALLOWED_BACKUP_STATUS.join(', ')}`),
  body('ownerEmail').optional({ checkFalsy: true }).isEmail().withMessage('Owner email must be valid'),
  body('applicationUrl').optional({ checkFalsy: true }).isURL({ require_protocol: false }).withMessage('Application URL is invalid'),
];

const loginValidators = [
  body('username')
    .optional({ checkFalsy: true })
    .trim(),
  body('email')
    .optional({ checkFalsy: true })
    .trim()
    .isEmail()
    .withMessage('Email must be valid'),
  body().custom((value) => {
    if (!value?.username && !value?.email) {
      throw new Error('Username or email is required');
    }
    return true;
  }),
  body('password').notEmpty().withMessage('Password is required'),
];

module.exports = {
  validate,
  assetUpsertValidators,
  loginValidators,
};
