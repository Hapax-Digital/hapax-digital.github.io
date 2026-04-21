// favicons.jsx — Favicon explorations on long-tail + rarity-diamond motifs
// Shown at real sizes (16/24/32/48/64/96) so you can judge legibility.

const INK = 'oklch(26% 0.03 220)';
const INK_SOFT = 'oklch(42% 0.025 220)';
const PAPER = 'oklch(96% 0.012 100)';
const PAPER_2 = 'oklch(92% 0.018 100)';
const OCHRE = 'oklch(72% 0.14 75)';
const MUTED = 'oklch(58% 0.018 220)';

const sans = '"Inter Tight", system-ui, sans-serif';
const serif = '"Source Serif 4", Georgia, serif';

const SIZES = [64, 48, 32, 24, 16];

// -------------------------------------------------------------------
// Favicon building blocks — every variant is an SVG sized to a
// viewBox of 64 and scaled to each real pixel size.
// -------------------------------------------------------------------

// 01 — Long tail bars. 7 bars stepping down in height; final one in ochre.
function FxLongTail({ bg = INK, fg = PAPER, accent = OCHRE, rounded = false }) {
  const heights = [40, 30, 22, 16, 11, 7, 4];
  const gap = 2;
  const w = 6;
  const total = heights.length * w + (heights.length - 1) * gap;
  const x0 = (64 - total) / 2;
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      {rounded && <rect width="64" height="64" rx="12" fill={bg} />}
      {!rounded && <rect width="64" height="64" fill={bg} />}
      {heights.map((h, i) => (
        <rect key={i} x={x0 + i * (w + gap)} y={48 - h} width={w}
          height={h} fill={i === heights.length - 1 ? accent : fg} opacity={i === heights.length - 1 ? 1 : 0.9} />
      ))}
    </svg>
  );
}

// 02 — Long tail, thin bars (rendering-robust at 16px).
function FxLongTailThin({ bg = INK, fg = PAPER, accent = OCHRE }) {
  const heights = [38, 28, 20, 14, 9, 5];
  const gap = 3;
  const w = 4;
  const total = heights.length * w + (heights.length - 1) * gap;
  const x0 = (64 - total) / 2;
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={bg} />
      {heights.map((h, i) => (
        <rect key={i} x={x0 + i * (w + gap)} y={49 - h} width={w}
          height={h} fill={i === heights.length - 1 ? accent : fg} />
      ))}
    </svg>
  );
}

// 03 — Long tail with "1" overlay — hybrid mark.
function FxLongTailOne({ bg = PAPER, fg = INK, accent = OCHRE }) {
  const heights = [36, 26, 19, 13, 8];
  const gap = 3;
  const w = 5;
  const total = heights.length * w + (heights.length - 1) * gap;
  const x0 = 9;
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={bg} />
      {heights.map((h, i) => (
        <rect key={i} x={x0 + i * (w + gap)} y={48 - h} width={w} height={h} fill={fg} opacity={0.8} />
      ))}
      <circle cx={x0 + (heights.length) * (w + gap) + 4} cy="44" r="2.4" fill={accent} />
    </svg>
  );
}

// 04 — Rarity diamond — outlined with inner solid.
function FxRarity({ bg = INK, fg = PAPER, accent = OCHRE, strokeW = 3 }) {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={bg} />
      <g transform="rotate(45 32 32)">
        <rect x="16" y="16" width="32" height="32" fill="none" stroke={fg} strokeWidth={strokeW} />
        <rect x="26" y="26" width="12" height="12" fill={accent} />
      </g>
    </svg>
  );
}

// 05 — Rarity diamond on paper (for light UI contexts).
function FxRarityPaper() {
  return <FxRarity bg={PAPER} fg={INK} accent={OCHRE} strokeW={3} />;
}

// 06 — Rarity diamond, solid (better at 16px).
function FxRaritySolid({ bg = INK, fg = PAPER, accent = OCHRE }) {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={bg} />
      <rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)" fill={fg} />
      <rect x="24" y="24" width="16" height="16" transform="rotate(45 32 32)" fill={accent} />
    </svg>
  );
}

// 07 — Tiny diamond on tall bar — hybrid: long tail + rarity marker as a flag.
function FxFlaggedTail({ bg = PAPER, fg = INK, accent = OCHRE }) {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={bg} />
      <rect x="30" y="14" width="4" height="34" fill={fg} />
      <rect x="22" y="14" width="14" height="14" transform="rotate(45 29 21)" fill={accent} />
    </svg>
  );
}

// 08 — Diamond made of bars — frequency ranks arranged as a diamond silhouette.
function FxDiamondBars({ bg = INK, fg = PAPER, accent = OCHRE }) {
  // heights mirror around center; creates a diamond-ish profile
  const heights = [10, 22, 34, 46, 34, 22, 10];
  const gap = 2;
  const w = 5;
  const total = heights.length * w + (heights.length - 1) * gap;
  const x0 = (64 - total) / 2;
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={bg} />
      {heights.map((h, i) => (
        <rect key={i} x={x0 + i * (w + gap)} y={(64 - h) / 2} width={w} height={h}
          fill={i === 3 ? accent : fg} opacity={i === 3 ? 1 : 0.8} />
      ))}
    </svg>
  );
}

