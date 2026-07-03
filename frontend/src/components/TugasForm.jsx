import { useState, useEffect } from 'react';

// Component form, menerima daftar mata kuliah lewat props untuk dropdown
function TugasForm({ mataKuliahList, onSubmit, initialData }) {
  const [judul, setJudul] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState('belum');
  const [mataKuliahId, setMataKuliahId] = useState('');

  // useEffect untuk isi ulang form ketika mode edit (initialData berubah)
  useEffect(() => {
    if (initialData) {
      setJudul(initialData.judul || '');
      setDeskripsi(initialData.deskripsi || '');
      setDeadline(initialData.deadline ? initialData.deadline.substring(0, 10) : '');
      setStatus(initialData.status || 'belum');
      setMataKuliahId(initialData.mata_kuliah_id || '');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      judul,
      deskripsi,
      deadline,
      status,
      mata_kuliah_id: mataKuliahId || null
    });
    // reset form setelah submit jika bukan mode edit
    if (!initialData) {
      setJudul('');
      setDeskripsi('');
      setDeadline('');
      setStatus('belum');
      setMataKuliahId('');
    }
  };

  return (
    <form className="tugas-form" onSubmit={handleSubmit}>
      <label>Judul Tugas</label>
      <input
        type="text"
        value={judul}
        onChange={(e) => setJudul(e.target.value)}
        placeholder="Contoh: UAS Pemrograman Web 2"
        required
      />

      <label>Deskripsi</label>
      <textarea
        value={deskripsi}
        onChange={(e) => setDeskripsi(e.target.value)}
        placeholder="Deskripsi singkat tugas"
      />

      <label>Deadline</label>
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        required
      />

      <label>Mata Kuliah</label>
      <select value={mataKuliahId} onChange={(e) => setMataKuliahId(e.target.value)}>
        <option value="">-- Pilih Mata Kuliah --</option>
        {mataKuliahList.map((mk) => (
          <option key={mk.id} value={mk.id}>{mk.nama}</option>
        ))}
      </select>

      <label>Status</label>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="belum">Belum</option>
        <option value="proses">Proses</option>
        <option value="selesai">Selesai</option>
      </select>

      <button type="submit" className="btn-submit">
        {initialData ? 'Simpan Perubahan' : 'Tambah Tugas'}
      </button>
    </form>
  );
}

export default TugasForm;
