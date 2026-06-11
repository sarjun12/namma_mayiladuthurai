import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Places from './pages/Places'
import DeltaLife from './pages/DeltaLife'
import FoodLifestyle from './pages/FoodLifestyle'
import Gallery from './pages/Gallery'
import Directory from './pages/Directory'

function NotFound() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen text-center px-4"
      style={{ backgroundColor: '#f8f4e3' }}
    >
      <span className="text-8xl mb-6">🛕</span>
      <h1 className="text-4xl font-bold mb-3" style={{ color: '#7c5c3a' }}>Page Not Found</h1>
      <p className="mb-8 max-w-sm" style={{ color: '#374151' }}>
        The page you are looking for doesn't exist. Perhaps the Cauvery carried it away.
      </p>
      <a href="/" className="btn-primary">
        ← Back to Home
      </a>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/places" element={<Places />} />
            <Route path="/delta-life" element={<DeltaLife />} />
            <Route path="/food-lifestyle" element={<FoodLifestyle />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
