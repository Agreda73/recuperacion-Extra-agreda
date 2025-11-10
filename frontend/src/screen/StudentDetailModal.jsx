export default function StudentDetailModal({ selected, detail, grados, isSaving, onChange, onClose, onUpdate, onDelete }) {
  if (!selected) return null
  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Detalle de estudiante</h3>
          <button className="icon-btn" aria-label="Cerrar" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onUpdate(); }} className="form-grid">
          <div className="form-field">
            <label htmlFor="detail-carnet">Carnet</label>
            <input id="detail-carnet" name="carnet" inputMode="numeric" value={detail?.carnet ?? ''} onChange={onChange} />
          </div>
          <div className="form-field">
            <label htmlFor="detail-nombre">Nombre</label>
            <input id="detail-nombre" name="nombre" value={detail?.nombre ?? ''} onChange={onChange} />
          </div>
          <div className="form-field">
            <label htmlFor="detail-apellido">Apellido</label>
            <input id="detail-apellido" name="apellido" value={detail?.apellido ?? ''} onChange={onChange} />
          </div>
          <div className="form-field">
            <label htmlFor="detail-grado">Grado</label>
            <select id="detail-grado" name="grado" value={detail?.grado ?? ''} onChange={onChange}>
              <option value="" disabled>Seleccione grado</option>
              {grados.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="form-field checkbox-field">
            <label htmlFor="detail-activo">Estado</label>
            <div className="switch">
              <input id="detail-activo" name="activo" type="checkbox" checked={!!detail?.activo} onChange={onChange} />
              <span>{detail?.activo ? 'Activo' : 'Inactivo'}</span>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="secondary-btn" onClick={onClose} disabled={isSaving}>Cerrar</button>
            <button type="button" className="danger-btn" onClick={onDelete} disabled={isSaving}>Eliminar</button>
            <button type="submit" className="primary-btn" disabled={isSaving}>{isSaving ? 'Guardando...' : 'Actualizar'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}



