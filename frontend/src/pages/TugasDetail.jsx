import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

function TugasDetail() {
  const { id } = useParams(); // ambil parameter dari URL, contoh: /tugas/3
  const navigate = useNavigate();
  const [tugas, setTugas] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await api.get(`/tugas/${id}`);
        setTugas(res.data.data);
      } catch (err) {
        console.error('Gagal mengambil detail tugas:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]); // fetch ulang jika id di URL berubah

  const handleDelete = async () => {
    if (!confirm('Yakin ingin menghapus tugas ini?')) return;
    await api.delete(`/tugas/${id}`);
    navigate('/tugas');
  };

  if (loading) return <div className="page"><p>Memuat detail tugas...</p></div>;
  if (!tugas) return <div className="page"><p>Tugas tidak ditemukan.</p></div>;

  return (
    <div className="page">
      <Link to="/tugas" className="back-link">&larr; Kembali ke daftar tugas</Link>
      <h1>{tugas.judul}</h1>
      <p className="mata-kuliah-tag">{tugas.nama_mata_kuliah || 'Tanpa mata kuliah'}</p>
      <p><strong>Deadline:</strong> {new Date(tugas.deadline).toLocaleDateString('id-ID')}</p>
      <p><strong>Status:</strong> {tugas.status}</p>
      <p><strong>Deskripsi:</strong></p>
      <p>{tugas.deskripsi || '-'}</p>

      <button className="btn-delete" onClick={handleDelete}>Hapus Tugas</button>
    </div>
  );
}

export default TugasDetail;
