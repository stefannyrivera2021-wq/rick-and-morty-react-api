import { useEffect, useState } from 'react'
import AOS from 'aos'
import './Episodes.css'

const Episodes = () => {
  const [episodes, setEpisodes] = useState([])
  const [pageInfo, setPageInfo] = useState({})
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const getCharacterIdFromUrl = (url) => {
    if (!url) return 1

    const parts = url.split('/')
    const id = Number(parts[parts.length - 1])

    return Number.isNaN(id) ? 1 : id
  }

  const getSeason = (episodeCode) => {
    if (!episodeCode) return 'Temporada desconocida'

    const season = episodeCode.substring(1, 3)
    return `Temporada ${Number(season)}`
  }

  const getEpisodeNumber = (episodeCode) => {
    if (!episodeCode) return 'Episodio desconocido'

    const episode = episodeCode.substring(4, 6)
    return `Episodio ${Number(episode)}`
  }

  useEffect(() => {
    const fetchEpisodes = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/episode?page=${currentPage}`
        )

        if (!response.ok) {
          throw new Error('No se pudieron cargar los episodios')
        }

        const data = await response.json()

        const episodesWithImages = data.results.map((episode, index) => {
          const charactersList = episode.characters || []

          const selectedIndex =
            charactersList.length > 0
              ? (episode.id + index) % charactersList.length
              : 0

          const selectedCharacterUrl =
            charactersList[selectedIndex] || charactersList[0]

          const characterId = getCharacterIdFromUrl(selectedCharacterUrl)

          return {
            ...episode,
            characterId,
            image: `https://rickandmortyapi.com/api/character/avatar/${characterId}.jpeg`,
          }
        })

        setEpisodes(episodesWithImages)
        setPageInfo(data.info || {})
      } catch (err) {
        setError(err.message || 'Error desconocido')
      } finally {
        setLoading(false)
      }
    }

    fetchEpisodes()
    AOS.refresh()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentPage])

  return (
    <section className="episodes-page page-container">
      <div className="episodes-hero" data-aos="zoom-in">
        <div className="episodes-hero-text">
          <h1>Lista de Episodios</h1>
          <p>
            Explora los episodios de Rick y Morty. Cada tarjeta muestra un
            personaje diferente que aparece en ese episodio.
          </p>
        </div>

        <div className="episodes-hero-portal">
          <img
            src="https://rickandmortyapi.com/api/character/avatar/1.jpeg"
            alt="Rick Sanchez"
          />
          <img
            src="https://rickandmortyapi.com/api/character/avatar/2.jpeg"
            alt="Morty Smith"
          />
        </div>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="portal-spinner" />
          <p className="loading-text">CARGANDO EPISODIOS...</p>
        </div>
      )}

      {!loading && error && (
        <div className="no-results">
          <span className="no-results-emoji">⚠️</span>
          <h3>Error de conexión</h3>
          <p>{error}</p>
          <button
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="results-count episodes-count" data-aos="fade-right">
            {pageInfo.count ? `${pageInfo.count} episodios encontrados` : ''}
          </p>

          <div className="episodes-grid">
            {episodes.map((episode, index) => (
              <article
                key={episode.id}
                className="episode-card"
                data-aos="zoom-in-up"
                data-aos-delay={index * 45}
              >
                <div className="episode-image">
                  <img src={episode.image} alt={episode.name} />

                  <span className="episode-code">{episode.episode}</span>
                </div>

                <div className="episode-body">
                  <h2>{episode.name}</h2>

                  <p>
                    <strong>{getSeason(episode.episode)}</strong>
                    <span> • {getEpisodeNumber(episode.episode)}</span>
                  </p>

                  <p>Estreno: {episode.air_date}</p>

                  <div className="episode-character">
                    <span>Personaje destacado</span>
                    <strong>Personaje #{episode.characterId}</strong>
                    <small>Imagen tomada desde la API</small>
                  </div>

                  <div className="episode-footer">
                    <span>{episode.characters.length} personajes</span>
                    <span className="episode-status">Datos desde API</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {pageInfo.pages > 1 && (
            <div className="pagination">
              <button
                className="page-btn"
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
              >
                ««
              </button>

              <button
                className="page-btn"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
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
                onClick={() =>
                  setCurrentPage((p) => Math.min(pageInfo.pages, p + 1))
                }
                disabled={currentPage === pageInfo.pages}
              >
                Siguiente ›
              </button>

              <button
                className="page-btn"
                onClick={() => setCurrentPage(pageInfo.pages)}
                disabled={currentPage === pageInfo.pages}
              >
                »»
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default Episodes