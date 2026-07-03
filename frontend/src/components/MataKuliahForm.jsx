import { useState } from 'react';

function MataKuliahForm({ onSubmit }) {
  const [nama, setNama] = useState('');
  const [dosen, setDosen] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ nama, dosen });
    setNama('');
    setDosen('');
  };

  return (
    <form className="mk-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nama mata kuliah"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Nama dosen"
        value={dosen}
        onChange={(e) => setDosen(e.target.value)}
        required
      />
      <button type="submit" className="btn-submit">Tambah</button>
    </form>
  );
}

export default MataKuliahForm;
