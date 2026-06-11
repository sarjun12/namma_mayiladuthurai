import { useState } from 'react'
import { galleryItems, galleryCategories } from '../data/gallery'

// Varied heights for masonry feel
const cardHeights = ['h-48', 'h-64', 'h-56', 'h-72', 'h-52', 'h-60', 'h-44', 'h-68', 'h-56', 'h-48', 'h-64', 'h-72']

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full" style={{ background: 'radial-gradient(ellipse at top left, #74c69d, transparent 55%)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <span
            className="inline-block text-sm px-4 py-1 rounded-full mb-4 border"
            style={{ backgroundColor: 'rgba(27,67,50,0.5)', color: '#d1fae5', borderColor: '#74c69d' }}
          >
            📸 Photo Gallery
          </span>
          <h1 className="page-hero-title">Moments from Mayiladuthurai</h1>
          <p className="page-hero-sub">
            Temples, fields, festivals, people — visual stories from the heart of the delta
          </p>
        </div>
      </section>

      {/* Sticky filter bar */}
      <section
        className="py-4 px-4 sticky top-16 z-30 shadow-sm border-b"
        style={{ backgroundColor: '#fefdf8', borderColor: '#b7e4c7' }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 justify-center">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              id={`gallery-filter-${cat.toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn ${activeCategory === cat ? 'filter-btn-active' : 'filter-btn-inactive'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry gallery */}
      <section className="py-12 px-4" style={{ backgroundColor: '#f8f4e3' }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-sm mb-8" style={{ color: '#374151' }}>
            <span className="font-semibold" style={{ color: '#40916c' }}>{filtered.length}</span> moments captured
          </p>

          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className={`break-inside-avoid ${cardHeights[idx % cardHeights.length]} bg-gradient-to-br ${item.gradient} rounded-2xl overflow-hidden group hover:scale-105 transition-all duration-300 cursor-pointer shadow-md hover:shadow-xl relative`}
              >
                {/* Overlay on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl" style={{ backgroundColor: '#1b4332' }} />

                {/* Content */}
                <div className="relative h-full flex flex-col items-center justify-center p-4 text-white">
                  <span className="text-5xl md:text-6xl mb-3 drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {item.emoji}
                  </span>
                  <span className="text-xs uppercase tracking-widest opacity-70">
                    {item.category}
                  </span>
                </div>

                {/* Caption reveal on hover */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(27,67,50,0.9), transparent)' }}
                >
                  <p className="text-xs font-semibold text-center" style={{ color: '#d1fae5' }}>
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20" style={{ color: '#374151' }}>
              <p className="text-5xl mb-4">📷</p>
              <p className="text-lg">No photos in this category.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
