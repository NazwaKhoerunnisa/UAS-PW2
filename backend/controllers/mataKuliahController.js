const db = require('../config/db');

// GET semua mata kuliah
const getAllMataKuliah = async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM mata_kuliah ORDER BY id DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
};

// GET satu mata kuliah by id
const getMataKuliahById = async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM mata_kuliah WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Mata kuliah tidak ditemukan' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
};

// POST tambah mata kuliah baru
const createMataKuliah = async (req, res, next) => {
  try {
    const { nama, dosen } = req.body;
    const [result] = await db.query(
      'INSERT INTO mata_kuliah (nama, dosen) VALUES (?, ?)',
      [nama, dosen]
    );
    res.status(201).json({ success: true, data: { id: result.insertId, nama, dosen } });
  } catch (err) {
    next(err);
  }
};

// PUT update mata kuliah
const updateMataKuliah = async (req, res, next) => {
  try {
    const { nama, dosen } = req.body;
    const [result] = await db.query(
      'UPDATE mata_kuliah SET nama = ?, dosen = ? WHERE id = ?',
      [nama, dosen, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Mata kuliah tidak ditemukan' });
    }
    res.json({ success: true, message: 'Mata kuliah berhasil diperbarui' });
  } catch (err) {
    next(err);
  }
};

// DELETE mata kuliah
const deleteMataKuliah = async (req, res, next) => {
  try {
    const [result] = await db.query('DELETE FROM mata_kuliah WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Mata kuliah tidak ditemukan' });
    }
    res.json({ success: true, message: 'Mata kuliah berhasil dihapus' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllMataKuliah,
  getMataKuliahById,
  createMataKuliah,
  updateMataKuliah,
  deleteMataKuliah
};
