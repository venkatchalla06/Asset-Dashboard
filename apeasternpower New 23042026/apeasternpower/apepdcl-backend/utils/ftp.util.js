'use strict';

const ftp = require('basic-ftp');
const logger = require('./logger');

/**
 * FTP Utility — handles file transfers for billing determinants
 */
class FtpUtil {

  /**
   * Downloads a billing determinant file from the remote FTP server
   * @param {string} remotePath - Path to the file on the FTP server
   * @param {string} localPath - Destination path on the local filesystem
   * @returns {Promise<boolean>}
   */
  static async downloadBillingDeterminant(remotePath, localPath) {
    const client = new ftp.Client();
    client.ftp.verbose = false; // Disable verbose logging for production

    try {
      await client.access({
        host: process.env.FTP_HOST || '10.10.253.10',
        port: parseInt(process.env.FTP_PORT) || 21,
        user: process.env.FTP_USER || 'Sereading',
        password: process.env.FTP_PASS || 'eW9j^#c',
        secure: false // Standard FTP as per FtpConnect.java
      });

      logger.info(`[FtpUtil] Connected to FTP server, downloading: ${remotePath}`);
      
      // Download the file
      await client.downloadTo(localPath, remotePath);
      
      logger.info(`[FtpUtil] Successfully downloaded file to: ${localPath}`);
      return true;
    } catch (err) {
      logger.error(`[FtpUtil] FTP download failed: ${err.message}`);
      throw err;
    } finally {
      client.close();
    }
  }

  /**
   * Lists files in a remote directory (helper for troubleshooting)
   * @param {string} remoteDir - Directory path on server
   * @returns {Promise<Array>}
   */
  static async listFiles(remoteDir = '/ARCHIVE') {
    const client = new ftp.Client();
    try {
      await client.access({
        host: process.env.FTP_HOST || '10.10.253.10',
        port: parseInt(process.env.FTP_PORT) || 21,
        user: process.env.FTP_USER || 'Sereading',
        password: process.env.FTP_PASS || 'eW9j^#c',
        secure: false
      });
      return await client.list(remoteDir);
    } catch (err) {
      logger.error(`[FtpUtil] FTP listing failed: ${err.message}`);
      return [];
    } finally {
      client.close();
    }
  }
}

module.exports = FtpUtil;
