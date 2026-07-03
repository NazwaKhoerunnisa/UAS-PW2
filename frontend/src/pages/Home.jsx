import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function Home() {
  const [ringkasan, setRingkasan] = useState({ total: 0, belum: 0, proses: 0, selesai: 0 });
  const [loading, setLoading] = useState(true);

  // useEffect: fetch data sekali saat halaman pertama kali dimuat
  useEffect(() => {
    const fetchRingkasan = async () => {
      try {
        const res = await api.get('/tugas');
        const data = res.data.data;
        setRingkasan({
          total: data.length,
          belum: data.filter((t) => t.status === 'belum').length,
          proses: data.filter((t) => t.status === 'proses').length,
          selesai: data.filter((t) => t.status === 'selesai').length
        });
      } catch (err) {
        console.error('Gagal mengambil data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRingkasan();
  }, []);

  return (
    <div className="page">
      <h1>Selamat Datang 👋</h1>
      <p>Kelola semua tugas kuliah kamu dalam satu tempat.</p>

      {loading ? (
        <p>Memuat ringkasan...</p>
      ) : (
        <div className="summary-grid">
          <div className="summary-card total">
            <h2>{ringkasan.total}</h2>
            <p>Total Tugas</p>
          </div>
          <div className="summary-card belum">
            <h2>{ringkasan.belum}</h2>
            <p>Belum Dikerjakan</p>
          </div>
          <div className="summary-card proses">
            <h2>{ringkasan.proses}</h2>
            <p>Sedang Proses</p>
          </div>
          <div className="summary-card selesai">
            <h2>{ringkasan.selesai}</h2>
            <p>Selesai</p>
          </div>
        </div>
      )}

      <div className="home-actions">
        <Link to="/tugas" className="btn-submit">Lihat Semua Tugas</Link>
        <Link to="/mata-kuliah" className="btn-submit btn-secondary">Kelola Mata Kuliah</Link>
      </div>
    </div>
  );
}

export default Home;
