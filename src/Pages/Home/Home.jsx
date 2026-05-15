import { Link, useNavigate } from 'react-router-dom'
import './Home.css'

const FEATURE_CARDS = [
  {
    title: 'Personajes',
    text: 'Ver personajes',
    to: '/characters',
    className: 'panel-green',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    secondImage: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  },
  {
    title: 'Episodios',
    text: 'Ver episodios',
    to: '/episodes',
    className: 'panel-blue',
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
    secondImage: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
  },
]

const Home = () => {
  const navigate = useNavigate()

  const handleSpeciesChange = (event) => {
    const value = event.target.value

    if (value) {
      navigate(`/species/${encodeURIComponent(value)}`)
    }
  }

  return (
    <div className="home-cinematic">
      <section className="home-stage page-container">
        <div className="hero-copy" data-aos="zoom-in">
          <h1 className="main-logo-title">API Rick y Morty</h1>

          <div className="subtitle-row">
            <span />
            <p>Explora el Multiverso de Rick y Morty</p>
            <span />
          </div>
        </div>

        <div
          className="moving-portal"
          aria-hidden="true"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <div className="portal-orbit orbit-one" />
          <div className="portal-orbit orbit-two" />
          <div className="portal-orbit orbit-three" />
        </div>

        <div className="home-panels" data-aos="fade-up" data-aos-delay="250">
          {FEATURE_CARDS.map((card, index) => (
            <Link
              key={card.title}
              to={card.to}
              className={`home-panel ${card.className}`}
              data-aos="flip-left"
              data-aos-delay={index * 120}
            >
              <h2>{card.title}</h2>

              <div className="panel-images">
                <img src={card.image} alt={card.title} />
                <img src={card.secondImage} alt={card.title} />
              </div>

              <strong>{card.text}</strong>
            </Link>
          ))}

          <div className="filter-box" data-aos="flip-right" data-aos-delay="300">
            <h2>Filtrar por Especie</h2>

            <label className="filter-select-wrap">
              <span>🔍</span>

              <select defaultValue="" onChange={handleSpeciesChange}>
                <option value="" disabled>
                  Seleccionar especie
                </option>
                <option value="Human">Human</option>
                <option value="Alien">Alien</option>
                <option value="Robot">Robot</option>
                <option value="Mythological Creature">
                  Mythological Creature
                </option>
                <option value="Animal">Animal</option>
                <option value="Humanoid">Humanoid</option>
                <option value="Cronenberg">Cronenberg</option>
              </select>
            </label>
          </div>
        </div>

        <div className="welcome-text" data-aos="fade-up" data-aos-delay="450">
          <h2>¡Bienvenido al Portal del Multiverso!</h2>
          <p>
            Consulta personajes, explora episodios, busca por nombre y filtra la
            información por especie.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Home