// Middleware sederhana untuk mencatat setiap request yang masuk
const logger = (req, res, next) => {
  const waktu = new Date().toLocaleString('id-ID');
  console.log(`[${waktu}] ${req.method} ${req.originalUrl}`);
  next(); // lanjut ke middleware/route berikutnya
};

module.exports = logger;
