'use strict';

const PDFDocument = require('pdfkit');

/**
 * Generate a production-quality LT bill PDF
 * @param {object} billData - Full bill data from BILL_FETCH_SINGLE
 * @returns {Promise<Buffer>} PDF buffer
 */
async function generateLTBillPDF(billData) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 40 });
      const buffers = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));

      // ── Header ──────────────────────────────────────────
      doc.fillColor('#2B438E')
         .fontSize(22)
         .font('Helvetica-Bold')
         .text('APEPDCL', { align: 'center' })
         .fontSize(9)
         .font('Helvetica')
         .fillColor('#525252')
         .text('Eastern Power Distribution Company of Andhra Pradesh Limited', { align: 'center' })
         .text('CIN: U40109AP2000SGC034117', { align: 'center' })
         .moveDown(0.5);

      // Divider
      doc.moveTo(40, doc.y).lineTo(555, doc.y).strokeColor('#2B438E').lineWidth(2).stroke();
      doc.moveDown(0.5);

      // ── Title ──────────────────────────────────────────
      doc.fontSize(14)
         .fillColor('#161616')
         .font('Helvetica-Bold')
         .text('ELECTRICITY BILL', { align: 'center' })
         .moveDown(1);

      // ── Consumer Details ───────────────────────────────
      const scno = billData.SCNO || billData.scno || 'N/A';
      const name = billData.NAME || billData.name || 'N/A';
      const address = billData.ADDRESS || billData.address || 'N/A';
      const circle = billData.CIRCLE || billData.circle || '';
      const section = billData.SECTION || billData.section || '';
      const category = billData.CATEGORY || billData.category || '';

      doc.fontSize(10).font('Helvetica-Bold').fillColor('#2B438E').text('Consumer Details');
      doc.moveDown(0.3);
      doc.font('Helvetica').fillColor('#333');

      const detailsLeft = 50;
      const detailsRight = 300;
      const lineH = 16;
      let y = doc.y;

      const addRow = (label, value, label2, value2) => {
        doc.font('Helvetica-Bold').text(label, detailsLeft, y, { continued: false });
        doc.font('Helvetica').text(String(value || 'N/A'), detailsLeft + 100, y);
        if (label2) {
          doc.font('Helvetica-Bold').text(label2, detailsRight, y);
          doc.font('Helvetica').text(String(value2 || 'N/A'), detailsRight + 100, y);
        }
        y += lineH;
      };

      addRow('Service No:', scno, 'Category:', category);
      addRow('Name:', name, 'Circle:', circle);
      addRow('Address:', address, 'Section:', section);
      addRow('Load:', billData.LOAD || '', 'Phase:', billData.PHASE || '');
      doc.y = y + 10;

      // ── Divider ────────────────────────────────────────
      doc.moveTo(40, doc.y).lineTo(555, doc.y).strokeColor('#e0e0e0').lineWidth(0.5).stroke();
      doc.moveDown(0.5);

      // ── Billing Details ────────────────────────────────
      doc.fontSize(10).font('Helvetica-Bold').fillColor('#2B438E').text('Billing Details');
      doc.moveDown(0.3);
      doc.font('Helvetica').fillColor('#333');
      y = doc.y;

      addRow('Bill Date:', billData.BILLDATE || billData.BLISSUE_DT || '', 'Due Date:', billData.DUE_DATE || billData.BILL_DUE_DATE || '');
      addRow('Bill Amount:', `Rs. ${billData.BILL_AMOUNT || billData.TOT_BILL_AMT || '0'}`, 'Disc Date:', billData.DISC_DATE || '');
      addRow('RC Amount:', `Rs. ${billData.RC_AMOUNT || '100'}`, 'ACD Amount:', `Rs. ${billData.ACDAMT || '0'}`);
      addRow('Status:', billData.STATUS || '', 'Mobile:', billData.MOBILE_NUM || '');
      doc.y = y + 10;

      // ── Total Amount Box ───────────────────────────────
      doc.moveDown(1);
      const totalAmt = billData.TOT_BILL_AMT || billData.BILL_AMOUNT || '0';
      doc.rect(40, doc.y, 515, 40).fillAndStroke('#2B438E', '#2B438E');
      doc.fillColor('#fff')
         .fontSize(14)
         .font('Helvetica-Bold')
         .text(`TOTAL AMOUNT DUE: Rs. ${totalAmt}`, 50, doc.y - 30, { align: 'center' });
      doc.moveDown(2);

      // ── Footer ─────────────────────────────────────────
      doc.fillColor('#888')
         .fontSize(8)
         .font('Helvetica')
         .text('This is a computer-generated document and does not require a signature.', 40, 760, { align: 'center' })
         .text(`Generated on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`, { align: 'center' });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = { generateLTBillPDF };
