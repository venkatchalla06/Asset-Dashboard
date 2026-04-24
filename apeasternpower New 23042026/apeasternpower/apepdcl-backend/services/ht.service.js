'use strict';

const htDao = require('../dao/ht.dao');

class HTService {
  /**
   * Get VAN number for an HT user
   * Formats response identically to legacy logic: VAN_PAY_ID~~NAME~~CONS_NUMBER
   */
  static async getVan(scno) {
    const data = await htDao.getVanNum(scno);
    if (!data) return '';
    return `${data.VAN_PAY_ID || ''}~~${data.NAME || ''}~~${data.CONS_NUMBER || ''}`;
  }

  /**
   * Get ISOA Downloads by MM-YYYY format
   */
  static async getIsoaDownloads(monthSel) {
    if (!monthSel || !monthSel.includes('-')) {
      throw new Error('Invalid month format. Expected MM-YYYY');
    }
    const [month, year] = monthSel.split('-');
    return await htDao.getIsoaDownloadsData(Number(month), Number(year));
  }

  /**
   * Get HT Dashboard payment and consumption history
   */
  static async getDashboardDetails(scno) {
    return await htDao.getPayAndConsDetails(scno);
  }
}

module.exports = HTService;
