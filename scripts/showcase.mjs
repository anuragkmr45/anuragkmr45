// Rebuild the README art with Node 22.7+ from the same illustrations as the site.
// Run from the repository root with node scripts/showcase.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import {
  cloud,
  shape,
  scene,
  stackIcon,
  jobIcon,
  txt,
  at,
  wire,
  signal,
  mono,
  sans,
  repeat,
} from '../docs/artwork.js'
import { career, measurements, stacks, stories } from '../docs/data.js'

const dir = 'assets/showcase/'
mkdirSync(dir, { recursive: true })
const themes = {
  dark: {
    ink: '#f8eddf',
    accent: '#ffc289',
    caption: '#d3bfa8',
    divider: '#96724e',
    success: '#a9d7b6',
    fault: '#ffa47c',
    track: '#57422e',
    compare: '#d99562',
    route: '#ffb475',
  },
  light: {
    ink: '#291b12',
    accent: '#8b451b',
    caption: '#5d4a3d',
    divider: '#b59475',
    success: '#176448',
    fault: '#962b17',
    track: '#e6dbd0',
    compare: '#b86534',
    route: '#8b451b',
  },
}
const gold = 'var(--accent)',
  white = 'var(--ink)',
  sub = 'var(--caption)',
  rim = 'var(--divider)'
const serif = 'Fraunces,Georgia,serif'
const regular = 'font-weight="500"'
function font(name, file, opts) {
  const base = readFileSync('docs/fonts/' + file + '.woff').toString('base64')
  return `@font-face{font-family:${name};src:url(data:font/woff;base64,${base}) format("woff");${opts}}`
}
const typography =
  font('Grotesk', 'space-grotesk-500-normal', 'font-weight:500;') +
  font('Mono', 'jetbrains-mono-500-normal', 'font-weight:500;')
const display =
  font('Fraunces', 'fraunces-400-normal', '') + font('Fraunces', 'fraunces-400-italic', 'font-style:italic;')
const cap = (x, y, t, size = 15, col = gold, anchor = 'start') =>
  txt(x, y, t, size, col, anchor, mono, 'letter-spacing="1"')
const heading = (x, y, t, size, italic = false, anchor = 'start') =>
  txt(
    x,
    y,
    t,
    size,
    italic ? gold : white,
    anchor,
    serif,
    'letter-spacing="-.05em" ' + (italic ? 'font-style="italic"' : ''),
  )
