// design-system.jsx — Hapax Digital visual system, single reference page.

const T = {
  // color
  ink:     'oklch(26% 0.03 220)',
  inkSoft: 'oklch(42% 0.025 220)',
  paper:   'oklch(96% 0.012 100)',
  paper2:  'oklch(92% 0.018 100)',
  paper3:  'oklch(88% 0.022 100)',
  ochre:   'oklch(72% 0.14 75)',
  ochreSoft:'oklch(82% 0.09 75)',
  muted:   'oklch(58% 0.018 220)',
  line:    'oklch(84% 0.015 220)',
  // type
  sans: '"Inter Tight", system-ui, sans-serif',
  serif:'"Source Serif 4", Georgia, serif',
};

// ——————————————————————————————————————————————————————————
// shared primitives
// ——————————————————————————————————————————————————————————
function Section({ kicker, title, children, style = {} }) {
  return (
    <section style={{ padding: '72px 64px', borderTop: `1px solid ${T.line}`, ...style }}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.8, textTransform: 'uppercase', color: T.ochre, fontWeight: 600, marginBottom: 10 }}>{kicker}</div>
          <h2 style={{ margin: 0, fontFamily: T.sans, fontSize: 28, fontWeight: 500, color: T.ink, letterSpacing: -0.8, lineHeight: 1.1 }}>{title}</h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

// ——————————————————————————————————————————————————————————
// logo marks (reused from v2)
// ——————————————————————————————————————————————————————————
function Wordmark({ size = 48, color = T.ink, accent = T.ochre }) {
  return (
    <span style={{ fontFamily: T.sans, fontSize: size, fontWeight: 500, color, letterSpacing: -size * 0.03, display: 'inline-flex', alignItems: 'center' }}>
      <span>hapax</span>
      <span style={{ color: accent, padding: '0 0.15em', fontWeight: 600, transform: 'translateY(-0.04em)', display: 'inline-block' }}>·</span>
      <span>digital</span>
    </span>
  );
}

// Primary symbol — Rarity Solid (reads at 16px).
function FxRaritySolid({ size = 64, bg = T.ink, fg = T.paper, accent = T.ochre }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} style={{ display: 'block' }}>
      <rect width="64" height="64" fill={bg} />
      <rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)" fill={fg} />
      <rect x="24" y="24" width="16" height="16" transform="rotate(45 32 32)" fill={accent} />
    </svg>
  );
}

// Long-tail bars — kept as secondary / display mark for print & large contexts.
function FxLongTail({ size = 64, bg = T.ink, fg = T.paper, accent = T.ochre, rounded = 0 }) {
  const heights = [40, 30, 22, 16, 11, 7, 4];
  const gap = 2, w = 6;
  const total = heights.length * w + (heights.length - 1) * gap;
  const x0 = (64 - total) / 2;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} style={{ display: 'block' }}>
      <rect width="64" height="64" rx={rounded} fill={bg} />
      {heights.map((h, i) => (
        <rect key={i} x={x0 + i * (w + gap)} y={48 - h} width={w} height={h}
          fill={i === heights.length - 1 ? accent : fg} opacity={i === heights.length - 1 ? 1 : 0.9} />
      ))}
    </svg>
  );
}

// Rarity diamond — secondary mark.
function FxRarity({ size = 64, bg = T.ink, fg = T.paper, accent = T.ochre }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} style={{ display: 'block' }}>
      <rect width="64" height="64" fill={bg} />
      <g transform="rotate(45 32 32)">
        <rect x="16" y="16" width="32" height="32" fill="none" stroke={fg} strokeWidth="3" />
        <rect x="26" y="26" width="12" height="12" fill={accent} />
      </g>
    </svg>
  );
}

// ——————————————————————————————————————————————————————————
// swatch
// ——————————————————————————————————————————————————————————
function Swatch({ name, token, value, textOn }) {
  return (
    <div>
      <div style={{ background: value, height: 120, display: 'flex', alignItems: 'flex-end', padding: 14, color: textOn, fontFamily: T.sans, fontSize: 12, fontWeight: 500, letterSpacing: 0.2 }}>
        {name}
      </div>
      <div style={{ padding: '12px 2px', fontFamily: T.sans, fontSize: 11, color: T.muted, lineHeight: 1.5 }}>
        <div style={{ color: T.ink, fontWeight: 600, letterSpacing: -0.1 }}>{token}</div>
        <div style={{ fontFamily: T.sans, fontSize: 10.5 }}>{value}</div>
      </div>
    </div>
  );
}

