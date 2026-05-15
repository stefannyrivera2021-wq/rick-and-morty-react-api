import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <span>⚛</span>
          <span>Rick & Morty Universe</span>
        </div>
        <p className="footer-credit">
          Datos de{' '}
          <a href="https://rickandmortyapi.com" target="_blank" rel="noreferrer">
            rickandmortyapi.com
          </a>
        </p>
        <p className="footer-note">
          Stefanny Moreno - Universidad de la Amazonia - 2026
        </p>
      </div>
    </footer>
  )
}

export default Footer