function save(name, m, w, h, title, art, css = '', serifFace = false) {
  // Only the artwork is painted. The canvas inherits the actual GitHub page surface.
  for (const [tone, colours] of Object.entries(themes)) {
    const vars = Object.entries(colours)
      .map(([k, v]) => `--${k}:${v}`)
      .join(';')
    const skin = `:root{${vars}}.ak-signal{opacity:.88}${tone === 'light' ? '.ak-cloud ellipse{opacity:.52}' : ''}`
    const svg = shape(w, h, art, title, typography + (serifFace ? display : '') + skin + css)
    const path = dir + name + (m ? '-phone' : '') + (tone === 'light' ? '-light' : '') + '.svg'
    writeFileSync(path, svg + '\n')
  }
}
const arrow = (x, y) => wire('M' + x + ' ' + y + 'l12 -12m-11 0h11v11', gold, 2.3)
function hero(m) {
  const stack = cloud('mast', true, true, false)
  const art = m
    ? cap(22, 36, 'HYDERABAD, INDIA', 16) +
      heading(18, 101, 'Anurag', 56) +
      heading(210, 101, 'Kumar', 55, true) +
      txt(22, 144, 'Software Engineer', 24, white) +
      txt(22, 174, 'at Hexmon Technology', 21, sub) +
      at(270, 100, stack, 0.405) +
      txt(22, 224, 'Private cloud', 19, gold, 'start', mono) +
      txt(22, 252, 'Network security', 19, gold, 'start', mono) +
      txt(22, 280, 'PQC', 19, gold, 'start', mono)
    : cap(44, 52, 'HYDERABAD, INDIA', 18) +
      heading(36, 156, 'Anurag', 103) +
      heading(387, 156, 'Kumar', 102, true) +
      txt(
        44,
        214,
        'Software Engineer at Hexmon Technology',
        29,
        white,
        'start',
        sans,
        'letter-spacing="-.65"',
      ) +
      txt(44, 270, 'Private cloud / Network security / PQC', 22, gold, 'start', mono) +
      at(721, -1, stack, 0.66)
  save(
    'intro',
    m,
    m ? 460 : 1080,
    m ? 316 : 320,
    'Anurag Kumar · Software Engineer at Hexmon Technology · Private cloud design',
    art,
    '',
    true,
  )
}
function highlights(m) {
  const w = m ? 460 : 1080
  let art = cap(m ? 21 : 32, m ? 35 : 39, 'LOCAL TESTS', m ? 17 : 18)
  art += wire(m ? 'M165 29H385' : 'M183 33H1001', rim) + arrow(w - 45, m ? 34 : 39)
  const byId = Object.fromEntries(measurements.map((row) => [row.id, row]))
  const entries = [
    [byId.playback.dots.join('/'), 'Authorization renewals', 'One Windows player'],
    [byId.policy.big.replace(' p95', ''), 'Policy preparation, p95', '900 permissions'],
    [byId.reject.dots.join('/'), 'Invalid grants rejected', 'Ed25519 + ML-DSA-65'],
  ]
  entries.forEach(([v, label, note], i) => {
    if (m) {
      const y = 89 + 86 * i
      if (i) art += wire(`M22 ${y - 48}H438`, rim)
      art +=
        txt(21, y + 5, v, 28, white, 'start', mono, 'letter-spacing="-1.2"') +
        txt(184, y - 9, label, 21, gold) +
        txt(184, y + 18, note, 18, sub)
    } else {
      const x = 32 + i * 360
      if (i) art += wire(`M${x - 32} 61V171`, rim)
      art +=
        txt(x, 99, v, 46, white, 'start', sans, 'letter-spacing="-1.5"') +
        txt(x, 136, label, 24, gold) +
        txt(x, 169, note, 19, sub, 'start', mono)
    }
  })
  save(
    'highlights',
    m,
    w,
    m ? 305 : 202,
    'Selected local tests. Open the portfolio for methods and source data.',
    art,
  )
}
function sample(m, i) {
  const entries = [
    ['LIVE STREAMING', 'Drop the live stream', 'A verified backup takes over.'],
    ['ZERO TRUST VPN', 'Revoke app access', 'The VPN stays connected.'],
    ['POST-QUANTUM SIGNATURES', 'Remove a signature', 'The verifier requires both.'],
    ['CODING AGENTS  /  DESIGN', 'Review a patch', 'Find two broken billing rules.'],
  ]
  const [title, action, caption] = entries[i]
  const art = m
    ? cap(19, 31, title, 17) +
      txt(18, 70, action, 29, white, 'start', sans, regular) +
      arrow(417, 65) +
      at(5, 91, scene(i, true, true))
    : cap(35, 43, title, 18) +
      txt(33, 89, action, 33, white, 'start', sans, regular) +
      txt(35, 126, caption, 22, sub) +
      cap(35, 172, 'TRY IT', 17) +
      arrow(123, 172) +
      wire('M433 23V179', rim) +
      at(473, 4, scene(i, true, true), 1.17)
  save(stories[i].id, m, m ? 460 : 1080, m ? 270 : 204, title + ' · ' + action, art)
}

