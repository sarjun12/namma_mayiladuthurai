import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/places', label: 'Places' },
  { to: '/delta-life', label: 'Delta Life' },
  { to: '/food-lifestyle', label: 'Food & Life' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/directory', label: 'Directory' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    isActive
      ? 'underline underline-offset-4 decoration-2 font-semibold transition-all duration-200'
      : 'font-medium transition-all duration-200 hover:opacity-80'

  const linkStyle = (isActive) =>
    isActive
      ? { color: '#e9a825' }            /* sunGold active */
      : { color: '#d1fae5' }            /* mintLight default */

  return (
    <nav className="sticky top-0 z-50 shadow-lg" style={{ backgroundColor: '#2d6a4f' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-2 group"
            onClick={() => setMenuOpen(false)}
          >
            <span className="text-2xl group-hover:scale-110 transition-transform duration-200">🛕</span>
            <span
              className="font-bold text-lg leading-tight font-tamil"
              style={{ color: '#fefdf8', fontFamily: 'Georgia, serif' }}
            >
              நம்ம மயிலாடுதுறை
            </span>
          </NavLink>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => linkClass({ isActive })}
                style={({ isActive }) => linkStyle(isActive)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            id="navbar-hamburger"
            className="md:hidden flex flex-col justify-center items-center gap-1.5 p-2 rounded-lg transition-colors duration-200"
            style={{ '--hover-bg': '#1b4332' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1b4332'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="md:hidden border-t animate-slide-down"
          style={{ backgroundColor: '#1b4332', borderColor: '#2d6a4f' }}
        >
          <div className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className="px-4 py-3 rounded-lg font-medium transition-all duration-200"
                style={({ isActive }) => ({
                  backgroundColor: isActive ? '#2d6a4f' : 'transparent',
                  color: isActive ? '#e9a825' : '#d1fae5',
                  textDecoration: isActive ? 'underline' : 'none',
                  textUnderlineOffset: '4px',
                })}
                onMouseEnter={e => { if (!e.currentTarget.dataset.active) e.currentTarget.style.backgroundColor = '#2d6a4f' }}
                onMouseLeave={e => { if (!e.currentTarget.dataset.active) e.currentTarget.style.backgroundColor = 'transparent' }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
