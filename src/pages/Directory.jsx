import { useState } from 'react'
import { restaurants, hotels, shops, tagColors } from '../data/directory'

const tabs = [
  { key: 'restaurants', label: 'Restaurants', emoji: '🍛' },
  { key: 'hotels', label: 'Hotels', emoji: '🏨' },
  { key: 'shops', label: 'Shops', emoji: '🛍️' },
]

// Delta Green tag colors
const deltaTagColors = {
  Veg:         { bg: '#dcfce7', color: '#14532d' },
  'Non-Veg':   { bg: '#fee2e2', color: '#7f1d1d' },
  Seafood:     { bg: '#dbeafe', color: '#1e3a5f' },
  Cafe:        { bg: '#d1fae5', color: '#1b4332' },
  Sweets:      { bg: '#fce7f3', color: '#831843' },
  '3 Star':    { bg: '#fef9c3', color: '#713f12' },
  Budget:      { bg: '#f3f4f6', color: '#374151' },
  Resort:      { bg: '#ccfbf1', color: '#134e4a' },
  Fashion:     { bg: '#ede9fe', color: '#4c1d95' },
  Religious:   { bg: '#ffedd5', color: '#7c2d12' },
  Daily:       { bg: '#d1fae5', color: '#14532d' },
  Pharmacy:    { bg: '#e0f2fe', color: '#0c4a6e' },
  Electronics: { bg: '#e0e7ff', color: '#312e81' },
}

function DirectoryCard({ item }) {
  return (
    <article className="card-base p-5 flex gap-4 items-start group">
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shrink-0 group-hover:scale-110 transition-all duration-300"
        style={{ backgroundColor: '#d1fae5' }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#b7e4c7')}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#d1fae5')}
      >
        {item.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="font-bold text-base" style={{ color: '#1b4332' }}>{item.name}</h3>
          <span
            className="text-xs font-semibold px-2.5 py-0.5 rounded-full shrink-0"
            style={
              deltaTagColors[item.tag]
                ? { backgroundColor: deltaTagColors[item.tag].bg, color: deltaTagColors[item.tag].color }
                : { backgroundColor: '#d1fae5', color: '#1b4332' }
            }
          >
            {item.tag}
          </span>
        </div>
        <p className="text-sm leading-relaxed mb-2" style={{ color: '#374151' }}>{item.desc}</p>
        <div className="flex items-center gap-1">
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{ backgroundColor: '#d1fae5', color: '#1b4332' }}
          >
            💰 {item.price}
          </span>
        </div>
      </div>
    </article>
  )
}

const dataMap = { restaurants, hotels, shops }

export default function Directory() {
  const [activeTab, setActiveTab] = useState('restaurants')
  const currentData = dataMap[activeTab]

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full" style={{ background: 'radial-gradient(ellipse at top right, #74c69d, transparent 55%)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <span
            className="inline-block text-sm px-4 py-1 rounded-full mb-4 border"
            style={{ backgroundColor: 'rgba(27,67,50,0.5)', color: '#d1fae5', borderColor: '#74c69d' }}
          >
            📖 Local Guide
          </span>
          <h1 className="page-hero-title">Shops, Restaurants & Hotels</h1>
          <p className="page-hero-sub">
            Your complete local directory — eat, stay, and shop in Mayiladuthurai
          </p>
        </div>
      </section>

      {/* Sticky Tabs */}
      <section
        className="py-4 px-4 sticky top-16 z-30 shadow-sm border-b"
        style={{ backgroundColor: '#fefdf8', borderColor: '#b7e4c7' }}
      >
        <div className="max-w-4xl mx-auto flex flex-wrap gap-3 justify-center">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              id={`tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200"
              style={
                activeTab === tab.key
                  ? { backgroundColor: '#40916c', color: '#fefdf8' }
                  : { backgroundColor: '#fefdf8', border: '1px solid #40916c', color: '#40916c' }
              }
              onMouseEnter={e => {
                if (activeTab !== tab.key) e.currentTarget.style.backgroundColor = '#d1fae5'
              }}
              onMouseLeave={e => {
                if (activeTab !== tab.key) e.currentTarget.style.backgroundColor = '#fefdf8'
              }}
            >
              <span>{tab.emoji}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4" style={{ backgroundColor: '#f8f4e3' }}>
        <div className="max-w-5xl mx-auto">
          {/* Tab heading */}
          <div className="mb-8 flex items-center gap-3">
            <span className="text-3xl">{tabs.find((t) => t.key === activeTab)?.emoji}</span>
            <div>
              <h2 className="text-2xl font-bold" style={{ color: '#7c5c3a' }}>
                {tabs.find((t) => t.key === activeTab)?.label}
              </h2>
              <p className="text-sm" style={{ color: '#374151' }}>
                {currentData.length} listings in Mayiladuthurai
              </p>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {currentData.map((item) => (
              <DirectoryCard key={item.name} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Emergency strip */}
      <section
        className="py-8 px-4 text-white text-center"
        style={{ backgroundColor: '#7a1a0a' }}
      >
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <span className="text-3xl">🚨</span>
          <div className="text-left">
            <p className="font-bold text-lg" style={{ color: '#fefdf8' }}>Emergency?</p>
            <p className="text-sm" style={{ color: '#fca5a5' }}>Dial the national emergency helpline immediately</p>
          </div>
          <span
            className="text-4xl font-black rounded-xl px-6 py-2 shadow-lg border-2"
            style={{ backgroundColor: '#b5361a', borderColor: '#fca5a5', color: '#fefdf8' }}
          >
            112
          </span>
        </div>
      </section>
    </main>
  )
}