// 09 — Rarity diamond reversed — paper diamond on slate, ochre stroke.
function FxRarityAccent() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={INK} />
      <g transform="rotate(45 32 32)">
        <rect x="14" y="14" width="36" height="36" fill={PAPER} />
        <rect x="22" y="22" width="20" height="20" fill="none" stroke={OCHRE} strokeWidth="3" />
      </g>
    </svg>
  );
}

// 10 — Single descending tick/tail — most abstract, reads as long-tail decay.
function FxDescent({ bg = PAPER, fg = INK, accent = OCHRE }) {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={bg} />
      {/* row of dots, stepping down */}
      <circle cx="12" cy="20" r="3" fill={fg} />
      <circle cx="22" cy="25" r="3" fill={fg} opacity="0.85" />
      <circle cx="32" cy="32" r="3" fill={fg} opacity="0.7" />
      <circle cx="42" cy="39" r="3" fill={fg} opacity="0.55" />
      <circle cx="52" cy="46" r="3.5" fill={accent} />
    </svg>
  );
}

// 11 — "h" monogram with rarity dot.
function FxMonogramH({ bg = INK, fg = PAPER, accent = OCHRE }) {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={bg} rx="10" />
      <text x="32" y="46" textAnchor="middle" fontFamily={sans}
        fontSize="40" fontWeight="600" fill={fg} letterSpacing="-2">h</text>
      <circle cx="46" cy="36" r="3.5" fill={accent} />
    </svg>
  );
}

// 12 — Nested diamonds (set/corpus notation).
function FxNestedDiamond({ bg = PAPER, fg = INK, accent = OCHRE }) {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" fill={bg} />
      <g transform="rotate(45 32 32)">
        <rect x="10" y="10" width="44" height="44" fill="none" stroke={fg} strokeWidth="2" />
        <rect x="20" y="20" width="24" height="24" fill="none" stroke={fg} strokeWidth="2" />
        <rect x="28" y="28" width="8" height="8" fill={accent} />
      </g>
    </svg>
  );
}

