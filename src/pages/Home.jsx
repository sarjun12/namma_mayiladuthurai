import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const stats = [
  { icon: '👥', label: 'Population', value: '9.18L' },
  { icon: '🛕', label: 'Temples', value: '400+' },
  { icon: '🏘️', label: 'Villages', value: '629' },
  { icon: '🗺️', label: 'Taluks', value: '6' },
]

const tickerFacts = [
  'Mayiladuthurai became a separate district in 2020',
  'Home to 400+ ancient temples, mostly Chola era',
  "Cauvery delta makes it Tamil Nadu's rice bowl",
  'Poompuhar was an ancient Chola sea port',
  'Tranquebar was a Danish colonial trading post',
]

const exploreCards = [
  {
    to: '/places',
    emoji: '🛕',
    title: 'Sacred Places',
    desc: 'Ancient temples, heritage sites, and pilgrim destinations waiting to be explored.',
    gradient: 'linear-gradient(135deg, #1b4332, #40916c)',
  },
  {
    to: '/delta-life',
    emoji: '🌾',
    title: 'Delta Life',
    desc: 'Rice fields, river banks, fishing communities — the soul of rural Tamil Nadu.',
    gradient: 'linear-gradient(135deg, #1a6b8a, #2d6a4f)',
  },
  {
    to: '/food-lifestyle',
    emoji: '🍛',
    title: 'Food & Lifestyle',
    desc: 'Samba rice, Kari Dosai, seafood curries and the festivals that bring them to life.',
    gradient: 'linear-gradient(135deg, #7c5c3a, #e9a825)',
  },
]

export default function Home() {
  const [tickerIndex, setTickerIndex] = useState(0)
  const [tickerVisible, setTickerVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerVisible(false)
      setTimeout(() => {
        setTickerIndex((prev) => (prev + 1) % tickerFacts.length)
        setTickerVisible(true)
      }, 400)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <main>
      {/* Hero Section */}
      <section
        className="relative overflow-hidden min-h-screen flex flex-col justify-center items-center text-white px-4 py-20"
        style={{ background: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #40916c 100%)' }}
      >
        {/* Decorative circles */}
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: '#40916c', opacity: 0.25 }} />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: '#74c69d', opacity: 0.15 }} />

        <div className="relative z-10 text-center max-w-4xl mx-auto animate-fade-in">
          {/* Badge */}
          <span
            className="inline-block text-sm font-medium px-4 py-1.5 rounded-full mb-6 border backdrop-blur-sm"
            style={{ backgroundColor: 'rgba(27,67,50,0.6)', color: '#d1fae5', borderColor: '#74c69d' }}
          >
            🛕 Welcome to the Temple Town of the Cauvery Delta
          </span>

          {/* Tamil heading */}
          <h1
            className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-2xl font-tamil leading-tight"
            style={{ fontFamily: 'Georgia, serif', color: '#fefdf8' }}
          >
            நம்ம மயிலாடுதுறை
          </h1>

          <p className="text-xl md:text-2xl mb-3 font-light tracking-wide" style={{ color: '#d1fae5' }}>
            The Temple Town of the Cauvery Delta
          </p>
          <p className="mb-10 max-w-xl mx-auto text-base" style={{ color: '#74c69d' }}>
            Discover ancient temples, rich heritage, delta life, vibrant festivals, and the warmth of Tamil hospitality.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/places"
              className="font-bold px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105 shadow-xl text-base"
              style={{ backgroundColor: '#fefdf8', color: '#1b4332' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d1fae5')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#fefdf8')}
            >
              🗺️ Explore Places
            </Link>
            <Link
              to="/directory"
              className="font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105 shadow-lg text-base border backdrop-blur-sm"
              style={{ backgroundColor: 'rgba(64,145,108,0.5)', color: '#fefdf8', borderColor: '#74c69d' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#40916c')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'rgba(64,145,108,0.5)')}
            >
              📖 Local Directory
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
          <span className="text-xs uppercase tracking-widest" style={{ color: '#74c69d' }}>Scroll</span>
          <span className="text-xl" style={{ color: '#74c69d' }}>↓</span>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4" style={{ backgroundColor: '#fefdf8' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border"
                style={{ backgroundColor: '#f8f4e3', borderColor: '#b7e4c7' }}
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold mb-1" style={{ color: '#2d6a4f' }}>{stat.value}</div>
                <div className="text-sm font-medium uppercase tracking-wider" style={{ color: '#7c5c3a' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Ticker */}
      <section className="py-4 px-4 overflow-hidden" style={{ backgroundColor: '#1b4332' }}>
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <span
            className="font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider shrink-0"
            style={{ backgroundColor: '#e9a825', color: '#1b4332' }}
          >
            📢 Did You Know?
          </span>
          <div className="overflow-hidden flex-1">
            <p
              className={`text-sm md:text-base font-medium transition-all duration-400 ${tickerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
              style={{ color: '#d1fae5' }}
            >
              {tickerFacts[tickerIndex]}
            </p>
          </div>
          <div className="flex gap-1.5 shrink-0">
            {tickerFacts.map((_, i) => (
              <button
                key={i}
                onClick={() => { setTickerIndex(i); setTickerVisible(true) }}
                className={`h-2 rounded-full transition-all duration-300 ${i === tickerIndex ? 'w-4' : 'w-2'}`}
                style={{ backgroundColor: i === tickerIndex ? '#e9a825' : '#40916c' }}
                aria-label={`Fact ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Explore Sections */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f8f4e3' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title inline-block">Explore the District</h2>
            <p className="section-sub mt-3">Three ways to experience Mayiladuthurai</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {exploreCards.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group card-base flex flex-col overflow-hidden"
              >
                {/* Gradient banner */}
                <div
                  className="h-36 flex items-center justify-center text-6xl"
                  style={{ background: card.gradient }}
                >
                  {card.emoji}
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <h3 className="text-xl font-bold transition-colors" style={{ color: '#2d6a4f' }}>
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: '#374151' }}>{card.desc}</p>
                  <span className="font-semibold text-sm mt-2 group-hover:underline" style={{ color: '#40916c' }}>
                    Discover →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="py-16 px-4" style={{ backgroundColor: '#fefdf8' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title inline-block">A Glimpse of Mayiladuthurai</h2>
          <p className="mt-3 mb-8" style={{ color: '#374151' }}>From ancient gopurams to golden paddy fields</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {['🛕','🌾','🎊','🐟','🏛️','🏰'].map((emoji, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl flex items-center justify-center text-3xl hover:scale-110 transition-transform duration-200 cursor-pointer border"
                style={{ backgroundColor: '#f8f4e3', borderColor: '#b7e4c7' }}
              >
                {emoji}
              </div>
            ))}
          </div>
          <Link to="/gallery" className="inline-block mt-8 btn-primary">
            View Full Gallery →
          </Link>
        </div>
      </section>
    </main>
  )
}
