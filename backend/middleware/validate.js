// Middleware validasi input sebelum data diproses controller

const validateTugas = (req, res, next) => {
  const { judul, deadline } = req.body;

  if (!judul || judul.trim() === '') {
    return res.status(400).json({ success: false, message: 'Judul tugas wajib diisi' });
  }
  if (!deadline) {
    return res.status(400).json({ success: false, message: 'Deadline wajib diisi' });
  }
  next();
};

const validateMataKuliah = (req, res, next) => {
  const { nama, dosen } = req.body;

  if (!nama || nama.trim() === '') {
    return res.status(400).json({ success: false, message: 'Nama mata kuliah wajib diisi' });
  }
  if (!dosen || dosen.trim() === '') {
    return res.status(400).json({ success: false, message: 'Nama dosen wajib diisi' });
  }
  next();
};

module.exports = { validateTugas, validateMataKuliah };