// -------------------------------------------------------------------
// FaviconRow — renders one variant at all sizes + a larger preview
// -------------------------------------------------------------------
function FaviconRow({ label, sublabel, Comp, props = {} }) {
  return (
    <div style={{
      background: PAPER, padding: '18px 20px',
      display: 'grid', gridTemplateColumns: '80px 1fr auto', gap: 20,
      alignItems: 'center', borderBottom: `1px solid ${PAPER_2}`,
    }}>
      {/* 80 hero preview */}
      <div style={{ width: 80, height: 80, overflow: 'hidden' }}>
        <Comp {...props} />
      </div>

      {/* label column */}
      <div>
        <div style={{ fontFamily: sans, fontSize: 14, fontWeight: 600, color: INK, letterSpacing: -0.2 }}>{label}</div>
        <div style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 12, color: MUTED, marginTop: 3 }}>{sublabel}</div>
      </div>

      {/* size strip */}
      <div style={{ display: 'flex', gap: 18, alignItems: 'flex-end' }}>
        {SIZES.map((s) => (
          <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ width: s, height: s, overflow: 'hidden', imageRendering: 'crisp-edges' }}>
              <Comp {...props} />
            </div>
            <div style={{ fontFamily: sans, fontSize: 9, color: MUTED, fontWeight: 500, letterSpacing: 0.4 }}>{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Browser tab preview — shows favicon in context
function TabPreview({ Comp, props = {}, title, bg = '#e8e5dd' }) {
  return (
    <div style={{
      width: 240, height: 36, background: PAPER,
      borderRadius: '8px 8px 0 0', padding: '0 12px',
      display: 'flex', alignItems: 'center', gap: 10,
      boxShadow: '0 -1px 2px rgba(0,0,0,0.05) inset',
    }}>
      <div style={{ width: 16, height: 16, overflow: 'hidden', flexShrink: 0 }}><Comp {...props} /></div>
      <div style={{ fontFamily: sans, fontSize: 12, color: INK, letterSpacing: -0.1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</div>
      <div style={{ width: 16, height: 16, borderRadius: 8, color: MUTED, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 'auto', flexShrink: 0 }}>×</div>
    </div>
  );
}

// App-tile preview — iOS-style home screen icon at 60px
function TilePreview({ Comp, props = {}, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 60, height: 60, borderRadius: 14, overflow: 'hidden', boxShadow: '0 4px 10px rgba(0,0,0,0.12)' }}>
        <Comp {...props} />
      </div>
      <div style={{ fontFamily: sans, fontSize: 10, color: INK, fontWeight: 500 }}>{label}</div>
    </div>
  );
}

// -------------------------------------------------------------------
function App() {
  // Canvas is just one big long artboard for this deliverable.
  return (
    <DesignCanvas>
      <DCSection id="favicons" title="Favicon explorations"
        subtitle="Long-tail + rarity-diamond motifs, rendered at real favicon sizes. 16px is the gauntlet.">
        <DCArtboard id="grid" label="All variants · sized 64 / 48 / 32 / 24 / 16" width={1040} height={1100}>
          <div style={{ background: PAPER_2, width: '100%', height: '100%', overflow: 'auto' }}>
            <div style={{ padding: 24 }}>
              <div style={{
                background: PAPER, borderRadius: 2,
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)', overflow: 'hidden',
              }}>
                <FaviconRow label="01 · Long tail (solid)"       sublabel="Zipfian bars, final in ochre"                  Comp={FxLongTail} />
                <FaviconRow label="02 · Long tail (rounded)"     sublabel="Same, 12px corner radius for iOS tiles"         Comp={FxLongTail}      props={{ rounded: true }} />
                <FaviconRow label="03 · Long tail (thin)"        sublabel="Fewer bars, more gap — reads at 16px"           Comp={FxLongTailThin} />
                <FaviconRow label="04 · Tail + terminal dot"     sublabel="Tail decays into a single punctum"              Comp={FxLongTailOne} />
                <FaviconRow label="05 · Rarity diamond"          sublabel="Outlined frame, solid inner"                    Comp={FxRarity} />
                <FaviconRow label="06 · Rarity diamond · paper"  sublabel="Light variant for header backgrounds"           Comp={FxRarityPaper} />
                <FaviconRow label="07 · Rarity diamond (solid)"  sublabel="No stroke — safest at 16px"                     Comp={FxRaritySolid} />
                <FaviconRow label="08 · Flagged tail"            sublabel="Rarity diamond as a flag on a single bar"        Comp={FxFlaggedTail} />
                <FaviconRow label="09 · Diamond of bars"         sublabel="Frequency ranks arranged as a diamond"           Comp={FxDiamondBars} />
                <FaviconRow label="10 · Reversed diamond"        sublabel="Paper on slate with ochre inner stroke"         Comp={FxRarityAccent} />
                <FaviconRow label="11 · Descending tick"         sublabel="Row of dots stepping down into ochre terminus"  Comp={FxDescent} />
                <FaviconRow label="12 · 'h' monogram"            sublabel="Wordmark initial + rarity dot"                  Comp={FxMonogramH} />
                <FaviconRow label="13 · Nested diamond"          sublabel="Set-notation feel; may be too busy at 16px"     Comp={FxNestedDiamond} />
              </div>
            </div>
          </div>
        </DCArtboard>

        <DCArtboard id="tabs" label="In context · browser tabs" width={320} height={900}>
          <div style={{ background: PAPER_2, padding: 24, height: '100%', boxSizing: 'border-box' }}>
            <div style={{ fontFamily: sans, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: MUTED, fontWeight: 600, marginBottom: 14 }}>
              Browser tabs · 16px
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <TabPreview Comp={FxLongTail}     title="Hapax Digital" />
              <TabPreview Comp={FxLongTailThin} title="Hapax Digital" />
              <TabPreview Comp={FxLongTailOne}  title="Hapax Digital" />
              <TabPreview Comp={FxRarity}       title="Hapax Digital" />
              <TabPreview Comp={FxRaritySolid}  title="Hapax Digital" />
              <TabPreview Comp={FxFlaggedTail}  title="Hapax Digital" />
              <TabPreview Comp={FxDiamondBars}  title="Hapax Digital" />
              <TabPreview Comp={FxRarityAccent} title="Hapax Digital" />
              <TabPreview Comp={FxDescent}      title="Hapax Digital" />
              <TabPreview Comp={FxMonogramH}    title="Hapax Digital" />
            </div>
          </div>
        </DCArtboard>

        <DCArtboard id="tiles" label="In context · app tiles" width={360} height={900}>
          <div style={{ background: PAPER_2, padding: 24, height: '100%', boxSizing: 'border-box' }}>
            <div style={{ fontFamily: sans, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: MUTED, fontWeight: 600, marginBottom: 16 }}>
              App tiles · 60px rounded
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
              <TilePreview Comp={FxLongTail}     props={{ rounded: true }} label="Long tail" />
              <TilePreview Comp={FxLongTailThin} label="Thin tail" />
              <TilePreview Comp={FxLongTailOne}  label="Tail + dot" />
              <TilePreview Comp={FxRarity}       label="Rarity" />
              <TilePreview Comp={FxRaritySolid}  label="Rarity solid" />
              <TilePreview Comp={FxFlaggedTail}  label="Flagged" />
              <TilePreview Comp={FxDiamondBars}  label="Diamond bars" />
              <TilePreview Comp={FxRarityAccent} label="Reversed" />
              <TilePreview Comp={FxDescent}      label="Descent" />
              <TilePreview Comp={FxMonogramH}    label="Monogram" />
              <TilePreview Comp={FxNestedDiamond} label="Nested" />
            </div>
          </div>
        </DCArtboard>
      </DCSection>

      <DCPostIt top={40} left={40} rotate={-3} width={240}>
        13 marks, all drawn at a 64-unit viewBox and rasterized at 16 / 24 / 32 / 48 / 64. The 16px column is the honest test.
      </DCPostIt>
    </DesignCanvas>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
