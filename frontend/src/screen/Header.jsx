export default function Header({ onAdd }) {
  return (
    <header className="header">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Marvel_Logo.svg"
        alt="Marvel"
        className="brand-logo"
      />
      <h1 className="app-title">Escuelita de Marvel</h1>
      <button className="primary-btn" onClick={onAdd}>Agregar estudiante</button>
    </header>
  )
}


