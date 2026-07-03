import { useState, useEffect } from 'react';
import MataKuliahForm from '../components/MataKuliahForm';
import api from '../api/axios';

function MataKuliahPage() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await api.get('/mata-kuliah');
      setList(res.data.data);
    } catch (err) {
      console.error('Gagal mengambil data mata kuliah:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTambah = async (data) => {
    try {
      await api.post('/mata-kuliah', data);
      fetchData();
    } catch (err) {
      alert('Gagal menambah mata kuliah: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleHapus = async (id) => {
    if (!confirm('Yakin ingin menghapus mata kuliah ini?')) return;
    try {
      await api.delete(`/mata-kuliah/${id}`);
      fetchData();
    } catch (err) {
      alert('Gagal menghapus mata kuliah');
    }
  };

  return (
    <div className="page">
      <h1>Mata Kuliah</h1>
      <MataKuliahForm onSubmit={handleTambah} />

      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <table className="mk-table">
          <thead>
            <tr>
              <th>Nama Mata Kuliah</th>
              <th>Dosen</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {list.map((mk) => (
              <tr key={mk.id}>
                <td>{mk.nama}</td>
                <td>{mk.dosen}</td>
                <td>
                  <button className="btn-delete" onClick={() => handleHapus(mk.id)}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MataKuliahPage;
