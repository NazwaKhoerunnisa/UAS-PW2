const express = require('express');
const cors = require('cors');
require('dotenv').config();

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const mataKuliahRoutes = require('./routes/mataKuliah.routes');
const tugasRoutes = require('./routes/tugas.routes');

const app = express();

// Middleware bawaan & pihak ketiga
app.use(cors());
app.use(express.json()); // parsing body JSON dari request
app.use(logger); // middleware custom: logging tiap request (Pertemuan 4)

// Routing utama
app.get('/', (req, res) => {
  res.json({ message: 'API Manajemen Tugas Kuliah aktif' });
});

app.use('/api/mata-kuliah', mataKuliahRoutes);
app.use('/api/tugas', tugasRoutes);

// Middleware 404 - route tidak ditemukan
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'Endpoint tidak ditemukan' });
});

// Middleware error handler - selalu paling akhir (Pertemuan 4)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
