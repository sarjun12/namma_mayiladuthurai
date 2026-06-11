import { useState } from 'react'
import { places, placeTypes, typeBadgeColors } from '../data/places'

// Delta Green badge colors override
const deltaTypeBadgeColors = {
  Temple:      { bg: '#d1fae5', color: '#1b4332' },
  Heritage:    { bg: '#dbeafe', color: '#1e3a5f' },
  Nature:      { bg: '#dcfce7', color: '#14532d' },
  Pilgrimage:  { bg: '#e0f2fe', color: '#0c4a6e' },
}

export default function Places() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered =
    activeFilter === 'All' ? places : places.filter((p) => p.type === activeFilter)

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full" style={{ background: 'radial-gradient(ellipse at top, #74c69d, transparent 60%)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <span
            className="inline-block text-sm px-4 py-1 rounded-full mb-4 border"
            style={{ backgroundColor: 'rgba(27,67,50,0.5)', color: '#d1fae5', borderColor: '#74c69d' }}
          >
            🗺️ Tourism
          </span>
          <h1 className="page-hero-title">Places to Visit</h1>
          <p className="page-hero-sub">
            Temples, heritage towns, natural wonders, and pilgrim shores — explore the best of Mayiladuthurai
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 px-4" style={{ backgroundColor: '#f8f4e3' }}>
        <div className="max-w-6xl mx-auto">
          {/* Filter buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {placeTypes.map((type) => (
              <button
                key={type}
                id={`filter-${type.toLowerCase()}`}
                onClick={() => setActiveFilter(type)}
                className={`filter-btn ${activeFilter === type ? 'filter-btn-active' : 'filter-btn-inactive'}`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Count badge */}
          <p className="text-center text-sm mb-8" style={{ color: '#374151' }}>
            Showing{' '}
            <span className="font-semibold" style={{ color: '#40916c' }}>{filtered.length}</span>{' '}
            place{filtered.length !== 1 ? 's' : ''}
            {activeFilter !== 'All' && ` in ${activeFilter}`}
          </p>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((place) => (
              <article key={place.id} className="card-base group flex flex-col">
                {/* Emoji banner */}
                <div
                  className="h-32 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300"
                  style={{ background: 'linear-gradient(135deg, #d1fae5, #b7e4c7)' }}
                >
                  {place.emoji}
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-lg font-bold leading-snug" style={{ color: '#1b4332' }}>
                      {place.name}
                    </h2>
                    <span
                      className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={
                        deltaTypeBadgeColors[place.type]
                          ? { backgroundColor: deltaTypeBadgeColors[place.type].bg, color: deltaTypeBadgeColors[place.type].color }
                          : { backgroundColor: '#d1fae5', color: '#1b4332' }
                      }
                    >
                      {place.type}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: '#374151' }}>
                    {place.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20" style={{ color: '#374151' }}>
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-lg">No places found for this filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="py-12 px-4 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #1b4332, #2d6a4f)' }}
      >
        <h2 className="text-2xl font-bold mb-3">Planning a Visit?</h2>
        <p className="mb-6 max-w-md mx-auto text-sm" style={{ color: '#d1fae5' }}>
          Find hotels, restaurants, and local services in our complete directory.
        </p>
        <a href="/directory" className="btn-secondary inline-block">
          📖 View Local Directory
        </a>
      </section>
    </main>
  )
}
