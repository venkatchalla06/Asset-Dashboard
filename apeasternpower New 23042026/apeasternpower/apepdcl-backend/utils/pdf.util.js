'use strict';

const PDFDocument = require('pdfkit');

/**
 * Generates a PDF bill buffer for a given consumer
 */
function generateBillPDF(billData) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50 });
      const buffers = [];
      
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => {
        const pdfData = Buffer.concat(buffers);
        resolve(pdfData);
      });
      
      // Header
      doc.fillColor('#333333')
         .fontSize(20)
         .text('APEPDCL', { align: 'center' })
         .fontSize(10)
         .text('Andhra Pradesh Eastern Power Distribution Company', { align: 'center' })
         .moveDown(2);
         
      // Title
      doc.fontSize(14)
         .text('Electricity Bill', { underline: true, align: 'center' })
         .moveDown();
         
      // Content
      doc.fontSize(12)
         .text(`Service Number: ${billData.scno || 'N/A'}`)
         .text(`Consumer Name: ${billData.name || 'N/A'}`)
         .text(`Total Amount Due: ₹${billData.amount || '0.00'}`)
         .text(`Due Date: ${billData.dueDate || 'N/A'}`)
         .moveDown(2);
         
      // Footer
      doc.fontSize(10)
         .text('This is a computer-generated document and does not require a signature.', { align: 'center' });
         
      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = {
  generateBillPDF,
};
