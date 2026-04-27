const express = require('express');
const router = express.Router();
const {
  getChanges, getChangeById, createChange, updateChange,
  submitChange, approveChange, implementChange, completeChange, submitPIR,
  getChangeStats,
} = require('../controllers/changeController');
const { verifyToken, authorize } = require('../middleware/auth');

router.use(verifyToken);

router.get('/stats', getChangeStats);

router.route('/')
  .get(getChanges)
  .post(createChange);

router.route('/:id')
  .get(getChangeById)
  .put(updateChange);

router.post('/:id/submit',     submitChange);
router.post('/:id/approve',    authorize('Team Lead', 'AEE/IT', 'DEE/IT', 'System Admin'), approveChange);
router.post('/:id/implement',  authorize('Team Lead', 'AEE/IT', 'System Admin'), implementChange);
router.post('/:id/complete',   authorize('Team Lead', 'AEE/IT', 'System Admin'), completeChange);
router.post('/:id/pir',        submitPIR);

module.exports = router;