// Type-scale row
function TypeRow({ size, weight, family, tracking, label, sample = 'Hapax Digital' }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, alignItems: 'baseline', padding: '18px 0', borderBottom: `1px solid ${T.line}` }}>
      <div style={{ fontFamily: T.sans, fontSize: 10.5, color: T.muted, fontWeight: 500, letterSpacing: 0.4, lineHeight: 1.5 }}>
        <div style={{ color: T.ink, fontWeight: 600, fontSize: 12, letterSpacing: -0.2 }}>{label}</div>
        <div>{size}px · {weight}</div>
        <div>{family === 'sans' ? 'Inter Tight' : 'Source Serif 4'}</div>
      </div>
      <div style={{ fontFamily: family === 'sans' ? T.sans : T.serif, fontSize: size, fontWeight: weight,
        letterSpacing: tracking, color: T.ink, lineHeight: 1.1, fontStyle: family === 'serif' ? 'italic' : 'normal' }}>
        {sample}
      </div>
    </div>
  );
}

// ——————————————————————————————————————————————————————————
// the page
// ——————————————————————————————————————————————————————————
function App() {
  return (
    <div style={{ background: T.paper, minHeight: '100vh', color: T.ink }}>

      {/* Cover */}
      <header style={{ padding: '80px 64px 40px', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 56 }}>
          <FxRaritySolid size={44} />
          <Wordmark size={28} />
        </div>
        <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.8, textTransform: 'uppercase', color: T.ochre, fontWeight: 600, marginBottom: 18 }}>
          Design system · v1.0
        </div>
        <h1 style={{ margin: 0, fontFamily: T.sans, fontSize: 72, fontWeight: 500, letterSpacing: -2.8, lineHeight: 1, maxWidth: 900 }}>
          A system for a consultancy that reads <span style={{ fontFamily: T.serif, fontStyle: 'italic', fontWeight: 500 }}>closely.</span>
        </h1>
        <p style={{ fontFamily: T.serif, fontSize: 20, fontStyle: 'italic', color: T.inkSoft, maxWidth: 640, marginTop: 28, lineHeight: 1.5 }}>
          Cool slate ink on warm ecru paper, with a single ochre accent. Grotesk sans for structure, transitional serif in italic for voice. Marks drawn from corpus linguistics: the long tail and the rarity diamond.
        </p>
      </header>

      {/* Palette */}
      <Section kicker="01 · palette" title="Color">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, marginBottom: 32 }}>
          <Swatch name="Ink"      token="--ink"      value={T.ink}     textOn={T.paper} />
          <Swatch name="Paper"    token="--paper"    value={T.paper}   textOn={T.ink} />
          <Swatch name="Ochre"    token="--ochre"    value={T.ochre}   textOn={T.ink} />
          <Swatch name="Muted"    token="--muted"    value={T.muted}   textOn={T.paper} />
          <Swatch name="Ink / soft"  token="--ink-soft"   value={T.inkSoft}   textOn={T.paper} />
          <Swatch name="Paper / 2"   token="--paper-2"    value={T.paper2}    textOn={T.ink} />
          <Swatch name="Paper / 3"   token="--paper-3"    value={T.paper3}    textOn={T.ink} />
          <Swatch name="Line"        token="--line"       value={T.line}      textOn={T.ink} />
        </div>
        <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 16, color: T.inkSoft, lineHeight: 1.55, maxWidth: 640 }}>
          Ochre is the only chromatic color. Use it once per view — for a single token, a single accent, a single line. Never as a fill for large areas.
        </div>
      </Section>

      {/* Type */}
      <Section kicker="02 · type" title="Typography">
        <div style={{ marginBottom: 40 }}>
          <TypeRow label="Display"    size={64} weight={500} family="sans"  tracking={-2.2} sample="Thoughtful software" />
          <TypeRow label="H1"         size={44} weight={500} family="sans"  tracking={-1.4} sample="A corpus of one" />
          <TypeRow label="H2"         size={28} weight={500} family="sans"  tracking={-0.6} sample="Case studies" />
          <TypeRow label="Pull quote" size={24} weight={500} family="serif" tracking={0}    sample="said once, and only once" />
          <TypeRow label="Body"       size={17} weight={400} family="sans"  tracking={0}    sample="We build systems that researchers can trust." />
          <TypeRow label="Caption"    size={11} weight={500} family="sans"  tracking={1.6}  sample="FOOTNOTES · INDEX · COLOPHON" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: T.paper2, padding: 22 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 10 }}>Inter Tight · Grotesk</div>
            <div style={{ fontFamily: T.sans, fontSize: 36, fontWeight: 500, letterSpacing: -1.2, color: T.ink }}>AaBbCc 0123 ·&nbsp;—</div>
            <div style={{ fontFamily: T.sans, fontSize: 12, color: T.muted, marginTop: 10 }}>Structure, headlines, UI, the wordmark.</div>
          </div>
          <div style={{ background: T.paper2, padding: 22 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 10 }}>Source Serif 4 · Italic</div>
            <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 36, fontWeight: 500, color: T.ink }}>AaBbCc 0123 ·&nbsp;—</div>
            <div style={{ fontFamily: T.sans, fontSize: 12, color: T.muted, marginTop: 10 }}>Voice. Taglines, pull quotes, marginalia. Italic only.</div>
          </div>
        </div>
      </Section>

      {/* Marks */}
      <Section kicker="03 · marks" title="Wordmark & symbol">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 32 }}>
          <div style={{ background: T.paper2, padding: '40px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 180 }}>
            <Wordmark size={44} />
          </div>
          <div style={{ background: T.ink, padding: '40px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 180 }}>
            <Wordmark size={44} color={T.paper} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 32 }}>
          <div style={{ background: T.paper2, padding: 24, textAlign: 'center' }}>
            <FxRaritySolid size={80} />
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginTop: 16 }}>Symbol · primary</div>
            <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 12, color: T.inkSoft, marginTop: 4 }}>Rarity solid</div>
          </div>
          <div style={{ background: T.paper2, padding: 24, textAlign: 'center' }}>
            <FxLongTail size={80} />
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginTop: 16 }}>Symbol · display</div>
            <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 12, color: T.inkSoft, marginTop: 4 }}>The long tail</div>
          </div>
          <div style={{ background: T.paper2, padding: 24, textAlign: 'center' }}>
            <FxRaritySolid size={80} bg={T.paper} fg={T.ink} />
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginTop: 16 }}>On paper</div>
          </div>
          <div style={{ background: T.paper2, padding: 24, textAlign: 'center' }}>
            <FxLongTail size={80} bg={T.paper} fg={T.ink} />
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginTop: 16 }}>On paper</div>
          </div>
        </div>

        {/* favicon sizes */}
        <div style={{ padding: 24, background: T.paper2 }}>
          <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 16 }}>Favicon sizes</div>
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-end' }}>
            {[64, 48, 32, 24, 16].map((s) => (
              <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <FxRaritySolid size={s} />
                <div style={{ fontFamily: T.sans, fontSize: 10, color: T.muted, fontWeight: 500 }}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Motifs */}
      <Section kicker="04 · motifs" title="Signature elements">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: T.paper2, padding: '28px 24px' }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 12 }}>The mid-dot · token separator</div>
            <div style={{ fontFamily: T.sans, fontSize: 22, fontWeight: 500, color: T.ink, letterSpacing: -0.5 }}>
              thoughtful<span style={{ color: T.ochre, fontWeight: 600 }}>·</span>software
            </div>
            <p style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 14, color: T.inkSoft, marginTop: 10, lineHeight: 1.5 }}>Mid-dot at 0.15em. Ochre, weight 600. Used in the wordmark and occasionally in headers. Not decoration — a semantic join.</p>
          </div>
          <div style={{ background: T.paper2, padding: '28px 24px' }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 12 }}>Section kickers · N°</div>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.8, textTransform: 'uppercase', color: T.ochre, fontWeight: 600 }}>N° 01 · About</div>
            <div style={{ fontFamily: T.sans, fontSize: 26, fontWeight: 500, color: T.ink, letterSpacing: -0.8, marginTop: 6 }}>Every project is its own problem.</div>
          </div>
          <div style={{ background: T.paper2, padding: '28px 24px' }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 12 }}>Index leaders · dotted rule</div>
            <div style={{ display: 'flex', alignItems: 'baseline', fontFamily: T.serif, fontStyle: 'italic', fontSize: 18, color: T.ink }}>
              <span>Texts, sources, learners</span>
              <span style={{ flex: 1, margin: '0 10px', borderBottom: `1.5px dotted ${T.inkSoft}`, transform: 'translateY(-4px)' }} />
              <span style={{ fontFamily: T.sans, fontStyle: 'normal', fontWeight: 500, color: T.ochre }}>01</span>
            </div>
          </div>
          <div style={{ background: T.paper2, padding: '28px 24px' }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 14 }}>Em-rule divider</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: T.sans, fontSize: 20, fontWeight: 500, color: T.ink }}>Research</span>
              <span style={{ width: 40, height: 2, background: T.ochre }} />
              <span style={{ fontFamily: T.sans, fontSize: 20, fontWeight: 500, color: T.ink }}>Build</span>
              <span style={{ width: 40, height: 2, background: T.ochre }} />
              <span style={{ fontFamily: T.sans, fontSize: 20, fontWeight: 500, color: T.ink }}>Maintain</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Components */}
      <Section kicker="05 · components" title="Core components">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* button primary */}
          <div style={{ background: T.paper2, padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600 }}>Button · primary</div>
            <button style={{ background: T.ink, color: T.paper, border: 'none', padding: '14px 22px', fontFamily: T.sans, fontSize: 14, fontWeight: 500, letterSpacing: 0.2, cursor: 'pointer', width: 'fit-content' }}>
              Start a conversation <span style={{ color: T.ochre, marginLeft: 8 }}>→</span>
            </button>
          </div>
          <div style={{ background: T.paper2, padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600 }}>Button · ghost</div>
            <button style={{ background: 'transparent', color: T.ink, border: `1px solid ${T.ink}`, padding: '13px 21px', fontFamily: T.sans, fontSize: 14, fontWeight: 500, cursor: 'pointer', width: 'fit-content' }}>
              Read the colophon
            </button>
          </div>
          {/* tag / badge */}
          <div style={{ background: T.paper2, padding: 32 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 14 }}>Tag</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Digital humanities', 'Libraries', 'Publishing', 'Museums'].map((t) => (
                <span key={t} style={{ fontFamily: T.sans, fontSize: 11, padding: '5px 10px', border: `1px solid ${T.ink}`, color: T.ink, letterSpacing: 0.3 }}>{t}</span>
              ))}
            </div>
          </div>
          {/* case-study card */}
          <div style={{ background: T.paper2, padding: 32 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 14 }}>Case-study card</div>
            <div style={{ background: T.paper, padding: 20, borderLeft: `3px solid ${T.ochre}` }}>
              <div style={{ fontFamily: T.sans, fontSize: 10, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600 }}>N° 03 · University Library</div>
              <div style={{ fontFamily: T.sans, fontSize: 18, fontWeight: 500, color: T.ink, letterSpacing: -0.4, marginTop: 6, lineHeight: 1.3 }}>
                A search layer that treats the rare item as the point.
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Spacing */}
      <Section kicker="06 · spacing" title="Spacing & rhythm">
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.muted, marginBottom: 18, letterSpacing: 0.3 }}>
          4px base unit · scale 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20 }}>
          {[4, 8, 12, 16, 24, 32, 48, 64, 96].map((s) => (
            <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 24, height: s, background: T.ink }} />
              <div style={{ fontFamily: T.sans, fontSize: 10, color: T.muted, fontWeight: 500 }}>{s}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Voice */}
      <Section kicker="07 · voice" title="Voice & copy">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: T.paper2, padding: 24 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.ochre, fontWeight: 600, marginBottom: 10 }}>Do</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontFamily: T.serif, fontStyle: 'italic', fontSize: 16, color: T.ink, lineHeight: 1.6 }}>
              <li>Name the institution.</li>
              <li>Prefer the concrete noun over the abstract one.</li>
              <li>End with a full stop.</li>
              <li>Use italics for voice, not emphasis.</li>
            </ul>
          </div>
          <div style={{ background: T.paper2, padding: 24 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600, marginBottom: 10 }}>Don't</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontFamily: T.sans, fontSize: 15, color: T.inkSoft, lineHeight: 1.55 }}>
              <li>Say "AI-powered", "cutting-edge", "next-generation".</li>
              <li>Promise 10× anything.</li>
              <li>Use exclamation points.</li>
              <li>Decorate with icons. Let the type speak.</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Colophon */}
      <footer style={{ padding: '56px 64px 72px', borderTop: `1px solid ${T.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <FxRaritySolid size={32} />
          <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 15, color: T.inkSoft, marginTop: 14, maxWidth: 440, lineHeight: 1.5 }}>
            Set in Inter Tight &amp; Source Serif 4. Colors defined in OKLCH. Built for the humanities.
          </div>
        </div>
        <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: T.muted, fontWeight: 600 }}>
          Colophon · v1.0 · April 2026
        </div>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
