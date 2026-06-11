import { Link } from 'react-router-dom'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/places', label: 'Places' },
  { to: '/delta-life', label: 'Delta Life' },
  { to: '/food-lifestyle', label: 'Food & Life' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/directory', label: 'Directory' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={{ backgroundColor: '#1b4332', color: '#d1fae5' }}>
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left: Logo + tagline */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🛕</span>
              <span
                className="text-xl font-bold font-tamil"
                style={{ color: '#fefdf8', fontFamily: 'Georgia, serif' }}
              >
                நம்ம மயிலாடுதுறை
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#74c69d' }}>
              The Temple Town of the Cauvery Delta — a portal celebrating the heritage,
              culture, food, and living traditions of Mayiladuthurai district, Tamil Nadu.
            </p>
            <div className="flex gap-3 mt-2">
              <span
                className="text-xs px-3 py-1 rounded-full border"
                style={{ backgroundColor: '#2d6a4f', color: '#d1fae5', borderColor: '#40916c' }}
              >
                🌾 Delta Culture
              </span>
              <span
                className="text-xs px-3 py-1 rounded-full border"
                style={{ backgroundColor: '#2d6a4f', color: '#d1fae5', borderColor: '#40916c' }}
              >
                🛕 Temple Town
              </span>
            </div>
          </div>

          {/* Center: Quick links */}
          <div className="flex flex-col gap-3">
            <h3
              className="font-bold text-lg pb-2 border-b"
              style={{ color: '#d1fae5', borderColor: '#2d6a4f' }}
            >
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors duration-200 hover:underline underline-offset-2"
                    style={{ color: '#74c69d' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#e9a825')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#74c69d')}
                  >
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Emergency + info */}
          <div className="flex flex-col gap-4">
            <h3
              className="font-bold text-lg pb-2 border-b"
              style={{ color: '#d1fae5', borderColor: '#2d6a4f' }}
            >
              Important
            </h3>
            <div className="flex flex-col gap-3">
              {/* Emergency badge */}
              <div
                className="flex items-center gap-3 rounded-xl px-4 py-3 border"
                style={{ backgroundColor: '#7a1a0a', borderColor: '#b5361a' }}
              >
                <span className="text-2xl">🚨</span>
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold" style={{ color: '#fca5a5' }}>
                    Emergency Number
                  </p>
                  <p className="text-2xl font-bold" style={{ color: '#fca5a5' }}>112</p>
                </div>
              </div>
              {/* District info */}
              <div
                className="rounded-xl px-4 py-3 text-sm"
                style={{ backgroundColor: '#2d6a4f' }}
              >
                <p className="font-semibold mb-1" style={{ color: '#d1fae5' }}>📍 Mayiladuthurai District</p>
                <p style={{ color: '#74c69d' }}>Tamil Nadu, India</p>
                <p style={{ color: '#74c69d' }}>District HQ: Mayiladuthurai</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', backgroundColor: '#2d6a4f' }} />

      {/* Bottom bar */}
      <div style={{ backgroundColor: '#0f2419' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm" style={{ color: '#74c69d' }}>
            © {currentYear} நம்ம மயிலாடுதுறை · Namma Mayiladuthurai. Made with ❤️ for the district.
          </p>
          <p className="text-xs" style={{ color: '#40916c' }}>
            A community tourism portal · Not an official government site
          </p>
        </div>
      </div>
    </footer>
  )
}
