import { devices } from './components.js'
import { stories, stacks, career } from './data.js'

export const colours = {
  paper: '#120e0b',
  text: '#fff3e1',
  dim: '#cbb8a4',
  cu: '#ffb475',
  faint: '#453021',
  plate: '#342317',
  deep: '#523420',
  edge: '#c68c59',
  glass: '#21160f',
  stop: '#ffa47c',
  on: '#a9d7b6',
  jade: '#19362e',
  quiet: '#816751',
}

const palette = Object.entries(colours)
  .map(([k, v]) => '--' + k + ':' + v)
  .join(';')
const mono = 'Mono,ui-monospace,Consolas,monospace',
  sans = 'Grotesk,Arial,sans-serif'
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const at = (x, y, art, s = 1, extra = '') =>
  `<g transform="translate(${x} ${y}) scale(${s})" ${extra}>${art}</g>`
const dot = (x, y, r, fill = 'var(--cu)') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none"/>`
const txt = (x, y, t, size = 18, fill = 'var(--text)', anchor = 'start', font = sans, opts = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-family="${font}" ${opts}>${t}</text>`
const wire = (d, c = 'var(--cu)', width = 1, other = '') =>
  `<path fill="none" stroke="${c}" stroke-width="${width}" d="${d}" stroke-linejoin="round" stroke-linecap="round" ${other}/>`
const fill = (d, c, stroke = 'none', sw = 1) =>
  `<path fill="${c}" d="${d}" stroke="${stroke}" stroke-linejoin="round" stroke-width="${sw}"/>`
const foot = (id, x, y) => at(x, y, `<circle r="4.2" fill="url(#${id}bloom)"/>${dot(0, 0, 1.7, '#ffddab')}`)
const grid = (id) =>
  `<pattern id="${id}grid" width="32" height="14" patternUnits="userSpaceOnUse"><path d="M0 0L32 14M32 0L0 14" stroke="#dc9857" opacity=".22" stroke-width=".65"/></pattern>`
const fx = (id) => `<defs>
  ${grid(id)}
  <radialGradient id="${id}glow"><stop stop-color="#c7702c" stop-opacity=".26"/><stop offset="1" stop-color="#b45e21" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}bloom"><stop stop-color="#ffedd2"/><stop offset=".25" stop-color="#ffc387"/><stop offset="1" stop-color="#fa8121" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}top" x2=".9" y2="1"><stop stop-color="#4b3221"/><stop offset=".48" stop-color="#2b1d13"/><stop offset="1" stop-color="#82502d"/></linearGradient>
  <linearGradient id="${id}front" x2="0" y2="1"><stop stop-color="#422b1a"/><stop offset=".18" stop-color="#23140d"/><stop offset=".85" stop-color="#150d07"/><stop offset="1" stop-color="#5c3920"/></linearGradient>
  <linearGradient id="${id}side" x2=".82" y2=".4"><stop stop-color="#522e18"/><stop offset=".55" stop-color="#2e1e13"/><stop offset="1" stop-color="#261912"/></linearGradient>
  <linearGradient id="${id}rim"><stop stop-color="#a1683b"/><stop offset=".45" stop-color="#ffcc8d"/><stop offset=".7" stop-color="#ffe0bc"/><stop offset="1" stop-color="#bf7842"/></linearGradient>
