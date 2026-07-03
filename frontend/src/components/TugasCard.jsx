import { Link } from 'react-router-dom';

// Component menerima data lewat props, dan fungsi callback lewat props
function TugasCard({ tugas, onStatusChange, onDelete }) {
  const statusColor = {
    belum: '#e57373',
    proses: '#ffb74d',
    selesai: '#81c784'
  };

  return (
    <div className="tugas-card">
      <div className="tugas-card-header">
        <h3>{tugas.judul}</h3>
        <span
          className="status-badge"
          style={{ backgroundColor: statusColor[tugas.status] }}
        >
          {tugas.status}
        </span>
      </div>
      <p className="mata-kuliah-tag">{tugas.nama_mata_kuliah || 'Tanpa mata kuliah'}</p>
      <p className="deadline">Deadline: {new Date(tugas.deadline).toLocaleDateString('id-ID')}</p>

      <div className="tugas-card-actions">
        <select
          value={tugas.status}
          onChange={(e) => onStatusChange(tugas.id, e.target.value)}
        >
          <option value="belum">Belum</option>
          <option value="proses">Proses</option>
          <option value="selesai">Selesai</option>
        </select>
        <Link to={`/tugas/${tugas.id}`} className="btn-detail">Detail</Link>
        <button className="btn-delete" onClick={() => onDelete(tugas.id)}>Hapus</button>
      </div>
    </div>
  );
}

export default TugasCard;
