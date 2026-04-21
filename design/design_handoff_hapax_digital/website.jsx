// website.jsx — Hapax Digital sample homepage
// Applies the design system. Single-column, editorial.

const T = {
  ink:     'oklch(26% 0.03 220)',
  inkSoft: 'oklch(42% 0.025 220)',
  paper:   'oklch(96% 0.012 100)',
  paper2:  'oklch(92% 0.018 100)',
  paper3:  'oklch(88% 0.022 100)',
  ochre:   'oklch(72% 0.14 75)',
  muted:   'oklch(58% 0.018 220)',
  line:    'oklch(84% 0.015 220)',
  sans: '"Inter Tight", system-ui, sans-serif',
  serif:'"Source Serif 4", Georgia, serif',
};

function Wordmark({ size = 22, color = T.ink, accent = T.ochre }) {
  return (
    <span style={{ fontFamily: T.sans, fontSize: size, fontWeight: 500, color, letterSpacing: -size * 0.03, display: 'inline-flex', alignItems: 'center' }}>
      <span>hapax</span>
      <span style={{ color: accent, padding: '0 0.15em', fontWeight: 600, transform: 'translateY(-0.04em)', display: 'inline-block' }}>·</span>
      <span>digital</span>
    </span>
  );
}

// Primary favicon mark — Rarity Solid, reads cleanly at 16px.
function FxRaritySolid({ size = 36, bg = T.ink, fg = T.paper, accent = T.ochre }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} style={{ display: 'block' }}>
      <rect width="64" height="64" fill={bg} />
      <rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)" fill={fg} />
      <rect x="24" y="24" width="16" height="16" transform="rotate(45 32 32)" fill={accent} />
    </svg>
  );
}

// Hero splash — the Corpus Column (zipfian long tail), scaled up.
function CorpusColumn({ height = 260, accentIdx = 20, bars = null }) {
  const heights = bars || [92, 80, 68, 58, 50, 44, 38, 33, 28, 24, 21, 18, 15, 13, 11, 9, 7.5, 6, 5, 4, 3, 2.3, 1.8, 1.3, 1];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height, width: 'fit-content' }}>
      {heights.map((h, i) => (
        <span key={i} style={{
          width: 7, height: `${h}%`,
          background: i === accentIdx ? T.ochre : T.ink,
          opacity: i === accentIdx ? 1 : 0.88,
        }} />
      ))}
    </div>
  );
}