</defs>`
const robot = `<g stroke="none">
<path fill="#e4b98c" d="M-1-29h2v9h-2z"/><rect x="-3.5" y="-34" width="7" height="7" fill="#f9e4bd"/>
<path fill="#bd9268" d="M-20-21h40v24h-40zM-12 5h24v17h-24z"/>
<path fill="#f6e7d1" d="M-20-21h40V0h-40zM-12 4h24v15h-24zM-20 5h5v11h-5zM15 5h5v11h-5zM-10 23h6v6h-6zM4 23h6v6H4z"/>
<path fill="#21150e" d="M-16-17h32v13h-32zM-4 8h8v7h-8z"/>
<path fill="#ffc084" d="M-11-13h7v5h-7zM4-13h7v5H4z" class="ak-eye"/>
</g>`
const layers = [
  ['App access', 'Envoy · mTLS'],
  ['Identity &amp; DNS', 'Keycloak · HexDNS'],
  ['Orchestration', 'RKE2 · Ceph'],
  ['Compute', 'KVM · Proxmox'],
  ['Hardware', 'Bare metal'],
]
const motion = `@keyframes akdash{to{stroke-dashoffset:-52}}@keyframes akpulse{0%,100%{opacity:.55}55%{opacity:1}}@keyframes akblink{0%,94%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}@media(prefers-reduced-motion:no-preference){.ak-signal{animation:akdash 2.6s linear infinite}.ak-blink{animation:akpulse 2.4s ease-in-out infinite}.ak-eye{transform-origin:0 -10px;animation:akblink 7s ease infinite}}`
const signal = (d, color = 'var(--cu)') => wire(d, color, 1.7, 'class="ak-signal" stroke-dasharray="3 23"')
function board(id, i, compact) {
  const vents = (count, path, color, width) =>
    compact ? wire(repeat(count, path), color, width) : repeat(count, (n) => wire(path(n), color, width))
  const top = 'M-150 0L0-62L150 0L0 62Z'
  const pads = repeat(4, (a) =>
    at(
      0,
      0,
      repeat(
        4,
        (n) =>
          wire(`M${24 + n * 8} ${-6 - n * 3}l25 -10.3h19l13 -5.4`, '#e3a466', 1) +
          dot(81 + n * 8, -21.7 - n * 3, 1.7, '#f2b474'),
      ),
      1,
      `transform-origin="0 0" style="transform:scale(${a % 2 ? -1 : 1},${a < 2 ? -1 : 1})"`,
    ),
  )
  const slot = (x, y) =>
    at(
      x,
      y,
      `<path d="M0 0h28v9H0z" fill="#0b0705" stroke="#906141" stroke-width="1"/>${vents(6, (n) => 'M' + (4 + n * 4) + ' 3v3', '#b78252', 1)}`,
    )
  const face = at(
    0,
    62,
    `<g transform="matrix(1 -.413 0 1 0 0)">
  ${i == 0 ? repeat(5, (n) => `<rect x="${14 + n * 18}" y="6" width="12" height="8" rx="1.5" fill="#100a07" stroke="#a26c45"/>`) : i === 1 ? repeat(3, (n) => slot(12 + n * 33, 6)) : i === 2 ? repeat(9, (n) => `<rect x="${10 + n * 11}" y="5" width="8" height="11" rx="1" fill="#150d09" stroke="#a16b40"/>`) : repeat(2, (k) => `<rect x="${11 + k * 47}" y="5" width="43" height="11" fill="#130c08" stroke="#7b5131"/>${wire('M' + (16 + k * 47) + ' 10h21', '#c99b64', 2)}`)}
  ${repeat(3, (n) => dot(118 + n * 9, 10, 2.1, n !== 1 ? '#86d3aa' : '#ffc989'))}</g>`,
  )
  return `<g>${fill('M-149 0L0 62V83L-149 21Z', 'url(#' + id + 'front)', '#996035')}${fill('M0 62L149 0V21L0 83Z', 'url(#' + id + 'side)', '#a5673d')}
  <g transform="matrix(1 .413 0 1 -149 0)">
    ${i % 2 ? slot(9, 6) + slot(42, 6) : repeat(3, (n) => dot(15 + n * 9, 11, 2, n === 0 ? '#9edaba' : '#edab6a'))}
    ${vents(i % 2 ? 12 : 18, (n) => 'M' + (135 - 5 * n) + ' 6v9', '#c38b5a', 1.3)}
  </g>${face}
  ${fill(top, 'url(#' + id + 'top)', 'url(#' + id + 'rim)', 1.7)}
  ${fill(top, 'url(#' + id + 'grid)')}
  ${wire('M-133 0L0-54 133 0 0 54Z', '#dc9a61', 0.8)}
  ${wire('M-149 19L0 81 149 19', '#ce7c39', 1.4)}
  ${wire('M-146 1L0 62 146 1', 'url(#' + id + 'rim)', 1.65)}
  ${i === 0 ? `<g opacity=".8" transform="scale(.81)">${pads}</g>${fill('M-54 0L0-23L54 0 0 23Z', '#311d10', '#ffca83', 2)}${fill('M-40 0L0-16L40 0 0 16Z', '#432713', '#da8646')}${at(0, -23, robot, 0.93)}` : repeat(4, (n) => wire('M' + (-93 + n * 50) + ' 14l32 13 18-7 21 8', '#af6532', 1))}
  ${dot(-138, 1, 2)}${dot(138, 1, 2)}${dot(0, 57, 2)}</g>`
}
function cloud(id = 'hub', auto = false, small = false, labels = true, compact = false) {
  let nodes = ''
  for (let i = 4; i >= 0; i--) {
    const y = 100 + 65 * i
    nodes += `<g transform="translate(202 ${y})"><g class="ak-plane plane${i}" style="--distance:${(4 - i) * 39}px">${board(id, i, compact)}</g></g>`
  }
  const links = layers
    .map(([title, tech], i) => {
      const y = 110 + 65 * i
      return at(
        0,
        y,
        `<g class="ak-leader">${wire('M356 0H371l12 -12h7', '#b07b50', 1.3)}${foot(id, 356, 0)}${dot(390, -12, 2, '#f0b37a')}
    ${txt(401, -5, title, small ? 25 : 20, '#f9e8d4', 'start', sans, 'font-weight="500"')}${txt(401, small ? 21 : 16, tech, small ? 19.1 : 15, '#d9a97d', 'start', mono)}</g>`,
      )
    })
    .join('')
  return `<g class="ak-cloud ${auto ? 'cycle' : ''}" style="${palette}">
  ${fx(id)}<style>${compact ? '' : motion}
  .ak-plane,.ak-leader,.ak-rail,.ak-built{transition:transform .82s cubic-bezier(.18,.75,.23,1),opacity .48s}
  .ak-built{opacity:0}
  @media(prefers-reduced-motion:no-preference){.cycle .ak-plane{animation:akbuild 12s cubic-bezier(.45,0,.2,1) infinite}.cycle .ak-rail{animation:aklabel 12s infinite}}
  @keyframes akbuild{0%,54%,96%,100%{transform:translateY(0)}67%,82%{transform:translateY(var(--distance))}}
  @keyframes aklabel{0%,54%,96%,100%{opacity:1}62%,86%{opacity:0}}
  </style>
  <ellipse cx="214" cy="267" rx="280" ry="266" fill="url(#${id}glow)"/>
  <g transform="translate(202 380)">
   ${repeat(4, (i) => wire('M-182 1L0-76L182 1L0 78Z', '#cc8950', 1, `transform="scale(${1 + i * 0.12})" opacity="${0.53 - i * 0.12}"`))}
   ${['M-130 18l-51 21v25l-40 17', 'M-98 21l-57 24v23l-43 18', 'M86 21l226 94h39', 'M108 10l200 84h94', 'M144 13l134 56h54l70 30'].map((d) => wire(d, '#735036', 1) + signal(d)).join('')}
   ${foot(id, -155, 68)}${foot(id, 351, 115)}${foot(id, 332, 69)}
  </g>
  <g class="ak-rail">${[58, 202, 346].map((x, i) => wire('M' + x + ' ' + (i === 1 ? 36 : 79) + 'v336', '#f5bc84', 0.8, 'stroke-dasharray="2 7" opacity=".62"')).join('')}</g>
  ${nodes}${labels ? links : ''}
  ${
    labels
      ? `<g class="ak-built">
  ${txt(200, 96, 'One site', 41, '#ffe6c9', 'middle', 'Fraunces,Georgia,serif')}
  ${txt(200, 128, 'Five independent layers', 17, '#f3b77f', 'middle', mono)}
  ${wire('M353 325h40l16-16h20', '#d9965e', 1.25)}${dot(429, 309, 3)}
  ${txt(430, 303, 'Local policy', small ? 25 : 20)}${txt(430, 330, 'Grants expire', small ? 20 : 15, '#e1af81', 'start', mono)}
  ${txt(430, 353, 'on schedule', small ? 20 : 15, '#e1af81', 'start', mono)}
  </g>`
      : ''
  }</g>`
}

const mark = (yes = true) =>
  yes ? wire('M-8 0l5 5 11-12', 'var(--on)', 3.3) : wire('M-6-6L6 6M-6 6L6-6', 'var(--stop)', 3.3)
const page = (inner) => `<g transform="matrix(1 .14 0 1 43 9)">
  ${fill('M4 0H77V82H4Z', 'var(--deep)', 'var(--edge)')}${fill('M0 4H54L73 22V85H0Z', 'var(--glass)', 'var(--edge)')}
  ${fill('M54 4V22H73Z', 'var(--plate)', 'var(--edge)')}${inner}</g>`
const extras = {
  mail: `<path class="side" d="M22 49l50-33 60 20 5 4v55L33 101 22 92Z"/>
    <g transform="matrix(1 .12 0 1 23 20)">
      <path class="front" d="M0 14L53-12 108 14v57H0Z"/>
      <rect class="lit" x="17" y="0" width="76" height="54" rx="3"/>
      ${repeat(4, (i) => wire('M29 ' + (10 + i * 7) + 'h' + (i === 1 ? 27 : 45), '#cc935b', 1.8))}
      ${fill('M0 14L54 50 108 14V72H0Z', 'var(--deep)', 'var(--edge)')}
      ${wire('M0 71L42 43M108 71L66 43', '#dba877', 1.4)}
      ${dot(54, 47, 11)}${dot(54, 47, 8, 'var(--glass)')}
      <path d="M51 46v-2a3 3 0 1 1 6 0v2M50 46h8v6h-8z" stroke-width="1.3"/>
    </g>`,
  locked: `<g transform="translate(79 56)">
    ${fill('M0-48L43-31V22L0 48-43 23V-31Z', 'var(--plate)', 'var(--edge)', 1.8)}
    ${fill('M0-42L37-27V19L0 41-37 19V-27Z', 'var(--glass)', 'var(--edge)')}
    <g class="usual">${dot(0, 0, 24, 'var(--jade)')}${at(0, 0, mark(), 1.8)}</g>
    <g class="alt">${dot(0, 0, 24, 'var(--deep)')}${at(0, 0, mark(false), 1.8)}</g></g>`,
  trace: `${page(wire('M13 21h20M13 30h34M13 41l7-4v9l-7-5m19 6 9-12m5 1 8 5-8 5M13 55h33M13 64h25', 'var(--cu)', 2))}<circle cx="91" cy="68" r="21" fill="var(--plate)" stroke-width="3"/>${wire('M106 83l18 17', 'var(--cu)', 6)}${fill('M87 57l11 8v14H83V65Z', 'var(--cu)')}${wire('M90 64v7m0 4v.2', 'var(--glass)', 2.5)}`,
  patch: `<g transform="translate(19 15) skewY(7)"><rect x="4" y="-3" width="112" height="76" rx="5" class="side"/><rect x="0" width="112" height="76" rx="5" class="lit"/>
    ${repeat(3, (i) => dot(10 + i * 8, 8, 2))}${wire('M0 16h112', 'var(--edge)')}
    ${wire('M14 32h9m10 0h45', 'var(--stop)', 2)}${wire('M14 48h9m-4.5-4v8M33 48h64M33 60h37', 'var(--on)', 2.4)}</g>
    ${at(123, 76, robot, 0.88)}`,
  reviewer: `<g transform="translate(21,28) skewY(7)"><rect width="79" height="58" rx="6" class="front"/>
    ${repeat(6, (i) => at(15 + 24 * (i % 3), 16 + 25 * Math.floor(i / 3), `<rect x="-9" y="-9" width="18" height="18" rx="4" class="lit"/><g class="alt">${mark(![2, 4].includes(i))}</g><g class="usual">${dot(0, 0, 2.4)}</g>`, 0.87))}</g>
    ${dot(115, 41, 16, 'var(--cu)')}${fill('M91 91V79q0-19 24-19t24 19v12Z', 'var(--deep)', 'var(--cu)', 1.6)}`,
}
function extract(name) {
  if (extras[name]) return extras[name]
  const tag = '<g id="ak-' + name + '">'
  const start = devices.indexOf(tag)
  if (start < 0) throw Error('Unknown device ' + name)
  let end = devices.indexOf('<g id="ak-', start + tag.length)
  const data = devices
    .slice(start + tag.length, end < 0 ? undefined : end)
    .trim()
    .slice(0, -4)
  return data.replace(/<use([^>]*) href="#ak-([a-z]+)"([^>]*)\/>/g, (_, cls, key, props) => {
    const y = props.match(/y="(-?[0-9.]+)"/)?.[1] || 0
    return at(0, y, extract(key), 1, cls)
  })
}
function vessel(name) {
  return `<g class="device"><ellipse cx="80" cy="98" rx="58" ry="9" class="shadow"/>${extract(name)}</g>`
}
const baseStyle = `
  .device{stroke:var(--edge);stroke-width:1.35;fill:var(--plate);stroke-linejoin:round;stroke-linecap:round}
  .device .front{fill:var(--plate)}.device .lit{fill:var(--glass)}.device .side{fill:var(--deep)}
  .device .detail{fill:none;stroke:var(--edge)}.device .highlight{fill:var(--cu);stroke:none}
  .device .ok{fill:var(--on);stroke:none}.device .fade,.device .shadow{fill:var(--faint);stroke:none}
  .device .shadow{opacity:.36}
  .frame .alt,.frame .missing{opacity:0}.frame.bad .usual,.frame.bad .stamp1,.frame.bad .crossing{opacity:0}
  .frame.bad .alt,.frame.bad .missing{opacity:1}
  .frame.bad .backup{fill:var(--jade);stroke:var(--on)}
  .frame.bad .restrict{stroke:var(--stop);fill:var(--deep)}
  .frame.bad .disable{opacity:.45}.frame.no-tech .legend{opacity:0}
  .frame .alt,.frame .usual,.frame .crossing,.frame .legend{transition:opacity .22s}
  @keyframes akappear{0%,42%,94%,100%{opacity:0}48%,88%{opacity:1}}
  @keyframes akvanish{0%,42%,94%,100%{opacity:1}48%,88%{opacity:0}}
  @keyframes akdrop{0%,42%,94%,100%{opacity:1}48%,88%{opacity:.42}}
  @keyframes akfly{0%{transform:translate(-16px,-6px);opacity:.3}100%{transform:translate(0,0);opacity:1}}
  @media(prefers-reduced-motion:no-preference){
    .frame.loop .alt,.frame.loop .missing{animation:akappear 10s infinite var(--offset)}
    .frame.loop .usual,.frame.loop .crossing,.frame.loop .stamp1{animation:akvanish 10s infinite var(--offset)}
    .frame.loop .disable{animation:akdrop 10s infinite var(--offset)}
    .frame.enter .device{animation:akfly .44s ease-out both}
  }`
function route(x1, x2, y, canFail, review) {
  const half = (x2 - x1) / 2 + x1
  return `<g>${wire('M' + x1 + ' ' + y + 'H' + x2, '#7e5838', 1, 'stroke-dasharray="3 4"')}
 <g class="${canFail ? 'crossing' : ''}">${signal('M' + x1 + ' ' + y + 'H' + x2, 'var(--route, var(--cu))')}
 ${wire(`M${x2 - 7} ${y - 6}l7 6-7 6`, 'var(--route, var(--cu))', 2)}</g>
 ${canFail ? `<g class="missing">${dot(half, y, 11, '#432719')}${at(half, y, review ? wire('M-6-3H2Q7-3 6 2Q6 5 2 5M-2-7L-6-3 -2 1', '#ffd4a2', 1.9) : mark(false), 0.8)}</g>` : ''}</g>`
}
function scene(i, mobile = false, loop = false, failed = false, missing = 'ML-DSA-65') {
  const item = stories[i],
    w = mobile ? 450 : 960,
    h = mobile ? 167 : 247,
    gap = w / 3,
    scale = mobile ? 0.84 : 1.46
  const narrowLabels = {
    'Backup ready': 'Standby',
    'Backup playing': 'Backup on',
    'Review pending': 'Review',
    'One missing': 'Missing',
    '2 conflicts': '2 conflicts',
    'Return patch': 'Return',
    'Grant valid': 'Valid grant',
  }
  const labels = (k, n) => {
    const first = item.labels[k][n],
      tech = (item.tech[k] || item.tech[0])[n]
    return `<g class="${k ? 'alt' : 'usual'}">${txt(
      0,
      h - (mobile ? 38 : 50),
      mobile ? narrowLabels[first] || first : first,
      mobile ? 18 : 24,
      n === 2
        ? k && i !== 0
          ? 'var(--fault, var(--stop))'
          : 'var(--success, var(--on))'
        : k && n === item.fault
          ? 'var(--fault, var(--stop))'
          : 'var(--ink, var(--text))',
      'middle',
      sans,
      'font-weight="500"',
    )}
   ${txt(0, h - (mobile ? 12 : 16), tech, mobile ? 15.5 : 18, 'var(--caption, var(--dim))', 'middle', mono, 'class="legend"')}</g>`
  }
  return `<g class="frame ${loop ? 'loop' : ''} ${failed ? 'bad' : ''} f${i}" style="${palette};--offset:-${i * 1.4}s">
  ${item.nodes
    .map((name, n) => {
      const x = gap * (n + 0.5),
        y = mobile ? 51 : 86
      return (
        (i === 2 && n === 1 ? signaturePath(mobile, missing) : at(x - 80 * scale, 0, vessel(name), scale)) +
        at(x, 0, labels(0, n) + labels(1, n)) +
        (i !== 2 && n < 2 ? route(x + 65 * scale, x + gap - 65 * scale, y, n === item.fault, i === 3) : '')
      )
    })
    .join('')}</g>`
}

const icons = {
  monitor: 'M-18-13h36v24h-36zM-9 18H9M0 12v6M-4-7l-6 6 6 6m8-12 6 6-6 6',
  flow: 'M-7-19H7v11H-7ZM0-8V0M-12 7V0h24v7M-19 7h13v11h-13zM6 7h13v11H6Z',
  data: 'M-15-10a15 6 0 1 1 30 0 15 6 0 1 1-30 0Zm0 0v20a15 6 0 0 0 30 0v-20M-15 0a15 6 0 0 0 30 0',
  globe:
    'M-17 0a17 17 0 0 1 34 0 17 17 0 0 1-34 0ZM-17 0h34M0-17Q-16-1 0 17M0-17Q16-1 0 17M-13-10q13 5 26 0M-13 10q13-5 26 0',
  pulse: 'M-20 2h9l5-16 9 30 6-20 4 6h7',
  phone: 'M-11-17h22v34h-22ZM-4-12H4M-1 12H1',
  chip: 'M-12-12h24v24h-24zM-5-5H5V5H-5ZM-6-18v6M6-18v6M-6 12v6M6 12v6M-18-6h6M-18 6h6M12-6h6M12 6h6',
}
function stackIcon(i) {
  const marks = ['monitor', 'flow', 'data', 'globe', 'pulse']
  return wire(icons[marks[i]], i === 4 ? '#a9d7b6' : '#ffbc80', 2.4)
}
function tower(i) {
  const blocks = repeat(5, (k) =>
    at(
      7,
      52 + k * 13,
      `<rect width="68" height="10.5" rx="1.8" fill="#271810" stroke="#87603e"/>
  ${i === 2 ? repeat(3, (l) => `<rect x="${4 + l * 17}" y="2" width="14" height="6.5" fill="#4b3222" stroke="#af7751"/>`) : repeat(12, (j) => wire('M' + (6 + j * 3.6) + ' 3v5', '#946546', 1.1))}
  ${dot(56, 5, 1.7, 'var(--cu)')}<g class="ak-blink" style="animation-delay:-${0.3 * (i + k)}s">${dot(62, 5, 1.9, 'var(--on)')}</g>`,
    ),
  )
  const top = fill('M21 29L56 11 139 27 103 45Z', '#432c1d', '#c68f61')
  const side = fill('M103 45L139 27V150L103 168Z', '#24170f', '#bc8457')
  const vents = repeat(7, (j) => wire('M' + (109 + j * 4) + ' ' + (55 - j * 2) + 'v78', '#6f4b32', 1))
  return `<g style="${palette}">
 <ellipse cx="80" cy="158" rx="68" ry="11" fill="#382216" opacity=".75"/>
 ${side + top + vents}${repeat(5, (j) => wire('M' + (43 + j * 9) + ' ' + (29 + j * 1.7) + 'l19-10', '#b57c4a', 1.5))}
 <g transform="matrix(1 .195 0 1 21 29)">
 <rect width="82" height="123" fill="#1a100b" stroke="#d4a372"/>
 <rect x="6" y="5" width="70" height="41" rx="2" fill="#332419" stroke="#805331"/>
 ${at(41, 25, stackIcon(i), 0.8)}${blocks}</g>
 ${wire('M103 45v123', '#ffc481', 1.6)}${wire('M106 164l30-15', '#744831', 2)}${signal('M106 164l30-15')}
 </g>`
}
function jobIcon(i) {
  return `<g><circle r="31" fill="#2f2016" stroke="#875738" stroke-width="1.5"/>
 ${wire(icons[['phone', 'monitor', 'chip'][i]], '#ffc283', 2)}
 </g>`
}
// Standalone README graphics carry a stylesheet. Inline graphics share the page's copy.
function shape(w, h, content, alt = '', css = '') {
  const style = css === null ? '' : `<style>${motion}${baseStyle}${css}</style>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${alt}" style="${palette}">${style}${content}</svg>`
}
export {
  cloud,
  scene,
  tower,
  stackIcon,
  shape,
  jobIcon,
  txt,
  at,
  dot,
  wire,
  signal,
  fx,
  robot,
  mono,
  sans,
  repeat,
  motion,
  baseStyle,
}

