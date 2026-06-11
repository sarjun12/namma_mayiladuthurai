const taluks = [
  { name: 'Mayiladuthurai', emoji: '🏛️' },
  { name: 'Sirkazhi', emoji: '🛕' },
  { name: 'Poompuhar', emoji: '⛵' },
  { name: 'Kuthalam', emoji: '🌾' },
  { name: 'Kollidam', emoji: '🌊' },
  { name: 'Tharangambadi', emoji: '🏰' },
]

const facts = [
  { label: 'Area', value: '1,359 sq km' },
  { label: 'Headquarters', value: 'Mayiladuthurai' },
  { label: 'Rivers', value: 'Cauvery, Kollidam, Arasalar' },
  { label: 'Railway', value: 'Major Junction — Chennai–Thanjavur line' },
  { label: 'District Formed', value: '2020 (from Nagapattinam)' },
  { label: 'Taluks', value: '6' },
  { label: 'Languages', value: 'Tamil' },
  { label: 'Famous For', value: 'Temples, Carnatic music, Samba rice' },
]

export default function About() {
  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full" style={{ background: 'radial-gradient(circle at 30% 50%, #74c69d, transparent 60%)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <span
            className="inline-block text-sm px-4 py-1 rounded-full mb-4 border backdrop-blur-sm"
            style={{ backgroundColor: 'rgba(27,67,50,0.5)', color: '#d1fae5', borderColor: '#74c69d' }}
          >
            📖 Our Story
          </span>
          <h1 className="page-hero-title font-tamil" style={{ fontFamily: 'Georgia, serif' }}>
            About Mayiladuthurai
          </h1>
          <p className="page-hero-sub">
            Ancient roots, Chola glory, and the living pulse of the Cauvery Delta
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f8f4e3' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: History */}
            <div className="flex flex-col gap-6">
              {[
                {
                  icon: '🏛️',
                  title: 'Ancient Origins',
                  body: 'Mayiladuthurai, historically known as Mayuram, is one of the most ancient towns in Tamil Nadu. The name derives from the Tamil words for peacock (mayil) — a sacred bird associated with Lord Murugan — reflecting the deeply Shaivite character of the region.',
                },
                {
                  icon: '👑',
                  title: 'Chola Dynasty Heritage',
                  body: 'The district flourished under the great Chola dynasty, whose kings built hundreds of magnificent temples across the region. The Mayuranathaswamy Temple stands as a testament to Chola architectural genius, with its towering gopuram and exquisite stone carvings dating back over a thousand years.',
                },
                {
                  icon: '🗺️',
                  title: 'A New District',
                  body: 'On November 18, 2020, Mayiladuthurai was carved out from the Nagapattinam district to become Tamil Nadu\'s 38th district. This recognition acknowledged the region\'s distinct cultural identity and the need for focused administrative attention to its unique heritage and agricultural economy.',
                },
                {
                  icon: '🎵',
                  title: 'Cultural Legacy',
                  body: 'Mayiladuthurai is synonymous with Carnatic music and Shaivite literature. The great saint-composers who shaped Tamil Shaivism walked these very streets. Sirkazhi, within the district, was the birthplace of Thirugnana Sambandar — one of the most celebrated of the 63 Nayanmars.',
                },
              ].map((item) => (
                <div key={item.title}>
                  <h2
                    className="text-2xl font-bold mb-3 flex items-center gap-2"
                    style={{ color: '#7c5c3a' }}
                  >
                    <span>{item.icon}</span> {item.title}
                  </h2>
                  <p className="leading-relaxed" style={{ color: '#374151' }}>{item.body}</p>
                </div>
              ))}
            </div>

            {/* Right: Facts card */}
            <div className="sticky top-24">
              <div
                className="rounded-2xl p-8 shadow-md border"
                style={{ backgroundColor: '#fefdf8', borderColor: '#b7e4c7' }}
              >
                <h3
                  className="text-xl font-bold mb-6 flex items-center gap-2"
                  style={{ color: '#2d6a4f' }}
                >
                  <span>📋</span> District at a Glance
                </h3>
                <ul className="flex flex-col gap-4">
                  {facts.map((fact) => (
                    <li
                      key={fact.label}
                      className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-3 last:pb-0"
                      style={{ borderBottom: '1px solid #b7e4c7' }}
                    >
                      <span
                        className="font-semibold text-sm uppercase tracking-wide"
                        style={{ color: '#40916c' }}
                      >
                        {fact.label}
                      </span>
                      <span
                        className="text-sm sm:text-right font-medium"
                        style={{ color: '#374151' }}
                      >
                        {fact.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quote */}
              <blockquote
                className="mt-6 rounded-2xl p-6 text-white"
                style={{ background: 'linear-gradient(135deg, #1b4332, #2d6a4f)' }}
              >
                <p
                  className="italic text-sm leading-relaxed mb-3"
                  style={{ color: '#d1fae5' }}
                >
                  "Where the Cauvery meets the sea, where every stone tells a thousand-year story,
                  and where the temple bells never stop — that is Mayiladuthurai."
                </p>
                <cite className="text-xs not-italic font-semibold" style={{ color: '#74c69d' }}>
                  — A Local's Tribute
                </cite>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Taluks section */}
      <section className="py-16 px-4" style={{ backgroundColor: '#fefdf8' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-title inline-block">The 6 Taluks</h2>
            <p className="section-sub mt-3">Administrative divisions of Mayiladuthurai district</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {taluks.map((taluk) => (
              <div
                key={taluk.name}
                className="rounded-xl p-5 text-center border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-default"
                style={{ backgroundColor: '#f8f4e3', borderColor: '#b7e4c7' }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#d1fae5'
                  e.currentTarget.style.borderColor = '#40916c'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#f8f4e3'
                  e.currentTarget.style.borderColor = '#b7e4c7'
                }}
              >
                <div className="text-3xl mb-2">{taluk.emoji}</div>
                <div className="font-semibold text-sm" style={{ color: '#2d6a4f' }}>{taluk.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
