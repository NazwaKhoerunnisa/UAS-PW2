import { useState, useEffect } from 'react';
import TugasCard from '../components/TugasCard';
import TugasForm from '../components/TugasForm';
import api from '../api/axios';

function TugasPage() {
  const [tugasList, setTugasList] = useState([]);
  const [mataKuliahList, setMataKuliahList] = useState([]);
  const [filterStatus, setFilterStatus] = useState('semua');
  const [loading, setLoading] = useState(true);

  const fetchTugas = async () => {
    try {
      const res = await api.get('/tugas');
      setTugasList(res.data.data);
    } catch (err) {
      console.error('Gagal mengambil data tugas:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMataKuliah = async () => {
    try {
      const res = await api.get('/mata-kuliah');
      setMataKuliahList(res.data.data);
    } catch (err) {
      console.error('Gagal mengambil data mata kuliah:', err);
    }
  };

  // useEffect: jalan sekali saat komponen mount
  useEffect(() => {
    fetchTugas();
    fetchMataKuliah();
  }, []);

  const handleTambahTugas = async (data) => {
    try {
      await api.post('/tugas', data);
      fetchTugas();
    } catch (err) {
      alert('Gagal menambah tugas: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/tugas/${id}/status`, { status });
      fetchTugas();
    } catch (err) {
      alert('Gagal mengubah status');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin ingin menghapus tugas ini?')) return;
    try {
      await api.delete(`/tugas/${id}`);
      fetchTugas();
    } catch (err) {
      alert('Gagal menghapus tugas');
    }
  };

  const tugasTerfilter =
    filterStatus === 'semua'
      ? tugasList
      : tugasList.filter((t) => t.status === filterStatus);

  return (
    <div className="page">
      <h1>Daftar Tugas</h1>

      <TugasForm mataKuliahList={mataKuliahList} onSubmit={handleTambahTugas} />

      <div className="filter-bar">
        {['semua', 'belum', 'proses', 'selesai'].map((s) => (
          <button
            key={s}
            className={filterStatus === s ? 'filter-active' : ''}
            onClick={() => setFilterStatus(s)}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Memuat data...</p>
      ) : tugasTerfilter.length === 0 ? (
        <p>Belum ada tugas.</p>
      ) : (
        <div className="tugas-grid">
          {tugasTerfilter.map((tugas) => (
            <TugasCard
              key={tugas.id}
              tugas={tugas}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TugasPage;