function signaturePath(small, missing) {
  // Each verifier sees the same assertion. Neither adds validity to the other.
  const unit = small ? 0.8 : 1,
    width = small ? 450 : 960,
    mid = width / 2,
    cy = small ? 51 : 86
  const start = small ? 120 : 255,
    finish = width - start,
    offset = small ? 24 : 36
  return at(
    mid,
    cy,
    `<style>
  @keyframes ak-letter{0%{opacity:0;transform:translateX(-35px)}15%,80%{opacity:1}100%{opacity:0;transform:translateX(35px)}}
  @media(prefers-reduced-motion:no-preference){.envelope{animation:ak-letter 2.7s linear infinite}}
  </style>` +
      ['Ed25519', 'ML-DSA-65']
        .map((key, k) => {
          const failed = key === missing,
            y = k ? offset : -offset,
            x = start - mid,
            right = finish - mid
          const half = small ? 68 : 102
          const leftPath = `M${x} 0h${(-half - x) / 2}V${y}H${-half}`
          const rightPath = `M${half} ${y}H${(right + half) / 2}V0H${right}`
          const badge = `<rect x="${-half}" y="${y - 20 * unit}" width="${2 * half}" height="${40 * unit}" rx="6" fill="#372317" stroke="#b37b4c"/>
    ${txt(-12, y + 6, key, small ? 16 : 21, '#ffe0b6', 'middle', mono)}
    ${at(half - 18 * unit, y, `<g class="${failed ? 'usual' : ''}">${mark(true)}</g>${failed ? '<g class="alt">' + mark(false) + '</g>' : ''}`, unit)}`
          const letter = `<g class="envelope"><rect x="-10" y="-7" width="20" height="14" fill="#2c1c10" rx="2" stroke="#ffbc7e" stroke-width="1.4"/>${wire('M-9-6L0 1 9-6', '#ffbc7e', 1.5)}</g>`
          return (
            wire(leftPath, '#946848') +
            signal(leftPath, 'var(--route, var(--cu))') +
            wire(rightPath, '#604932') +
            `<g class="crossing">${signal(rightPath, 'var(--route, var(--cu))')}</g>` +
            (small ? '' : at(-148, y, letter, 0.83)) +
            badge
          )
        })
        .join('') +
      `<g class="crossing">${wire('M' + (finish - mid - 7) + ' -6l7 6-7 6', 'var(--route, #ffbc7e)', 1.7)}</g>`,
  )
}
