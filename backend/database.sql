-- Database Manajemen Tugas Kuliah
-- Jalankan script ini di MySQL sebelum menjalankan backend

CREATE DATABASE IF NOT EXISTS tugas_kuliah_db;
USE tugas_kuliah_db;

CREATE TABLE IF NOT EXISTS mata_kuliah (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  dosen VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tugas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(150) NOT NULL,
  deskripsi TEXT,
  deadline DATE NOT NULL,
  status ENUM('belum', 'proses', 'selesai') DEFAULT 'belum',
  mata_kuliah_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (mata_kuliah_id) REFERENCES mata_kuliah(id) ON DELETE SET NULL
);

-- Data contoh
INSERT INTO mata_kuliah (nama, dosen) VALUES
('Pemrograman Web 2', 'Bpk. Reksa'),
('Data Mining', 'Ibu Sari'),
('Keamanan Jaringan', 'Bpk. Andi');

INSERT INTO tugas (judul, deskripsi, deadline, status, mata_kuliah_id) VALUES
('UAS Project Web', 'Membuat aplikasi manajemen tugas kuliah', '2026-07-15', 'proses', 1),
('Laporan BAB 12', 'Presentasi hasil dan pembahasan data mining', '2026-07-10', 'belum', 2),
('Analisis Kerentanan', 'Assessment web server vulnerability', '2026-07-05', 'selesai', 3);
