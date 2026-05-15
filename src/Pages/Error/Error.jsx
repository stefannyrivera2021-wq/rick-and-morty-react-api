import { Link } from 'react-router-dom'
import './Error.css'

const Error = () => {
  return (
    <div className="error-page page-container">
      <div className="error-content">

        <div className="error-portal">
          <div className="error-ring" />
          <div className="error-ring ring-2" />
          <div className="error-ring ring-3" />
          <span className="error-code">404</span>
        </div>

        <h1 className="error-title">Dimensión no encontrada</h1>
        <p className="error-subtitle">
          Parece que te perdiste en el multiverso. Esta página no existe
          en ninguna de las 9,999 dimensiones conocidas.
        </p>

        <div className="error-actions">
          <Link to="/" className="btn btn-primary">🏠 Ir al inicio</Link>
          <Link to="/characters" className="btn btn-secondary">Ver personajes</Link>
        </div>

        <p className="error-quote">"Wubba lubba dub dub" — Rick Sanchez</p>
      </div>
    </div>
  )
}

export default Error