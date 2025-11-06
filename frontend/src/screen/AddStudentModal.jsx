export default function AddStudentModal({ isOpen, form, grados, isSaving, onChange, onCancel, onSubmit }) {
  if (!isOpen) return null
  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Agregar estudiante</h3>
          <button className="icon-btn" aria-label="Cerrar" onClick={onCancel}>✕</button>
        </div>
        <form onSubmit={onSubmit} className="form-grid">
          <div className="form-field">
            <label htmlFor="carnet">Carnet</label>
            <input id="carnet" name="carnet" inputMode="numeric" value={form.carnet} onChange={onChange} placeholder="Solo números" />
          </div>
          <div className="form-field">
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" value={form.nombre} onChange={onChange} />
          </div>
          <div className="form-field">
            <label htmlFor="apellido">Apellido</label>
            <input id="apellido" name="apellido" value={form.apellido} onChange={onChange} />
          </div>
          <div className="form-field">
            <label htmlFor="grado">Grado</label>
            <select id="grado" name="grado" value={form.grado} onChange={onChange}>
              <option value="" disabled>Seleccione grado</option>
              {grados.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="form-field checkbox-field">
            <label htmlFor="activo">Estado</label>
            <div className="switch">
              <input id="activo" name="activo" type="checkbox" checked={form.activo} onChange={onChange} />
              <span>{form.activo ? 'Activo' : 'Inactivo'}</span>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="secondary-btn" onClick={onCancel} disabled={isSaving}>Cancelar</button>
            <button type="submit" className="primary-btn" disabled={isSaving}>{isSaving ? 'Guardando...' : 'Guardar'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}