// A placeholder stripe — monospace label explains what goes here
function ImagePlaceholder({ height = 320, label = 'product shot', tone = 'paper2' }) {
  const bg = tone === 'paper2' ? T.paper2 : T.paper3;
  return (
    <div style={{
      height, width: '100%', background: `repeating-linear-gradient(135deg, ${bg}, ${bg} 10px, ${T.paper} 10px, ${T.paper} 11px)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 11, letterSpacing: 1.6,
      textTransform: 'uppercase', color: T.muted,
    }}>
      [ {label} ]
    </div>
  );
}

// ────────────────── Nav ──────────────────
function Nav() {
  return (
    <nav style={{
      padding: '20px 56px', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', borderBottom: `1px solid ${T.line}`, position: 'sticky', top: 0, background: T.paper, zIndex: 10,
    }}>
      <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
        <FxRaritySolid size={28} />
        <Wordmark size={20} />
      </a>
      <div style={{ display: 'flex', gap: 32 }}>
        {['Work', 'About', 'Writing', 'Contact'].map((item, i) => (
          <a key={item} href="#" style={{
            fontFamily: T.sans, fontSize: 14, color: T.ink, textDecoration: 'none', fontWeight: 500,
            position: 'relative', paddingBottom: 2,
          }}>
            {item}
            {i === 0 && <span style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: 1.5, background: T.ochre }} />}
          </a>
        ))}
      </div>
    </nav>
  );
}

// ────────────────── Hero ──────────────────
function Hero() {
  return (
    <section style={{ padding: '72px 56px 88px', position: 'relative' }}>
      <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.8, textTransform: 'uppercase', color: T.ochre, fontWeight: 600, marginBottom: 28 }}>
        N° 01 · A consultancy for texts, sources &amp; learners
      </div>

      {/* Headline + splash in a 2-col grid — no overlap. */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 260px', gap: 64, alignItems: 'end' }}>
        <h1 style={{
          margin: 0, fontFamily: T.sans, fontSize: 76, fontWeight: 500, letterSpacing: -2.8, lineHeight: 1.0, color: T.ink,
        }}>
          Thoughtful software<br />
          for the humanities <span style={{ fontFamily: T.serif, fontStyle: 'italic', fontWeight: 500 }}>and</span> education.
        </h1>

        {/* splash column: corpus column + caption, tied together */}
        <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14 }}>
          <CorpusColumn height={220} accentIdx={20} />
          <figcaption style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 13, color: T.muted, textAlign: 'right', maxWidth: 220, lineHeight: 1.5 }}>
            A corpus frequency curve. The last bars — <span style={{ color: T.ochre, fontStyle: 'normal', fontWeight: 600 }}>the hapax</span> — are the point.
          </figcaption>
        </figure>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 560px) minmax(0, 1fr)', gap: 56, marginTop: 48, alignItems: 'start' }}>
        <p style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 22, lineHeight: 1.5, color: T.inkSoft, margin: 0 }}>
          We build AI tools and custom software for universities, libraries, museums, publishers, and educational organizations that care about texts, sources, and learners.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', paddingTop: 6 }}>
          <button style={{ background: T.ink, color: T.paper, border: 'none', padding: '16px 24px', fontFamily: T.sans, fontSize: 14, fontWeight: 500, letterSpacing: 0.2, cursor: 'pointer' }}>
            Start a conversation <span style={{ color: T.ochre, marginLeft: 8 }}>→</span>
          </button>
          <button style={{ background: 'transparent', color: T.ink, border: 'none', padding: '8px 0', fontFamily: T.sans, fontSize: 14, fontWeight: 500, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 4, textDecorationColor: T.ochre }}>
            Read recent writing →
          </button>
        </div>
      </div>
    </section>
  );
}

// ────────────────── About ──────────────────
function About() {
  return (
    <section style={{ padding: '88px 56px', background: T.paper2, borderTop: `1px solid ${T.line}`, borderBottom: `1px solid ${T.line}` }}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.8, textTransform: 'uppercase', color: T.ochre, fontWeight: 600, marginBottom: 10 }}>N° 02 · About</div>
          <h2 style={{ margin: 0, fontFamily: T.sans, fontSize: 28, fontWeight: 500, color: T.ink, letterSpacing: -0.8, lineHeight: 1.1 }}>A hapax legomenon</h2>
          <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 15, color: T.muted, marginTop: 10, lineHeight: 1.5 }}>
            said once, and only once.
          </div>
        </div>
        <div style={{ maxWidth: 720 }}>
          <p style={{ fontFamily: T.sans, fontSize: 20, lineHeight: 1.55, color: T.ink, margin: 0, fontWeight: 400 }}>
            In textual scholarship, a hapax legomenon is a word that appears only once in a corpus — the kind of detail that rewards close reading and careful tools. We take the name seriously. Every project is treated as its own problem, shaped by the sources, the users, and the institution behind it.
          </p>
          <p style={{ fontFamily: T.sans, fontSize: 17, lineHeight: 1.6, color: T.inkSoft, marginTop: 28 }}>
            We come from backgrounds in academic technology, digital libraries, and modern software engineering. We build systems that researchers and educators can actually use, maintain, and trust — with clear code, honest estimates, and a bias toward durable over novel.
          </p>
        </div>
      </div>
    </section>
  );
}

// ────────────────── Work / case studies ──────────────────
function Work() {
  const items = [
    { no: '01', client: 'University Press',     title: 'A search layer that treats the rare item as the point.', tags: ['AI', 'Search', 'Archive'] },
    { no: '02', client: 'Regional Library',     title: 'Finding aids, built to last two decades.',               tags: ['Custom software', 'Libraries'] },
    { no: '03', client: 'Teaching Museum',      title: 'Reading a Gothic hand, at undergraduate scale.',          tags: ['DH', 'Transcription'] },
    { no: '04', client: 'Independent Publisher', title: 'Copy-editing tools that respect the editor.',            tags: ['AI', 'Publishing'] },
  ];
  return (
    <section style={{ padding: '88px 56px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 48, alignItems: 'start', marginBottom: 40 }}>
        <div>
          <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.8, textTransform: 'uppercase', color: T.ochre, fontWeight: 600, marginBottom: 10 }}>N° 03 · Selected work</div>
          <h2 style={{ margin: 0, fontFamily: T.sans, fontSize: 28, fontWeight: 500, color: T.ink, letterSpacing: -0.8, lineHeight: 1.1 }}>What we've built recently</h2>
        </div>
        <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 17, color: T.inkSoft, lineHeight: 1.55, maxWidth: 520, paddingTop: 4 }}>
          A partial list. Ask for case notes and references by institution.
        </div>
      </div>
      <div>
        {items.map((it, i) => (
          <a key={it.no} href="#" style={{
            display: 'grid', gridTemplateColumns: '60px 220px 1fr auto', gap: 32, alignItems: 'center',
            padding: '24px 0', borderTop: `1px solid ${T.line}`, textDecoration: 'none', color: 'inherit',
            transition: 'background 120ms',
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = T.paper2}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, color: T.ochre, fontWeight: 600 }}>N° {it.no}</div>
            <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 16, color: T.muted }}>{it.client}</div>
            <div style={{ fontFamily: T.sans, fontSize: 22, fontWeight: 500, color: T.ink, letterSpacing: -0.5, lineHeight: 1.25 }}>{it.title}</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {it.tags.map((t) => (
                <span key={t} style={{ fontFamily: T.sans, fontSize: 10.5, padding: '4px 8px', border: `1px solid ${T.ink}`, color: T.ink, letterSpacing: 0.3 }}>{t}</span>
              ))}
              <span style={{ color: T.ink, fontFamily: T.sans, fontSize: 18, marginLeft: 10 }}>→</span>
            </div>
          </a>
        ))}
        <div style={{ borderTop: `1px solid ${T.line}` }} />
      </div>
    </section>
  );
}

// ────────────────── Principles ──────────────────
function Principles() {
  const items = [
    { kicker: '— i.',   title: 'Durable over novel',  body: 'We pick tools your staff will still know in ten years. No framework tourism.' },
    { kicker: '— ii.',  title: 'Honest estimates',    body: 'We scope what we can see and name what we cannot. No asterisks on the invoice.' },
    { kicker: '— iii.', title: 'Read before writing', body: 'Every engagement opens with close reading: the corpus, the users, the mandate.' },
    { kicker: '— iv.',  title: 'Clear code',           body: 'We leave a codebase your next developer can inherit without resentment.' },
  ];
  return (
    <section style={{ padding: '88px 56px', background: T.ink, color: T.paper }}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.8, textTransform: 'uppercase', color: T.ochre, fontWeight: 600, marginBottom: 10 }}>N° 04 · How we work</div>
          <h2 style={{ margin: 0, fontFamily: T.sans, fontSize: 28, fontWeight: 500, color: T.paper, letterSpacing: -0.8, lineHeight: 1.1 }}>Four principles</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px 40px' }}>
          {items.map((p) => (
            <div key={p.title}>
              <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 15, color: T.ochre, marginBottom: 10 }}>{p.kicker}</div>
              <h3 style={{ margin: 0, fontFamily: T.sans, fontSize: 24, fontWeight: 500, letterSpacing: -0.6, lineHeight: 1.2 }}>{p.title}</h3>
              <p style={{ fontFamily: T.sans, fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', marginTop: 10, maxWidth: 360 }}>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ────────────────── Contact ──────────────────
function Contact() {
  return (
    <section style={{ padding: '112px 56px 88px', textAlign: 'left' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.8, textTransform: 'uppercase', color: T.ochre, fontWeight: 600, marginBottom: 10 }}>N° 05 · Start</div>
          <h2 style={{ margin: 0, fontFamily: T.sans, fontSize: 28, fontWeight: 500, color: T.ink, letterSpacing: -0.8, lineHeight: 1.1 }}>Get in touch</h2>
        </div>
        <div style={{ maxWidth: 720 }}>
          <div style={{ fontFamily: T.sans, fontSize: 56, fontWeight: 500, letterSpacing: -2, lineHeight: 1.05, color: T.ink }}>
            Tell us about the <span style={{ fontFamily: T.serif, fontStyle: 'italic' }}>texts</span>, the <span style={{ fontFamily: T.serif, fontStyle: 'italic' }}>users</span>, and the <span style={{ fontFamily: T.serif, fontStyle: 'italic' }}>institution</span>.
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 36 }}>
            <a href="mailto:hello@hapaxdigital.com" style={{
              fontFamily: T.sans, fontSize: 20, fontWeight: 500, color: T.ink, textDecoration: 'underline',
              textUnderlineOffset: 6, textDecorationColor: T.ochre, textDecorationThickness: '2px',
            }}>
              hello@hapaxdigital.com
            </a>
            <span style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 16, color: T.muted }}>— we reply within two working days.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ────────────────── Footer ──────────────────
function Footer() {
  return (
    <footer style={{ padding: '40px 56px 48px', borderTop: `1px solid ${T.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <FxRaritySolid size={24} />
        <Wordmark size={15} />
        <span style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 13, color: T.muted, marginLeft: 8 }}>© 2026</span>
      </div>
      <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, display: 'flex', gap: 20 }}>
        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Colophon</a>
        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>RSS</a>
        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>GitHub</a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div style={{ background: T.paper, color: T.ink, minHeight: '100vh' }}>
      <Nav />
      <Hero />
      <About />
      <Work />
      <Principles />
      <Contact />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