function room(m) {
  const tags = [
    ['TypeScript', 'React · Next.js'],
    ['Go · Fastify', 'Python · WebRTC'],
    ['PostgreSQL', 'Valkey · MinIO'],
    ['Linux · Docker', 'Envoy · IPsec'],
    ['Prometheus', 'Grafana · OTel'],
  ]
  const art = stacks
    .map(([name], i) => {
      const x = 108 + i * 216
      const icon =
        `<rect x="-29" y="-29" width="58" height="58" rx="15" fill="#2b1c11" stroke="#805432" stroke-width="1.45"/>` +
        stackIcon(i)
      if (m) {
        const y = 47 + i * 82
        return (
          (i ? wire('M25 ' + (y - 41) + 'h410', rim) : '') +
          at(47, y, icon, 0.93) +
          txt(98, y - 5, name, 22, gold) +
          txt(98, y + 22, tags[i].join(' · '), 19, white)
        )
      }
      return (
        (i < 4 ? signal(`M${x + 45} 52h126`, gold) : '') +
        at(x, 52, icon) +
        txt(x, 119, name, 23, gold, 'middle', sans, regular) +
        tags[i].map((text, j) => txt(x, 155 + j * 28, text, 19, white, 'middle', mono)).join('')
      )
    })
    .join('')
  save('stack', m, m ? 460 : 1080, m ? 424 : 209, 'Tools grouped by their role in the system', art)
}
function results(m) {
  const w = m ? 460 : 1080,
    col = m ? 2 : 4,
    cell = w / col,
    row = m ? 173 : 181,
    h = 2 + (row * 8) / col
  let art = ''
  const names = [
    'Encoding time',
    'Policy build',
    'Invalid grants',
    'Signed payload',
    'Renewals',
    'SQLite lookup',
    'TLS replies',
    'Recoveries',
  ]
  const details = [
    '1080p sample',
    '300 addresses',
    'Strict policy',
    'Dual signature',
    'One player',
    'Warm index read',
    'Under 2 ms',
    'Service restarts',
  ]
  measurements.forEach((d, i) => {
    const x = (i % col) * cell,
      y = row * Math.floor(i / col)
    const pad = m ? 16 : 22,
      width = cell - 2 * pad
    if (i % col) art += wire('M' + x + ' ' + (y + 20) + 'v' + (row - 40), rim)
    if (i >= col) art += wire('M' + (x + pad) + ' ' + y + 'h' + width, rim)
    let a =
      txt(pad, 35, names[i], m ? 19 : 21, gold, 'start', sans, regular) +
      txt(pad, 75, d.mini, m ? 24 : 27, white, 'start', sans, 'font-weight="500" letter-spacing="-.8"')
    if (d.dots) {
      const [n, t] = d.dots
      const parts = t === 348 ? 29 : t === 300 ? 30 : t
      const spacing = width / parts
      a += repeat(parts, (k) => {
        const px = pad + k * spacing
        const f = Math.min(1, Math.max(0, (n / t) * parts - k))
        return `<rect x="${px}" y="99" width="${spacing * 0.78}" height="13" rx="1.3" fill="var(--track)"/><rect class="grow" x="${px}" y="99" width="${spacing * 0.78 * f}" height="13" rx="1.3" fill="var(--success)"/>`
      })
    } else {
      const max = Math.max(...d.rows.map((r) => r[1]))
      a += d.rows
        .map(
          (
            r,
            j,
          ) => `<rect x="${pad}" y="${91 + j * 15}" rx="2" width="${width}" height="8" fill="var(--track)"/>
          <rect class="grow" x="${pad}" y="${91 + j * 15}" rx="2" width="${(width * r[1]) / max}" height="8" fill="${j ? gold : 'var(--compare)'}"/>`,
        )
        .join('')
    }
    const compares = ['High / Medium', 'Median / p95', '', 'Legacy / Dual', '', 'Scan / Index', '', '']
    a += txt(pad, m ? 144 : 148, compares[i] || details[i], m ? 16 : 17, sub, 'start', mono)
    art += at(x, y, a)
  })
  save(
    'measurements',
    m,
    w,
    h,
    'Eight local experiments. Open the interactive measurements to see conditions and sources.',
    art,
    `@media(prefers-reduced-motion:no-preference){.grow{transform-box:fill-box;transform-origin:left;animation:grow .9s ease-out both}}@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}`,
  )
}
function timeline(m) {
  const line = m ? 'M47 49V227' : 'M180 53H900'
  let art = wire(line, rim, 2.2) + signal(line, gold)
  career.forEach(([name, , , role], i) => {
    const x = m ? 47 : 180 + i * 360,
      y = m ? 49 + i * 89 : 53
    const label = role.replace('Full-Stack Mobile App Developer', 'Mobile App Developer')
    art +=
      at(x, y, jobIcon(i), 0.91) +
      txt(m ? 100 : x, m ? y - 3 : 112, name, m ? 23 : 25, white, m ? 'start' : 'middle', sans, regular) +
      txt(m ? 100 : x, m ? y + 26 : 145, label, 21, gold, m ? 'start' : 'middle')
  })
  save(
    'career',
    m,
    m ? 460 : 1080,
    m ? 278 : 173,
    'My progression from mobile development to distributed systems',
    art,
  )
}
for (const small of [false, true]) {
  hero(small)
  highlights(small)
  stories.forEach((_, i) => sample(small, i))
  room(small)
  results(small)
  timeline(small)
}

// Keep the full work history readable before JavaScript loads, using the same data as the README.
const encode = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const roles = career
  .map(
    ([org, , line, role]) =>
      `          <li><div class="role-icon" aria-hidden="true"></div><div><h3>${encode(org)}</h3><strong>${encode(role)}</strong><p>${encode(line)}</p></div></li>`,
  )
  .join('\n')
const index = readFileSync('docs/index.html', 'utf8')
writeFileSync(
  'docs/index.html',
  index.replace(
    /<!-- roles:start -->[\s\S]*?<!-- roles:end -->/,
    `<!-- roles:start -->\n${roles}\n          <!-- roles:end -->`,
  ),
)
