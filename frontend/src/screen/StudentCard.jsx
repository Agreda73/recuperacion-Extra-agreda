export default function StudentCard({ student, onClick }) {
  return (
    <button className="student-card" onClick={onClick}>
      <div className="card-header">
        <span className={student.activo ? 'badge badge-ok' : 'badge badge-warn'}>
          {student.activo ? 'Activo' : 'Inactivo'}
        </span>
      </div>
      <div className="card-body">
        <div className="student-name">{student.nombre} {student.apellido}</div>
        <div className="student-meta">Carnet: {student.carnet}</div>
        <div className="student-meta">{student.grado}</div>
      </div>
    </button>
  )
}


