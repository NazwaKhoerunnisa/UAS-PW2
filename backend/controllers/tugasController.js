const db = require('../config/db');

// GET semua tugas (join dengan mata kuliah)
const getAllTugas = async (req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT t.*, m.nama AS nama_mata_kuliah
      FROM tugas t
      LEFT JOIN mata_kuliah m ON t.mata_kuliah_id = m.id
      ORDER BY t.deadline ASC
    `);
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
};

// GET satu tugas by id
const getTugasById = async (req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT t.*, m.nama AS nama_mata_kuliah
      FROM tugas t
      LEFT JOIN mata_kuliah m ON t.mata_kuliah_id = m.id
      WHERE t.id = ?
    `, [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Tugas tidak ditemukan' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
};

// POST tambah tugas baru
const createTugas = async (req, res, next) => {
  try {
    const { judul, deskripsi, deadline, status, mata_kuliah_id } = req.body;
    const [result] = await db.query(
      'INSERT INTO tugas (judul, deskripsi, deadline, status, mata_kuliah_id) VALUES (?, ?, ?, ?, ?)',
      [judul, deskripsi || '', deadline, status || 'belum', mata_kuliah_id || null]
    );
    res.status(201).json({ success: true, data: { id: result.insertId, judul, deskripsi, deadline, status, mata_kuliah_id } });
  } catch (err) {
    next(err);
  }
};

// PUT update tugas
const updateTugas = async (req, res, next) => {
  try {
    const { judul, deskripsi, deadline, status, mata_kuliah_id } = req.body;
    const [result] = await db.query(
      'UPDATE tugas SET judul = ?, deskripsi = ?, deadline = ?, status = ?, mata_kuliah_id = ? WHERE id = ?',
      [judul, deskripsi, deadline, status, mata_kuliah_id || null, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Tugas tidak ditemukan' });
    }
    res.json({ success: true, message: 'Tugas berhasil diperbarui' });
  } catch (err) {
    next(err);
  }
};

// PATCH update status saja (dipakai untuk quick toggle di UI)
const updateStatusTugas = async (req, res, next) => {
  try {
    const { status } = req.body;
    const [result] = await db.query(
      'UPDATE tugas SET status = ? WHERE id = ?',
      [status, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Tugas tidak ditemukan' });
    }
    res.json({ success: true, message: 'Status tugas berhasil diperbarui' });
  } catch (err) {
    next(err);
  }
};

// DELETE tugas
const deleteTugas = async (req, res, next) => {
  try {
    const [result] = await db.query('DELETE FROM tugas WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Tugas tidak ditemukan' });
    }
    res.json({ success: true, message: 'Tugas berhasil dihapus' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTugas,
  getTugasById,
  createTugas,
  updateTugas,
  updateStatusTugas,
  deleteTugas
};
