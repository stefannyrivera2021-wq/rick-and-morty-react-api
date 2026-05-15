import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './Nav.css'

const Nav = () => {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()

    const searchValue = search.trim().toLowerCase()

    if (searchValue === '') return

    navigate(`/characters?search=${encodeURIComponent(searchValue)}`)
    setSearch('')
  }

  return (
    <header className="nav-container">
      <nav className="nav-content">
        <NavLink to="/" className="nav-logo">
          <span className="logo-icon">✺</span>
          <span>Rick&Morty</span>
        </NavLink>

        <div className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Inicio
          </NavLink>

          <NavLink
            to="/characters"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Personajes
          </NavLink>

          <NavLink
            to="/species"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Especie Filtrada
          </NavLink>
        </div>

        <form className="nav-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Buscar personaje..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit" aria-label="Buscar personaje">
            🔍
          </button>
        </form>
      </nav>
    </header>
  )
}

export default Nav