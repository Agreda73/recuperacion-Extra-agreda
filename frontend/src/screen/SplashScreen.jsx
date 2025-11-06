export default function SplashScreen({ title, progress }) {
  return (
    <div className="loader-container">
      <div className="loader-card">
        <h1 className="app-title">{title}</h1>
        <div className="progress-wrapper" aria-label="Cargando">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-label">{progress}%</div>
      </div>
    </div>
  )
}


