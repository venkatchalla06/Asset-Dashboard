'use strict';

const cgrfService = require('../services/cgrf.service');
const logger = require('../utils/logger');

exports.saveCGRFConsumerCompData = async (req, res) => {
  try {
    const compObj = JSON.parse(req.body.compObj);
    const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    // files will be in req.files if multer is configured correctly
    const result = await cgrfService.submitComplaint(compObj, req.files || {}, ipAddress);
    
    if (result.success) {
      res.send(`success~${result.complaintId}`);
    } else {
      res.send('fail');
    }
  } catch (err) {
    logger.error(`[CGRF Ctrl] saveCGRFConsumerCompData error: ${err.message}`);
    res.status(500).send('fail');
  }
};

exports.cgrfStatus = async (req, res) => {
  try {
    const compId = req.params.compId || req.body.compId;
    const result = await cgrfService.getConsumerComplaintDetails(compId);
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    logger.error(`[CGRF Ctrl] cgrfStatus error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

exports.cgrfDropdown = async (req, res) => {
  try {
    const result = await cgrfService.cgrfDropDownData(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    logger.error(`[CGRF Ctrl] cgrfDropdown error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};
