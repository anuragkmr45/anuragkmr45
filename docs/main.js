import { cloud, shape as standaloneShape, motion, baseStyle, scene, tower, jobIcon, at, robot } from './artwork.js'
import { stories, measurements, stacks } from './data.js'

const shared = document.createElement('style')
shared.textContent = motion + baseStyle
document.head.append(shared)
const shape = (w, h, content, alt) => standaloneShape(w, h, content, alt, null)
const get = (id) => document.getElementById(id)
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
let paused = reduced.matches
function applyMotion() {
  document.documentElement.classList.toggle('paused', paused)
  document.documentElement.classList.toggle('allow-motion', !paused && reduced.matches)
  const title = paused ? 'Play motion' : 'Pause motion'
  get('motion').setAttribute('aria-label', title)
  get('motion').title = title
  get('motion')
    .querySelector('path')
    .setAttribute('d', paused ? 'M6 4L16 10 6 16Z' : 'M7 5v10M13 5v10')
}
get('motion').onclick = () => {
  paused = !paused
  applyMotion()
}
reduced.addEventListener('change', () => {
  paused = reduced.matches
  applyMotion()
})
get('stack-art').innerHTML = shape(
  620,
  510,
  cloud('hub', false, true, true, true),
  'Proposed cloud with five layers, hardware, compute, orchestration, identity and app access.',
)
const spacing = get('layers')
const drawing = get('stack-art')
function spread(value, scrub) {
  const amount = Number(value)
  const closed = amount < 50
  spacing.value = String(amount)
  spacing.setAttribute(
    'aria-valuetext',
    amount === 0 ? 'Assembled' : amount === 100 ? 'Fully separated' : `${amount}% separated`,
  )
  drawing.classList.toggle('scrubbing', scrub)
  drawing.style.setProperty('--fold', String(1 - amount / 100))
  drawing.classList.toggle('assembled', amount <= 20)
  drawing.classList.toggle('separated', amount >= 80)
  get('assemble').textContent = closed ? 'Separate layers' : 'Assemble layers'
  drawing
    .querySelector('svg')
    .setAttribute(
      'aria-label',
      amount <= 20
        ? 'Assembled site. Local policy stays in force and grants expire on schedule.'
        : 'Proposed private cloud with hardware, compute, orchestration, identity and application access layers.',
    )
}
spacing.addEventListener('input', () => spread(spacing.value, true))
get('assemble').onclick = () => spread(Number(spacing.value) < 50 ? 100 : 0, false)
spread(100, false)
applyMotion()

// Stop off-screen and background animation work without changing the selected simulation.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) entry.target.classList.toggle('away', !entry.isIntersecting)
    },
    { rootMargin: '65px' },
  )
  document.querySelectorAll('.sky, .hero, .chapter, footer').forEach((el) => observer.observe(el))
}
document.addEventListener('visibilitychange', () =>
  document.documentElement.classList.toggle('away', document.hidden),
)

const simIds = stories.map((d) => d.id)
const testIds = measurements.map((d) => 'test-' + d.id)
const scenarios = stories.map(() => false)
let current = 0,
  missing = 'ML-DSA-65'
const number = (n) => String(n + 1).padStart(2, '0')
const press = (group, selected) =>
  Array.from(get(group).children).forEach((el, k) => el.setAttribute('aria-pressed', String(selected === k)))
const compact = window.matchMedia('(max-width: 680px)')
const icon = (path) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>'
const icons = [
  'M3 5h13v14H3zM16 10l5-3v10l-5-3',
  'M12 3l8 3v5q0 6-8 10-8-4-8-10V6ZM9 12l2 2 4-5',
  'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
  'M4 7h16v12H4zM12 3v4M9 12v2M15 12v2M1 12v3M23 12v3',
]
Array.from(get('choices').children).forEach((button, i) => {
  button.insertAdjacentHTML('afterbegin', icon(icons[i]))
})
function drawScene(enter = false) {
  const s = stories[current],
    failed = scenarios[current],
    small = compact.matches
  const labels = s.labels[Number(failed)]
  const tech = s.tech[Number(failed)] || s.tech[0]
  const alt = labels.map((label, i) => label + (get('tech').checked ? ' (' + tech[i] + ')' : '')).join(' → ')
  get('scene').innerHTML = shape(
    small ? 450 : 960,
    small ? 167 : 247,
    scene(current, small, false, failed, missing),
    alt,
  )
  const art = get('scene').querySelector('.frame')
  art.classList.toggle('no-tech', !get('tech').checked)
  art.classList.toggle('enter', enter)
}
function updateScene(enter = false) {
  const d = stories[current],
    failed = scenarios[current]
  press('choices', current)
  get('demo').dataset.story = d.id
  get('demo').classList.toggle('changed', failed)
  get('scope').textContent = d.name + '  /  ' + d.scope
  get('scenario').textContent = d.title
  get('trigger').textContent =
    current === 2 ? (failed ? 'Restore ' : 'Remove ') + missing : d.actions[+failed]
  get('decision').textContent = d.caption[+failed]
  get('proof').href = d.link
  get('proof').setAttribute('aria-label', d.name + ' source material')
  get('notes').href = d.note
  get('notes').textContent = current === 3 ? 'Skill handbook ↗' : 'Notes ↗'
  get('steps').hidden = current < 2
  if (current === 2) {
    get('steps').innerHTML =
      ['Ed25519', 'ML-DSA-65']
        .map(
          (key) =>
            `<button type="button" class="${failed && missing === key ? 'missing' : ''}" data-sig="${key}" aria-label="${failed && missing === key ? 'Restore' : 'Remove'} ${key} signature">${key} ${failed && missing === key ? '× missing' : '✓'}</button>`,
        )
        .join('') + '<span>Both required</span>'
  } else if (current === 3) {
    get('steps').innerHTML = ['Trace bug', 'Plan change', 'Draft patch', 'Verify rules', 'Human review']
      .map((step, k) => `<span class="${k === (failed ? 4 : 2) ? 'focus-step' : ''}">${step}</span>`)
      .join('<b aria-hidden="true">→</b>')
  }
  drawScene(enter)
}
function pickStory(k) {
  current = k
  updateScene(true)
}
get('choices')
  .querySelectorAll('button')
  .forEach(
    (b, k) =>
      (b.onclick = () => {
        pickStory(k)
        history.replaceState(null, '', '#' + simIds[k])
      }),
  )
