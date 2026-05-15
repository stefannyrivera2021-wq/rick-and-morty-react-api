import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import './Details.css'

const getStatusInfo = (status) => {
  switch (status?.toLowerCase()) {
    case 'alive':   return { color: '#00ff88', label: 'Vivo',      icon: '💚' }
    case 'dead':    return { color: '#ff4d4d', label: 'Muerto',    icon: '💀' }
    default:        return { color: '#94a3b8', label: 'Desconocido', icon: '❓' }
  }
}

const getGenderLabel = (gender) => {
  switch (gender?.toLowerCase()) {
    case 'male':   return '♂ Masculino'
    case 'female': return '♀ Femenino'
    default:       return '⚥ Desconocido'
  }
}

const Details = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCharacter = async () => {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`)
        if (!res.ok) throw new Error('Personaje no encontrado')
        const data = await res.json()
        setCharacter(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCharacter()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id])

  if (loading) {
    return (
      <div className="page-content page-container">
        <div className="loading-container">
          <div className="portal-spinner" />
          <p className="loading-text">ESCANEANDO BASE DE DATOS...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page-content page-container">
        <div className="details-error">
          <span>⚠️</span>
          <h2>Personaje no encontrado</h2>
          <p>{error}</p>
          <Link to="/characters" className="btn btn-primary">← Volver</Link>
        </div>
      </div>
    )
  }

  const statusInfo = getStatusInfo(character.status)
  const episodeCount = character.episode?.length || 0
  const firstEpNum = character.episode?.[0]?.split('/').pop()

  return (
    <div className="details-page page-container">
      {/* Back button */}
      <button className="back-btn" data-aos="fade-right" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <div className="details-layout" data-aos="fade-up">
        {/* Character image */}
        <div className="details-image-section" data-aos="zoom-in">
          <div className="details-image-frame">
            <img
              src={character.image}
              alt={character.name}
              className="details-image"
            />
            <div className="details-image-glow" style={{ background: `radial-gradient(circle, ${statusInfo.color}22 0%, transparent 70%)` }} />
          </div>

          {/* Status badge */}
          <div className="status-badge" style={{ borderColor: statusInfo.color, color: statusInfo.color }}>
            <span
              className="status-dot"
              style={{ background: statusInfo.color, boxShadow: `0 0 8px ${statusInfo.color}` }}
            />
            {statusInfo.label}
          </div>
        </div>

        {/* Character info */}
        <div className="details-info" data-aos="fade-left">
          <div className="details-species-tag">{character.species}</div>
          <h1 className="details-name">{character.name}</h1>
          <p className="details-id">ID #{character.id}</p>

          <div className="details-grid" data-aos="fade-up">
            <div className="detail-item">
              <span className="detail-label">Género</span>
              <span className="detail-value">{getGenderLabel(character.gender)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Tipo</span>
              <span className="detail-value">{character.type || 'Sin tipo'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Origen</span>
              <span className="detail-value">{character.origin?.name || 'Desconocido'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Ubicación</span>
              <span className="detail-value">{character.location?.name || 'Desconocida'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Episodios</span>
              <span className="detail-value detail-accent">{episodeCount} apariciones</span>
            </div>
            {firstEpNum && (
              <div className="detail-item">
                <span className="detail-label">Primer episodio</span>
                <span className="detail-value">Ep. {firstEpNum}</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="details-actions">
            <Link
              to={`/species/${encodeURIComponent(character.species)}`}
              className="btn btn-secondary"
            >
              Ver más {character.species}s →
            </Link>
            <Link to="/characters" className="btn btn-primary">
              Todos los personajes
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Details
