import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import AOS from 'aos'
import CardCharacter from '../../Components/CardCharacter/CardCharacter'
import './Characters.css'

const API_URL = 'https://rickandmortyapi.com/api/character'

const Characters = () => {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pageInfo, setPageInfo] = useState({})
  const [currentPage, setCurrentPage] = useState(1)
  const [reloadKey, setReloadKey] = useState(0)
  const [searchParams, setSearchParams] = useSearchParams()

  const searchQuery = searchParams.get('search') || ''
  const normalizedSearchQuery = searchQuery.trim().toLowerCase()

  useEffect(() => {
    setCurrentPage(1)
  }, [normalizedSearchQuery])

  const fetchWithRetry = async (url, retries = 2) => {
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response = await fetch(url)

        return response
      } catch (error) {
        if (attempt === retries) {
          throw error
        }

        await new Promise((resolve) => setTimeout(resolve, 700))
      }
    }
  }

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true)
      setError(null)

      try {
        let url = `${API_URL}?page=${currentPage}`

        if (normalizedSearchQuery) {
          url += `&name=${encodeURIComponent(normalizedSearchQuery)}`
        }

        const res = await fetchWithRetry(url)

        if (res.status === 404) {
          setCharacters([])
          setPageInfo({})
          setError('no-results')
          return
        }

        if (!res.ok) {
          throw new Error('No se pudieron cargar los personajes')
        }

        const data = await res.json()

        setCharacters(data.results || [])
        setPageInfo(data.info || {})
      } catch (err) {
        setCharacters([])
        setPageInfo({})
        setError('connection')
      } finally {
        setLoading(false)
      }
    }

    fetchCharacters()
    AOS.refresh()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentPage, normalizedSearchQuery, reloadKey])

  const clearSearch = () => {
    setSearchParams({})
    setCurrentPage(1)
    setError(null)
  }

  const retryLoad = () => {
    setError(null)
    setReloadKey((prev) => prev + 1)
  }

  const goToFirstPage = () => {
    setCurrentPage(1)
  }

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1))
  }

  const goToNextPage = () => {
    setCurrentPage((prev) => {
      if (!pageInfo.pages) return prev
      return Math.min(pageInfo.pages, prev + 1)
    })
  }

  const goToLastPage = () => {
    if (pageInfo.pages) {
      setCurrentPage(pageInfo.pages)
    }
  }

  return (
    <div className="characters-page page-container">
      <div className="page-header" data-aos="fade-down">
        <h1 className="section-title">Personajes</h1>

        <p className="section-subtitle">
          {normalizedSearchQuery
            ? `Resultados para "${normalizedSearchQuery}"`
            : 'Todos los personajes del universo Rick & Morty'}
        </p>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="portal-spinner" />
          <p className="loading-text">CARGANDO PERSONAJES...</p>
        </div>
      )}

      {!loading && error === 'connection' && (
        <div className="no-results">
          <span className="no-results-emoji">⚠️</span>
          <h3>Error de conexión</h3>
          <p>
            No se pudo conectar con la API en este momento. Intenta nuevamente.
          </p>

          <button className="btn btn-primary" onClick={retryLoad}>
            Reintentar
          </button>
        </div>
      )}

      {!loading && error === 'no-results' && (
        <div className="no-results">
          <span className="no-results-emoji">👽</span>
          <h3>No encontramos nada en este universo</h3>
          <p>
            No hay personajes que coincidan con "{normalizedSearchQuery}"
          </p>

          <button className="btn btn-primary" onClick={clearSearch}>
            Ver todos
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="results-count" data-aos="fade-right">
            {pageInfo.count ? `${pageInfo.count} personajes encontrados` : ''}
          </p>

          <div className="characters-grid" data-aos="fade-up">
            {characters.map((char, i) => (
              <div
                key={char.id}
                data-aos="zoom-in-up"
                data-aos-delay={i * 45}
                style={{ animationDelay: `${i * 0.04}s` }}
              >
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
              <button
                className="page-btn"
                onClick={goToFirstPage}
                disabled={currentPage === 1 || loading}
              >
                ««
              </button>

              <button
                className="page-btn"
                onClick={goToPreviousPage}
                disabled={currentPage === 1 || loading}
              >
                ‹ Anterior
              </button>

              <span className="page-indicator">
                <span className="page-current">{currentPage}</span>
                <span className="page-separator">/</span>
                <span>{pageInfo.pages}</span>
              </span>

              <button
                className="page-btn"
                onClick={goToNextPage}
                disabled={currentPage === pageInfo.pages || loading}
              >
                Siguiente ›
              </button>

              <button
                className="page-btn"
                onClick={goToLastPage}
                disabled={currentPage === pageInfo.pages || loading}
              >
                »»
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Characters