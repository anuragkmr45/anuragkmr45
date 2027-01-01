// Rebuild the README art with Node 22.7+ from the same illustrations as the site.
// Run from the repository root with node scripts/showcase.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import {
  cloud,
  shape,
  scene,
  tower,
  jobIcon,
  txt,
  at,
  dot,
  wire,
  signal,
  fx,
  mono,
  sans,
  repeat,
} from '../docs/artwork.js'
import { career, measurements, stacks, stories } from '../docs/data.js'

const dir = 'assets/showcase/'
mkdirSync(dir, { recursive: true })
const gold = '#ffc289',
  white = '#f8eddf',
  sub = '#d3bfa8',
  rim = '#5f402b'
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
  const background = `<defs><pattern id="dotmesh" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r=".85" fill="#eeaf7e" opacity=".14"/></pattern>
  <linearGradient id="bg" x2=".91" y2="1"><stop stop-color="#0e0b09"/><stop offset="1" stop-color="#1d150f"/></linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#bg)"/><rect width="100%" height="100%" fill="url(#dotmesh)"/>`
  const svg = shape(w, h, background + art, title, typography + (serifFace ? display : '') + css)
  writeFileSync(dir + name + (m ? '-phone' : '') + '.svg', svg + '\n')
}
const arrow = (x, y) => wire('M' + x + ' ' + y + 'l12 -12m-11 0h11v11', gold, 2.3)
function hero(m) {
  let body = m
    ? cap(26, 42, 'HYDERABAD, INDIA', 16) +
      heading(23, 111, 'Anurag', 67) +
      heading(254, 111, 'Kumar', 65, true) +
      txt(26, 156, 'Software Engineer at Hexmon Technology', 22, white) +
      txt(26, 191, 'Private cloud / Network security / PQC', 18, gold, 'start', mono) +
      at(5, 213, cloud('mast', true, true), 0.78) +
      cap(27, 640, 'PRIVATE CLOUD  /  DESIGN', 16) +
      arrow(453, 639)
    : cap(47, 59, 'HYDERABAD, INDIA', 16) +
      heading(40, 166, 'Anurag', 114) +
      heading(46, 270, 'Kumar', 112, true) +
      txt(
        48,
        328,
        'Software Engineer at Hexmon Technology',
        23,
        white,
        'start',
        sans,
        'letter-spacing="-.55"',
      ) +
      txt(48, 366, 'Private cloud / Network security / PQC', 17, gold, 'start', mono) +
      cap(48, 442, 'EXPLORE THE SYSTEMS', 16) +
      arrow(270, 441) +
      at(533, 8, cloud('mast', true, true), 0.88) +
      cap(703, 461, 'PRIVATE CLOUD  /  DESIGN', 15)
  save(
    'intro',
    m,
    m ? 490 : 1080,
    m ? 670 : 488,
    'Anurag Kumar · Software Engineer at Hexmon Technology · Private cloud design',
    body,
    '',
    true,
  )
}
function sample(m, i) {
  const entries = [
    ['LIVE STREAMING', 'Drop the stream', 'Verified video takes over.'],
    ['ZERO TRUST', 'Revoke a grant', 'The VPN stays connected.'],
    ['POST-QUANTUM', 'Check a signature', 'Both signatures required.'],
    ['AGENTIC AI  /  DESIGN', 'Review a patch', 'Two billing roles lose access.'],
  ]
  const [title, action, caption] = entries[i]
  const w = m ? 460 : 1080,
    h = m ? 273 : 213
  const words = m
    ? cap(20, 31, title, 15) +
      txt(19, 69, action, 28, white, 'start', sans, regular) +
      arrow(418, 64) +
      at(5, 89, scene(i, true, true))
    : cap(34, 52, title, 16) +
      txt(33, 102, action, 29, white, 'start', sans, regular) +
      txt(34, 137, caption, 18, sub) +
      cap(34, 182, 'TRY IT', 14) +
      arrow(107, 182) +
      wire('M343 27V186', rim) +
      at(360, 13, scene(i, false, true), 0.733)
  save(stories[i].id, m, w, h, title + ' · ' + action, words)
}
function room(m) {
  const w = m ? 460 : 1080,
    h = m ? 543 : 312
  let a = ''
  const tags = [
    ['TypeScript', 'React · Next.js'],
    ['Go · Fastify', 'Python · WebRTC'],
    ['PostgreSQL', 'Valkey · MinIO'],
    ['Linux · Docker', 'Envoy · IPsec'],
    ['Prometheus', 'Grafana · OTel'],
  ]
  stacks.forEach(([label], i) => {
    const x = 108 + i * 216,
      y = 16 + i * 104
    if (m) {
      a +=
        at(15, y, tower(i), 0.54) +
        txt(125, y + 38, label, 24, white, 'start', sans, regular) +
        txt(125, y + 72, tags[i].join(' · '), 17, sub)
      if (i < 4) a += wire('M18 ' + (y + 101) + 'h424', rim)
    } else {
      if (i < 4) a += signal('M' + (x + 61) + ' 128h92')
      a +=
        at(x - 76, 6, tower(i), 0.95) +
        txt(x, 212, label, 21, gold, 'middle', sans, regular) +
        tags[i].map((text, j) => txt(x, 248 + j * 25, text, 17, sub, 'middle', mono)).join('')
    }
  })
  save('stack', m, w, h, 'Tools arranged by the work they do', a)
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
        return `<rect x="${px}" y="99" width="${spacing * 0.78}" height="13" rx="1.3" fill="#735037"/><rect class="grow" x="${px}" y="99" width="${spacing * 0.78 * f}" height="13" rx="1.3" fill="#abd7ba"/>`
      })
    } else {
      const max = Math.max(...d.rows.map((r) => r[1]))
      a += d.rows
        .map(
          (r, j) => `<rect x="${pad}" y="${91 + j * 15}" rx="2" width="${width}" height="8" fill="#3d2d21"/>
          <rect class="grow" x="${pad}" y="${91 + j * 15}" rx="2" width="${(width * r[1]) / max}" height="8" fill="${j ? '#ffc289' : '#bd8662'}"/>`,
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
  let art = ''
  const line = m ? 'M57 60v222' : 'M180 62H900'
  art += wire(line, rim, 2.2) + signal(line)
  career.forEach(([name, field], i) => {
    const x = m ? 57 : 180 + i * 360,
      y = m ? 60 + i * 111 : 62
    art +=
      at(x, y, jobIcon(i)) +
      txt(m ? 109 : x, m ? y - 3 : 132, name, m ? 23 : 25, white, m ? 'start' : 'middle', sans, regular) +
      txt(m ? 109 : x, m ? y + 27 : 167, field, m ? 18 : 19, gold, m ? 'start' : 'middle')
  })
  save(
    'career',
    m,
    m ? 460 : 1080,
    m ? 342 : 203,
    'My progression from mobile development to distributed systems',
    art,
  )
}
for (const small of [false, true]) {
  hero(small)
  stories.forEach((_, i) => sample(small, i))
  room(small)
  results(small)
  timeline(small)
}
