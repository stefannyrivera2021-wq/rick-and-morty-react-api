import { Link } from 'react-router-dom'
import './CardCharacter.css'

// Helper to get status color and icon
const getStatusInfo = (status) => {
  switch (status?.toLowerCase()) {
    case 'alive':   return { color: '#00ff88', icon: '●', label: 'Vivo' }
    case 'dead':    return { color: '#ff4d4d', icon: '●', label: 'Muerto' }
    default:        return { color: '#94a3b8', icon: '●', label: 'Desconocido' }
  }
}

const getGenderIcon = (gender) => {
  switch (gender?.toLowerCase()) {
    case 'male':   return '♂'
    case 'female': return '♀'
    default:       return '⚥'
  }
}

const CardCharacter = ({ id, name, image, species, status, gender }) => {
  const statusInfo = getStatusInfo(status)

  return (
    <Link to={`/characters/${id}`} className="card-link">
      <article className="character-card">
        {/* Image */}
        <div className="card-image-wrapper">
          <img
            src={image}
            alt={name}
            className="card-image"
            loading="lazy"
          />
          <div className="card-image-overlay" />
          <span className="card-species-badge">{species}</span>
        </div>

        {/* Info */}
        <div className="card-info">
          <h3 className="card-name">{name}</h3>
          <div className="card-meta">
            <span className="card-status" style={{ color: statusInfo.color }}>
              <span className="status-dot" style={{ background: statusInfo.color, boxShadow: `0 0 6px ${statusInfo.color}` }} />
              {statusInfo.label}
            </span>
            <span className="card-gender">{getGenderIcon(gender)}</span>
          </div>
        </div>

        {/* Hover glow border */}
        <div className="card-glow" />
      </article>
    </Link>
  )
}

export default CardCharacter
