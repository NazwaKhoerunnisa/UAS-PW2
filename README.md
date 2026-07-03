# Manajemen Tugas Kuliah — UAS Pemrograman Web 2 (TIF K 23 B)

Aplikasi manajemen tugas kuliah full-stack: **Express.js (backend/API)** + **MySQL (database)** + **React (frontend)**.
Mencakup seluruh materi Pertemuan 1–9: routing, HTTP methods, middleware, database, React components/props, useState/useEffect, dan routing & fetching di React.

## Struktur Folder

```
tugas-kuliah-app/
├── backend/          # Express API
│   ├── config/db.js
│   ├── middleware/   # logger, errorHandler, validate
│   ├── routes/
│   ├── controllers/
│   ├── database.sql  # schema + data contoh
│   └── server.js
└── frontend/          # React (Vite)
    └── src/
        ├── api/axios.js
        ├── components/
        └── pages/
```

## Cara Menjalankan

### 1. Setup Database
Buka MySQL (via XAMPP/phpMyAdmin/CLI), lalu jalankan isi file `backend/database.sql`.
Ini akan membuat database `tugas_kuliah_db` beserta tabel `mata_kuliah` dan `tugas`, lengkap data contoh.

### 2. Jalankan Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env sesuaikan DB_USER / DB_PASSWORD dengan MySQL kamu
npm run dev
```
Backend akan jalan di `http://localhost:5000`.

### 3. Jalankan Frontend
Buka terminal baru:
```bash
cd frontend
npm install
npm run dev
```
Frontend akan jalan di `http://localhost:5173`.

Buka browser ke `http://localhost:5173` — pastikan backend sudah jalan duluan.

## Mapping Fitur ke Materi Kuliah

| Pertemuan | Materi | Implementasi di Project |
|---|---|---|
| 1 | Dasar | Struktur project, Node.js setup |
| 2 | Express & HTTP | `server.js`, routing dasar |
| 3 | HTTP | GET, POST, PUT, PATCH, DELETE di `routes/` |
| 4 | Middleware | `logger.js`, `errorHandler.js`, `validate.js` |
| 5 | Database | `config/db.js` (MySQL pool), query CRUD di `controllers/` |
| 6 | Basic React | Setup React dengan Vite, struktur `App.jsx` |
| 7 | Components & Props | `Navbar`, `TugasCard`, `TugasForm` (menerima props) |
| 8 | useState & useEffect | State form (`TugasForm`, `MataKuliahForm`), fetch data (`Home`, `TugasPage`) |
| 9 | Routing & Fetching | `react-router-dom` (`App.jsx`, `TugasDetail` pakai `useParams`), `axios` ke backend |

## Fitur Utama
- CRUD Tugas (tambah, lihat, ubah status, hapus, detail per tugas)
- CRUD Mata Kuliah
- Filter tugas berdasarkan status (belum / proses / selesai)
- Ringkasan jumlah tugas di halaman Beranda
- Relasi tugas ↔ mata kuliah (foreign key + JOIN query)
- Validasi input di sisi backend (middleware)
- Logging setiap request masuk ke server

## Catatan
- Jika port 5000 atau 5173 sudah dipakai, ubah di `.env` (backend) atau `vite.config.js` (frontend).
- Pastikan MySQL service sudah aktif sebelum menjalankan backend.
