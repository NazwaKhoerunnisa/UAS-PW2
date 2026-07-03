const express = require('express');
const router = express.Router();
const {
  getAllTugas,
  getTugasById,
  createTugas,
  updateTugas,
  updateStatusTugas,
  deleteTugas
} = require('../controllers/tugasController');
const { validateTugas } = require('../middleware/validate');

router.get('/', getAllTugas);
router.get('/:id', getTugasById);
router.post('/', validateTugas, createTugas);
router.put('/:id', validateTugas, updateTugas);
router.patch('/:id/status', updateStatusTugas);
router.delete('/:id', deleteTugas);

module.exports = router;
