const express = require('express');
const router = express.Router();
const {
  getAllMataKuliah,
  getMataKuliahById,
  createMataKuliah,
  updateMataKuliah,
  deleteMataKuliah
} = require('../controllers/mataKuliahController');
const { validateMataKuliah } = require('../middleware/validate');

router.get('/', getAllMataKuliah);
router.get('/:id', getMataKuliahById);
router.post('/', validateMataKuliah, createMataKuliah);
router.put('/:id', validateMataKuliah, updateMataKuliah);
router.delete('/:id', deleteMataKuliah);

module.exports = router;
