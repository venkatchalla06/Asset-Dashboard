'use strict';

/**
 * Middleware to validate payment-specific fields (Amounts and SCNO).
 * Prevents tampering and ensures data integrity for gateway requests.
 */

const amountFields = [
  'totalAmt', 'totalBillAmount', 'totalAmount',
  'rcAmt', 'ltRcAmt', 
  'acdAmt', 'ltacdAmt', 
  'ccAmt', 'ltccAmt',
  'tempAmt', 'ltTempAmt'
];

const validatePaymentInput = (req, res, next) => {
  const data = req.body;
  const amountRegex = /^\d+(\.\d{1,2})?$/;
  const scnoRegex = /^[0-9]{8,16}$/;

  // 1. Validate SCNO
  const scno = data.scno || data.ltScnoBillFetch;
  if (scno) {
    if (!scnoRegex.test(scno)) {
      return res.status(400).json({ error: 'Invalid input', field: 'scno' });
    }
  }

  // 2. Validate Amounts
  for (const field of amountFields) {
    if (data[field] !== undefined && data[field] !== null && data[field] !== '') {
      const val = String(data[field]);
      
      // Check format
      if (!amountRegex.test(val)) {
        return res.status(400).json({ error: 'Invalid input', field });
      }

      const numVal = parseFloat(val);

      // Check range
      if (numVal <= 0 || numVal > 999999.99) {
        return res.status(400).json({ error: 'Invalid input', field });
      }
    }
  }

  next();
};

module.exports = validatePaymentInput;
