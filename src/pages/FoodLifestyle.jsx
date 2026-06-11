import { foods, lifestyleTiles } from '../data/food'

export default function FoodLifestyle() {
  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full" style={{ background: 'radial-gradient(ellipse at center, #74c69d, transparent 55%)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <span
            className="inline-block text-sm px-4 py-1 rounded-full mb-4 border"
            style={{ backgroundColor: 'rgba(27,67,50,0.5)', color: '#d1fae5', borderColor: '#74c69d' }}
          >
            🍛 Culinary Heritage
          </span>
          <h1 className="page-hero-title">Taste of the Delta</h1>
          <p className="page-hero-sub">
            From steaming samba rice to coastal prawn masala — the flavours that define Mayiladuthurai
          </p>
        </div>
      </section>

      {/* Food Cards */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f8f4e3' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title inline-block">Signature Dishes</h2>
            <p className="section-sub mt-3">Six iconic foods of the Cauvery delta kitchen</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {foods.map((food) => (
              <article key={food.name} className="card-base group p-6 flex flex-col gap-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-all duration-300"
                  style={{ backgroundColor: '#d1fae5' }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#b7e4c7')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#d1fae5')}
                >
                  {food.emoji}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#2d6a4f' }}>{food.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#374151' }}>{food.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg, #b7e4c7, #40916c, #b7e4c7)' }} />

      {/* Lifestyle section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#fefdf8' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title inline-block">Culture & Lifestyle</h2>
            <p className="section-sub mt-3">The traditions that make Mayiladuthurai unique</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {lifestyleTiles.map((tile) => (
              <div
                key={tile.heading}
                className="rounded-2xl p-6 text-center border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group cursor-default"
                style={{ backgroundColor: '#f8f4e3', borderColor: '#b7e4c7' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#d1fae5'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#f8f4e3'}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {tile.icon}
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: '#2d6a4f' }}>{tile.heading}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#374151' }}>{tile.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Food culture quote */}
      <section
        className="py-16 px-4 text-white"
        style={{ background: 'linear-gradient(135deg, #1b4332, #2d6a4f)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-5xl block mb-6">🍚</span>
          <blockquote
            className="text-xl md:text-2xl italic leading-relaxed mb-6 max-w-2xl mx-auto"
            style={{ color: '#d1fae5' }}
          >
            "In Mayiladuthurai, every meal is a prayer, every festival is a feast, and the Cauvery
            waters run through every grain of samba rice."
          </blockquote>
          <div className="flex flex-wrap justify-center gap-3">
            {['Samba Rice 🌾', 'Kari Dosai 🍛', 'Pongal 🎊', 'Prawn Masala 🦐', 'Filter Coffee ☕'].map((tag) => (
              <span
                key={tag}
                className="text-sm px-4 py-1.5 rounded-full border"
                style={{ backgroundColor: 'rgba(64,145,108,0.4)', color: '#d1fae5', borderColor: '#74c69d' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
