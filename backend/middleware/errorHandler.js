// Middleware penanganan error terpusat
// Diletakkan paling akhir setelah semua route di server.js
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Terjadi kesalahan pada server'
  });
};

module.exports = errorHandler;