get('trigger').onclick = () => {
  scenarios[current] = !scenarios[current]
  updateScene()
}
get('steps').onclick = (e) => {
  const key = e.target.dataset.sig
  if (!key) return
  if (missing === key && scenarios[2]) scenarios[2] = false
  else {
    missing = key
    scenarios[2] = true
  }
  updateScene()
  get('steps')
    .querySelector('[data-sig="' + key + '"]')
    .focus({ preventScroll: true })
}
get('tech').onchange = () => drawScene()
compact.addEventListener('change', () => drawScene())

const stackText = [
  'I build web and mobile interfaces for operators, customers and developers.',
  'I use background jobs for transcoding and keep media off the WebSocket notification channel.',
  'I use PostgreSQL for durable state, Valkey for notifications and MinIO for media objects.',
  'I integrate tunnel policy, packet filtering and application gateways on private networks.',
  'I combine local tests, metrics and dashboards to investigate failures across services.',
]
function pickRack(index) {
  press('racks', index)
  get('rack-details').innerHTML = `<div class="technology">${stacks[index]
    .slice(1)
    .map((s) => `<span>${s}</span>`)
    .join('')}</div><p>${stackText[index]}</p>`
}
get('racks').innerHTML = stacks
  .map(
    (group) =>
      `<button type="button" aria-label="${group[0]}" aria-controls="rack-details"><svg viewBox="0 0 160 181" width="160" height="181" aria-hidden="true"></svg><span>${group[0]}</span></button>`,
  )
  .join('')
get('racks')
  .querySelectorAll('button')
  .forEach((btn, k) => (btn.onclick = () => pickRack(k)))
pickRack(0)

// Reserve each rack's size but build its SVG only as the stack approaches the viewport.
function populateRacks() {
  get('racks').querySelectorAll('svg').forEach((svg, k) => {
    svg.innerHTML = tower(k)
  })
}
if ('IntersectionObserver' in window) {
  const racks = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    racks.disconnect()
    populateRacks()
  }, { rootMargin: '420px' })
  racks.observe(get('racks'))
} else populateRacks()

get('tests').innerHTML = measurements
  .map((t, i) => `<button type="button" aria-controls="result"><span>${number(i)}</span>${t.name}</button>`)
  .join('')
function pickTest(i) {
  const t = measurements[i]
  press('tests', i)
  const max = Math.max(...t.rows.map((r) => r[1]))
  const bars = t.rows
    .map(
      ([label, value, amount], index) =>
        `<div class="bar"><div><span>${label}</span><strong>${amount}</strong></div><div class="rail"><div style="width:${(100 * value) / max}%;animation-delay:${0.06 * index}s"></div></div></div>`,
    )
    .join('')
  get('result').innerHTML =
    `<p class="eyebrow">${t.micro}</p><h3>${t.title}</h3><div class="big">${t.big}</div>
  <div class="bars">${bars}</div><p>${t.text}</p><a href="${t.link}">View source data ↗</a>`
}
get('tests')
  .querySelectorAll('button')
  .forEach(
    (btn, k) =>
      (btn.onclick = () => {
        pickTest(k)
        history.replaceState(null, '', '#' + testIds[k])
      }),
  )
document.querySelectorAll('.role-icon').forEach((node, i) => {
  node.innerHTML = shape(68, 68, at(34, 34, jobIcon(i)))
})
get('signoff').innerHTML = shape(68, 72, at(34, 38, robot), 'Pixel robot')

function openLink() {
  const hash = location.hash.slice(1)
  const sim = simIds.indexOf(hash),
    test = testIds.indexOf(hash)
  if (sim >= 0) pickStory(sim)
  if (test >= 0) pickTest(test)
  const id = sim >= 0 ? 'systems' : test >= 0 ? 'benchmarks' : hash
  if (id && get(id))
    requestAnimationFrame(() => get(id).scrollIntoView({ behavior: 'instant', block: 'start' }))
}
// Avoid constructing a default scene or benchmark before opening a shared deep link.
const initial = location.hash.slice(1)
if (!simIds.includes(initial)) updateScene()
if (!testIds.includes(initial)) pickTest(0)
window.addEventListener('hashchange', openLink)
if (location.hash) {
  openLink()
  // Fonts may finish after the initial fragment jump on a cold connection.
  const target = simIds.includes(initial) ? 'systems' : testIds.includes(initial) ? 'benchmarks' : initial
  document.fonts.ready.then(() => {
    if (location.hash.slice(1) === initial && get(target) && Math.abs(get(target).getBoundingClientRect().top) < 90)
      get(target).scrollIntoView({ behavior: 'instant', block: 'start' })
  })
}
