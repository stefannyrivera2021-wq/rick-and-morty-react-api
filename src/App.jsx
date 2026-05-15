import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Nav from './Components/Nav/Nav'
import Footer from './Components/Footer/Footer'
import MoonStarsAnimation from './Components/MoonStarsAnimation/MoonStarsAnimation'

import Home from './Pages/Home/Home'
import Characters from './Pages/Characters/Characters'
import Species from './Pages/Species/Species'
import Details from './Pages/Details/Details'
import Episodes from './Pages/Episodes/Episodes'
import Error from './Pages/Error/Error'

function App() {
  return (
    <Router>
      <div className="portal-bg" />

      <MoonStarsAnimation />

      <Nav />

      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/characters/:id" element={<Details />} />
          <Route path="/species" element={<Species />} />
          <Route path="/species/:name" element={<Species />} />
          <Route path="/episodes" element={<Episodes />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  )
}

export default App