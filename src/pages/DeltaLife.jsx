const sections = [
  {
    emoji: '🌾',
    title: 'Farming Life',
    subtitle: 'The Rhythm of the Paddy Fields',
    paragraphs: [
      'Mayiladuthurai lives and breathes paddy agriculture. Two major cultivation seasons define the agricultural calendar: Kuruvai (June–September) and Samba (October–February). These ancient rhythms have remained unchanged for centuries.',
      'Cauvery water flows through intricate canal networks originally engineered by Chola kings over a thousand years ago. These canals still bring life to the fields, making this one of the most fertile deltas in all of India.',
      'Beyond paddy, the fields yield coconut, banana, and betel leaf. Farmers rise before 4am, tend the fields by bullock or tractor through the cool morning air, and return home for a heavy rice meal — the same cycle their forebears followed for generations.',
    ],
    gradient: 'linear-gradient(135deg, #2d6a4f, #40916c)',
    reverse: false,
  },
  {
    emoji: '🐟',
    title: 'Fishing Life',
    subtitle: 'Nets, Tides, and the Bay of Bengal',
    paragraphs: [
      "Along the coastline, vibrant fishing communities have sustained their way of life for millennia. Traditional kattumarams — ingeniously crafted log rafts — still dot the shores alongside modern fiberglass boats, a living testament to the community's adaptability.",
      'Major fishing villages at Tharangambadi and Poompuhar coast form the backbone of the coastal economy. The fishing season peaks from October to March, when the Bay of Bengal yields its richest bounty of fish, prawns, and crabs.',
      'Women play a central role in the fishing economy — expertly drying, salting, and selling fish at local markets in the early hours, turning the coastal air fragrant and salty with the smell of the sea.',
    ],
    gradient: 'linear-gradient(135deg, #1a6b8a, #1e40af)',
    reverse: true,
  },
  {
    emoji: '🏘️',
    title: 'Village Life',
    subtitle: 'Community, Tradition, and Temple Bells',
    paragraphs: [
      'Life in a Mayiladuthurai village revolves around the temple. Festival calendars anchor the community — from grand Brahmotsavams to intimate family pujas, the sacred and the everyday are inseparable.',
      'Every morning begins with a kolam — intricate rice flour designs drawn at doorsteps by the women of the household. This daily ritual of beauty and auspiciousness greets the sunrise and sets the tone for the day ahead.',
      'Village fairs bring bullock cart races and kabaddi tournaments that draw crowds from surrounding areas. Joint families share spacious courtyard homes, and the evening gathering at the temple tank is a daily social ritual passed down through centuries.',
    ],
    gradient: 'linear-gradient(135deg, #7c5c3a, #e9a825)',
    reverse: false,
  },
]

export default function DeltaLife() {
  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full" style={{ background: 'radial-gradient(ellipse at bottom, #74c69d, transparent 60%)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <span
            className="inline-block text-sm px-4 py-1 rounded-full mb-4 border"
            style={{ backgroundColor: 'rgba(27,67,50,0.5)', color: '#d1fae5', borderColor: '#74c69d' }}
          >
            🌾 Rural Heartland
          </span>
          <h1 className="page-hero-title">Life on the Cauvery Delta</h1>
          <p className="page-hero-sub">
            Farming, fishing, and the timeless rhythms of village existence in Tamil Nadu's rice bowl
          </p>
        </div>
      </section>

      {/* Alternating sections */}
      {sections.map((section, idx) => (
        <section
          key={section.title}
          className="py-20 px-4"
          style={{ backgroundColor: idx % 2 === 0 ? '#f8f4e3' : '#fefdf8' }}
        >
          <div className="max-w-6xl mx-auto">
            <div className={`flex flex-col ${section.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              {/* Text */}
              <div className="flex-1 flex flex-col gap-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-5xl">{section.emoji}</span>
                  <div>
                    <h2 className="text-3xl font-bold" style={{ color: '#7c5c3a' }}>{section.title}</h2>
                    <p className="font-medium text-sm" style={{ color: '#40916c' }}>{section.subtitle}</p>
                  </div>
                </div>
                {section.paragraphs.map((para, i) => (
                  <p key={i} className="leading-relaxed text-base" style={{ color: '#374151' }}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Visual gradient placeholder */}
              <div className="flex-1 w-full max-w-md">
                <div
                  className="rounded-3xl h-72 lg:h-80 flex flex-col items-center justify-center gap-4 shadow-2xl relative overflow-hidden text-white"
                  style={{ background: section.gradient }}
                >
                  <div
                    className="absolute inset-0 opacity-20 rounded-3xl"
                    style={{ background: 'radial-gradient(circle at 30% 30%, white, transparent 50%)' }}
                  />
                  <span className="text-8xl drop-shadow-lg relative z-10">{section.emoji}</span>
                  <p className="font-semibold text-lg relative z-10 text-center px-4">{section.title}</p>
                  <p className="text-sm opacity-80 relative z-10">Mayiladuthurai District</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Summary banner */}
      <section
        className="py-16 px-4 text-white"
        style={{ background: 'linear-gradient(135deg, #1b4332, #2d6a4f)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: '#fefdf8' }}>
            The Delta: Where Life Flows Like the Cauvery
          </h2>
          <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: '#d1fae5' }}>
            In Mayiladuthurai, tradition is not a museum exhibit — it is the living, breathing pulse
            of daily life. Every sunrise over the paddy fields, every net cast into the sea, and
            every kolam drawn at dawn is an act of cultural continuity spanning millennia.
          </p>
        </div>
      </section>
    </main>
  )
}
