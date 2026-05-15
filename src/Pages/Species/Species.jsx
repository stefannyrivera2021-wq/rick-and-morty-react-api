import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import CardCharacter from '../../Components/CardCharacter/CardCharacter'
import './Species.css'

const SPECIES_LIST = [
  { name: 'Human',                 emoji: '👤', color: '#ffe414' },
  { name: 'Alien',                 emoji: '👽', color: '#00d4ff' },
  { name: 'Robot',                 emoji: '🤖', color: '#8b5cf6' },
  { name: 'Mythological Creature', emoji: '🐉', color: '#ffd700' },
  { name: 'Animal',                emoji: '🐾', color: '#f97316' },
  { name: 'Humanoid',              emoji: '🧬', color: '#ec4899' },
  { name: 'Cronenberg',            emoji: '🧟', color: '#84cc16' },
  { name: 'Disease',               emoji: '🦠', color: '#ef4444' },
  { name: 'unknown',               emoji: '❓', color: '#94a3b8' },
]

const Species = () => {
  const { name: speciesParam } = useParams()
  const navigate = useNavigate()

  const [selectedSpecies, setSelectedSpecies] = useState(speciesParam || '')
  const [characters, setCharacters]           = useState([])
  const [loading, setLoading]                 = useState(false)
  const [error, setError]                     = useState(null)
  const [pageInfo, setPageInfo]               = useState({})
  const [currentPage, setCurrentPage]         = useState(1)

  useEffect(() => {
    if (speciesParam) {
      setSelectedSpecies(speciesParam)
      setCurrentPage(1)
    }
  }, [speciesParam])

  useEffect(() => {
    if (!selectedSpecies) return

    const fetchBySpecies = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(
          `https://rickandmortyapi.com/api/character?page=${currentPage}&species=${encodeURIComponent(selectedSpecies)}`
        )
        if (res.status === 404) {
          setCharacters([])
          setPageInfo({})
          setError('no-results')
          return
        }
        if (!res.ok) throw new Error('Error al cargar')
        const data = await res.json()
        setCharacters(data.results)
        setPageInfo(data.info)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchBySpecies()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [selectedSpecies, currentPage])

  const handleSelect = (sp) => {
    setSelectedSpecies(sp)
    setCurrentPage(1)
    navigate(`/species/${encodeURIComponent(sp)}`)
  }

  const currentInfo = SPECIES_LIST.find(
    s => s.name.toLowerCase() === selectedSpecies.toLowerCase()
  )

  return (
    <div className="species-page page-container">

      <div className="page-header">
        <h1 className="section-title">Filtrar por Especie</h1>
        <p className="section-subtitle">Selecciona una especie para explorar sus personajes</p>
      </div>

      <div className="species-selector">
        {SPECIES_LIST.map(sp => (
          <button
            key={sp.name}
            className={`species-btn ${selectedSpecies === sp.name ? 'active' : ''}`}
            onClick={() => handleSelect(sp.name)}
            style={{ '--sp-color': sp.color }}
          >
            <span>{sp.emoji}</span>
            <span>{sp.name}</span>
          </button>
        ))}
      </div>

      {!selectedSpecies && (
        <div className="species-placeholder">
          <span className="placeholder-icon">🌌</span>
          <p>Selecciona una especie para ver sus personajes</p>
        </div>
      )}

      {selectedSpecies && (
        <div className="species-results">
          <div className="results-header">
            <h2 className="results-title" style={{ color: currentInfo?.color }}>
              {currentInfo?.emoji} {selectedSpecies}
            </h2>
            {pageInfo.count && (
              <span className="results-count">{pageInfo.count} personajes</span>
            )}
          </div>

          {loading && (
            <div className="loading-container">
              <div className="portal-spinner" />
              <p className="loading-text">ESCANEANDO UNIVERSO...</p>
            </div>
          )}

          {!loading && error === 'no-results' && (
            <div className="no-results">
              <span className="no-results-emoji">🔭</span>
              <h3>Sin resultados</h3>
              <p>No encontramos personajes de especie "{selectedSpecies}"</p>
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="characters-grid">
                {characters.map((char, i) => (
                  <div key={char.id} style={{ animationDelay: `${i * 0.04}s` }}>
                    <CardCharacter
                      id={char.id}
                      name={char.name}
                      image={char.image}
                      species={char.species}
                      status={char.status}
                      gender={char.gender}
                    />
                  </div>
                ))}
              </div>

              {pageInfo.pages > 1 && (
                <div className="pagination">
                  <button className="page-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>‹ Anterior</button>
                  <span className="page-indicator">
                    <span className="page-current">{currentPage}</span>
                    <span className="page-separator">/</span>
                    <span>{pageInfo.pages}</span>
                  </span>
                  <button className="page-btn" onClick={() => setCurrentPage(p => Math.min(pageInfo.pages, p + 1))} disabled={currentPage === pageInfo.pages}>Siguiente ›</button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default Species