// Run from the repository root with Node.js and the following display dependencies.
// npm install --no-save --package-lock=false opentype.js@1.3.4 @fontsource/fraunces@5.3.2 @fontsource/space-grotesk@5.3.1 @fontsource/jetbrains-mono@5.3.1
// node scripts/diagrams.cjs
// All drawings are local. Outline just the glyphs used in each SVG for predictable rendering.
const fs = require('node:fs')
const path = require('node:path')
const op = require('opentype.js')
const out = path.resolve('assets/architecture')
fs.mkdirSync(out, { recursive: true })
const font = (name, weight) =>
  op.loadSync(require.resolve('@fontsource/' + name + '/files/' + name + '-latin-' + weight + '-normal.woff'))
const faces = {
  title: font('fraunces', 400),
  body: font('space-grotesk', 600),
  copy: font('space-grotesk', 500),
  code: font('jetbrains-mono', 500),
}
const clean = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const round = (n) => Math.round(n * 100) / 100
const themes = {
  dark: ['#0c0805', '#f5ede2', '#d3bfaa', '#e7a369', '#21170f', '#684832', '#392414', '#120e09'],
  light: ['#f9f4eb', '#26170e', '#654e3c', '#934411', '#fffbf4', '#bfa085', '#f4e2cf', '#f6ecdf'],
}
function draw(meta, name, phone, paint) {
  const [bg, ink, muted, cu, card, edge, tint, wash] = themes[name]
  const [file, letter, topic, heading, tag, short, info, desktopHeight, phoneHeight] = meta
  const w = phone ? 380 : 920
  const h = phone ? phoneHeight : desktopHeight
  const defs = new Map()
  let s = ''
  function label(
    x,
    y,
    str,
    size = 18,
    color = ink,
    face = 'body',
    align = 'start',
    limit = Infinity,
    spacing = 0,
  ) {
    const f = faces[face]
    let width = 0,
      uses = '',
      prev
    for (const glyph of f.stringToGlyphs(str)) {
      if (!glyph.index) throw Error('Missing glyph in ' + str + ' / ' + glyph.unicode)
      if (prev) width += (f.getKerningValue(prev, glyph) * size) / f.unitsPerEm
      const id = face + glyph.index
      if (glyph.unicode !== 32) {
        if (!defs.has(id))
          defs.set(id, '<path id="' + id + '" d="' + glyph.getPath(0, 0, 100).toPathData(1) + '"/>')
        uses += '<use xlink:href="#' + id + '" x="' + round((width * 100) / size) + '"/>'
      }
      width += (glyph.advanceWidth * size) / f.unitsPerEm + spacing
      prev = glyph
    }
    width -= spacing
    const fit = Math.min(1, limit / width)
    if (fit < 0.88) console.warn(file, phone ? 'phone' : 'desk', round(fit), str)
    x -= width * fit * (align === 'end' ? 1 : align === 'middle' ? 0.5 : 0)
    if (x < 0 || x + width * fit > w + 0.5 || y > h) throw Error('Off canvas ' + str)
    s +=
      '<g aria-label="' +
      clean(str) +
      '" transform="translate(' +
      round(x) +
      ' ' +
      y +
      ') scale(' +
      ((size * fit) / 100).toFixed(4) +
      ' ' +
      size / 100 +
      ')" fill="' +
      color +
      '">' +
      uses +
      '</g>\n'
  }
  const mono = (x, y, t, align = 'start', col = cu, lim = Infinity, sz = phone ? 11.5 : 13.5) =>
    label(x, y, t, sz, col, 'code', align, lim, 0.65)
  const line = (d, c = edge, sw = 1.25, dash = '', extra = '') => {
    s +=
      '<path d="' +
      d +
      '" fill="none" stroke="' +
      c +
      '" stroke-width="' +
      sw +
      '" stroke-linecap="round" stroke-linejoin="round" ' +
      (dash ? 'stroke-dasharray="' + dash + '" ' : '') +
      extra +
      '/>\n'
  }
  const arrow = (d, flow = false) =>
    line(
      d,
      cu,
      phone ? 1.4 : 1.65,
      flow ? '5 6' : '',
      'marker-end="url(#tip)"' + (flow ? ' class="flow"' : ''),
    )
  const dot = (x, y, r = 3, col = cu) => {
    s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/>\n'
  }
  const box = (x, y, width, height, fill = card, stroke = edge, r = 7, extra = '') => {
    s +=
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      width +
      '" height="' +
      height +
      '" rx="' +
      r +
      '" fill="' +
      fill +
      '" stroke="' +
      stroke +
      '" ' +
      extra +
      '/>\n'
  }
  const node = (x, y, width, height, t, sub = '', active = false) => {
    box(x, y, width, height, active ? tint : card, active ? cu : edge)
    label(
      x + width / 2,
      y + height / 2 + (sub ? (phone ? -3 : -4) : phone ? 5 : 6),
      t,
      phone ? 15.3 : 18.5,
      ink,
      'body',
      'middle',
      width - 12,
    )
    if (sub)
      label(
        x + width / 2,
        y + height / 2 + (phone ? 15 : 18),
        sub,
        phone ? 12.6 : 15,
        active ? cu : muted,
        'copy',
        'middle',
        width - 12,
      )
  }
  const cross = (x, y, r = 5) =>
    line(
      'M' + (x - r) + ' ' + (y - r) + 'l' + 2 * r + ' ' + 2 * r + 'm0 -' + 2 * r + 'l-' + 2 * r + ' ' + 2 * r,
      cu,
      2,
    )
  function footer(a, b) {
    const y = h - (phone ? 69 : 61)
    line('M' + (phone ? 19 : 36) + ' ' + y + 'H' + (phone ? 361 : 884))
    if (phone) {
      mono(20, y + 23, a)
      label(20, y + 45, b, 14.6, ink, 'copy', 'start', 340)
    } else {
      mono(38, y + 34, a)
      label(878, y + 35, b, 17, ink, 'copy', 'end', 620)
    }
  }
  function flag(x, y, caption) {
    const width = caption.length * (phone ? 7.45 : 8.55) + (phone ? 30 : 38)
    box(x - width, y, width, phone ? 22 : 27, tint, cu, 14)
    dot(x - width + (phone ? 11 : 14), y + (phone ? 11 : 13.5), phone ? 2.6 : 3.2)
    mono(
      x - width + (phone ? 20 : 24),
      y + (phone ? 15 : 18),
      caption,
      'start',
      cu,
      width - 27,
      phone ? 10.8 : 12.8,
    )
  }
  box(0, 0, w, h, bg, 'none', 12)
  box(0, 0, w, h, 'url(#mesh)', 'none', 12)
  for (const x of [14, w - 14])
    for (const y of [14, h - 14]) {
      line('M' + x + ' ' + (y + (y > h / 2 ? -7 : 7)) + 'V' + y + 'h' + (x > w / 2 ? -7 : 7), cu, 1.05)
    }
  mono(phone ? 21 : 38, phone ? 36 : 46, 'FIG. ' + letter + '   /   ' + topic, 'start', cu, phone ? 213 : 508)
  flag(w - (phone ? 21 : 38), phone ? 21 : 27, tag)
  label(
    phone ? 20 : 36,
    phone ? 75 : 94,
    phone ? short : heading,
    phone ? 27 : 39,
    ink,
    'title',
    'start',
    w - (phone ? 40 : 72),
    -0.6,
  )
  paint({
    phone,
    sAdd: (t) => {
      s += t
    },
    label,
    mono,
    line,
    arrow,
    dot,
    box,
    node,
    cross,
    footer,
    bg,
    ink,
    muted,
    cu,
    card,
    edge,
    tint,
    wash,
  })
  if (s.split('class="flow"').length !== 2) throw Error('Expected one motion per figure')
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' +
    w +
    ' ' +
    h +
    '" width="' +
    w +
    '" height="' +
    h +
    '" role="img" aria-labelledby="t d">\n' +
    '<title id="t">' +
    clean(heading) +
    '</title><desc id="d">' +
    clean(info) +
    '</desc>\n' +
    '<style>@media (prefers-reduced-motion:no-preference){.flow{animation:trace 3.8s linear infinite}}@keyframes trace{to{stroke-dashoffset:-44}}</style>\n' +
    '<defs><pattern id="mesh" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 24V0H24" stroke="' +
    cu +
    '" stroke-opacity=".06" stroke-width="1.5" fill="none"/></pattern>\n' +
    '<marker id="tip" markerWidth="7" markerHeight="7" refX="6.2" refY="3.5" orient="auto"><path d="M0 0L7 3.5 0 7 1.7 3.5Z" fill="' +
    cu +
    '"/></marker>\n' +
    [...defs.values()].join('\n') +
    '</defs>\n' +
    s +
    '</svg>\n'
  fs.writeFileSync(path.join(out, file + (phone ? '-phone' : '') + '-' + name + '.svg'), svg)
}
function plate(meta, painter) {
  for (const theme of Object.keys(themes))
    for (const phone of [false, true]) draw(meta, theme, phone, painter)
}

plate(
  [
    'cloud',
    'A',
    'PRIVATE CLOUD',
    'One control plane, five layers',
    'DESIGN',
    'One site, five layers',
    'Git stores a desired configuration. A controller compares it with the site and asks for approval before widening access. Layers report drift after a disconnect. Grants expire locally.',
    506,
    545,
  ],
  ({ phone: p, sAdd, label, mono, line, arrow, dot, node, footer, ink, muted, cu, edge, tint, card, bg }) => {
    const layers = [
      ['Access & monitoring', 'HexShield / HexPulse'],
      ['Identity & DNS', 'Keycloak / HexDNS'],
      ['Orchestration & storage', 'RKE2 / Ceph'],
      ['Virtualization', 'KVM / Proxmox'],
      ['Physical infrastructure', 'Bare metal / power / network'],
    ]
    if (p) {
      node(21, 100, 122, 56, 'Git', 'Desired state')
      arrow('M144 128H167')
      node(170, 100, 189, 56, 'Operator review', 'Approve wider access', true)
      arrow('M265 157V189H93V227')
      arrow('M151 250H165V203H329V159', true)
      mono(23, 181, 'APPLY')
      mono(198, 221, 'REPORT DRIFT')
    } else {
      mono(39, 145, '01   DESIRED STATE')
      node(38, 164, 215, 68, 'Git', 'Versioned configuration')
      arrow('M145 233V268')
      node(38, 271, 215, 77, 'Operator review', 'Approve wider access', true)
      arrow('M254 295H346')
      mono(300, 281, 'APPLY', 'middle')
      arrow('M364 405H145V351', true)
      mono(257, 398, 'REPORT DRIFT', 'middle')
      mono(357, 145, '02   LOCAL SITE')
      mono(878, 145, '03   TARGET STACK', 'end')
    }
    // Each isometric surface and its leader share the same center line.
    const x = p ? 93 : 447,
      top = p ? 256 : 199,
      rx = p ? 68 : 99,
      ry = p ? 26 : 36,
      z = p ? 46 : 48
    const poly = (points, fill, stroke, opacity = 1) => {
      sAdd(
        '<polygon points="' +
          points.map(([x, y]) => x + ',' + y).join(' ') +
          '" fill="' +
          fill +
          '" fill-opacity="' +
          opacity +
          '" stroke="' +
          stroke +
          '" stroke-width="1.35" stroke-linejoin="round"/>\n',
      )
    }
    for (let i = 4; i >= 0; i--) {
      const y = top + z * i
      const a = [x - rx, y],
        b = [x, y - ry],
        c = [x + rx, y],
        d = [x, y + ry]
      const lower = ([x, y]) => [x, y + 7]
      poly([a, d, c, lower(c), lower(d), lower(a)], bg, cu)
      poly([a, b, c, d], i === 0 ? tint : card, cu)
      for (let j = -2; j <= 2; j++) {
        const dx = (rx * j) / 6,
          dy = (ry * j) / 6
        line('M' + (x - rx / 2 + dx) + ' ' + (y - ry / 2 - dy) + 'l' + rx + ' ' + ry, edge, 0.85)
        line('M' + (x + rx / 2 + dx) + ' ' + (y - ry / 2 + dy) + 'l-' + rx + ' ' + ry, edge, 0.85)
      }
      line('M' + x + ' ' + (y + ry) + 'v7', cu, 1)
      const end = p ? 180 : 608
      line('M' + (x + rx + 3) + ' ' + y + 'H' + (end - 7), cu, 1)
      dot(end - 7, y, 2.6)
      label(end + 4, y - 1, layers[i][0], p ? 14.9 : 18.5, ink, 'body', 'start', p ? 178 : 264)
      label(end + 4, y + (p ? 16 : 18), layers[i][1], p ? 12.35 : 15.3, muted, 'copy', 'start', p ? 176 : 262)
    }
    footer(
      'IF THE LINK DROPS',
      p
        ? 'Keep local policy. Let timed grants expire.'
        : 'Keep the last approved configuration. Timed grants still expire.',
    )
  },
)

plate(
  [
    'access',
    'B',
    'ZERO TRUST',
    'One tunnel, one application',
    'LOCAL TESTS',
    'One tunnel, one application',
    'A device grant permits a DNS relay and an ERP listener. The firewall denies a direct route to the origin and file server. Envoy uses mutual TLS to reach ERP.',
    476,
    553,
  ],
  ({ phone: p, node, mono, label, line, arrow, cross, box, footer, cu, ink, muted, edge, wash }) => {
    if (p) {
      mono(21, 110, 'MANAGED TUNNEL')
      node(21, 126, 145, 57, 'Laptop', 'Enrolled device')
      arrow('M167 154H197')
      node(200, 126, 159, 57, 'IPsec', 'strongSwan / XFRM')
      arrow('M280 184V217')
      node(21, 220, 338, 54, 'nftables', 'Match the exact grant', true)
      arrow('M102 275V309')
      arrow('M278 275V309', true)
      node(21, 312, 162, 55, 'DNS relay', 'TCP + UDP 53')
      node(197, 312, 162, 55, 'Envoy', 'ERP only / TCP 443')
      arrow('M278 368V411')
      mono(290, 393, 'mTLS')
      node(197, 414, 162, 42, 'ERP origin')
      line('M190 275V386H101V401', edge, 1.4, '3 4')
      cross(101, 407)
      mono(101, 430, 'BLOCKED', 'middle')
      label(101, 451, 'File server', 15, ink, 'body', 'middle')
    } else {
      mono(38, 145, '01   MANAGED DEVICE')
      mono(295, 145, '02   KERNEL POLICY')
      mono(598, 145, '03   ALLOWED DESTINATIONS')
      node(38, 192, 182, 76, 'Laptop', 'Bound to one grant')
      arrow('M221 230H283')
      node(286, 192, 214, 76, 'IPsec + nftables', 'strongSwan / XFRM', true)
      line('M501 230H549V198', cu, 1.65)
      arrow('M549 198H596')
      node(599, 167, 283, 63, 'Protected DNS relay', 'TCP 53 + UDP 53')
      arrow('M549 230V285H596', true)
      node(599, 253, 117, 64, 'Envoy', 'TCP 443')
      arrow('M717 285H771')
      mono(744, 272, 'mTLS', 'middle')
      node(774, 253, 108, 64, 'ERP', 'Origin')
      line('M394 268V339', cu, 1.5, '3 4')
      cross(394, 348, 6)
      label(394, 377, 'File server or direct origin', 17, muted, 'copy', 'middle')
      box(38, 303, 183, 71, wash, edge, 7, 'stroke-dasharray="4 4"')
      mono(129, 328, 'GRANT SCOPE', 'middle')
      label(129, 354, 'User / device / app', 16, ink, 'copy', 'middle')
      mono(740, 368, '3 EXACT PERMISSIONS', 'middle')
    }
    footer(
      'ON REVOCATION',
      p
        ? 'Close ERP access. The tunnel can stay up.'
        : 'Withdraw the ERP rules and clear the matching connections.',
    )
  },
)

plate(
  [
    'sync',
    'C',
    'DISTRIBUTED SYSTEMS',
    'What if a player misses the update?',
    'LOCAL TESTS',
    'A missed update',
    'The API writes a schedule and its outbox record together. A missed WebSocket notification is recoverable by fetching current state over HTTPS. Media is verified locally.',
    515,
    592,
  ],
  ({ phone: p, node, mono, label, line, arrow, cross, footer, edge, muted, cu }) => {
    if (p) {
      node(20, 101, 134, 60, 'React CMS', 'Fastify API')
      arrow('M155 131H183')
      node(186, 101, 174, 60, 'PostgreSQL', 'Schedule + outbox', true)
      arrow('M273 162V193')
      node(186, 196, 174, 55, 'Valkey', 'WebSocket signal')
      line('M273 252V271M273 297V319', edge, 1.6, '3 4')
      cross(273, 284, 7)
      mono(291, 288, 'MISSED')
      arrow('M186 147H169V338H183', true)
      mono(21, 227, 'RECOVERY')
      label(21, 253, 'Fetch current', 16)
      label(21, 273, 'state via HTTPS', 16)
      node(186, 322, 174, 60, 'Electron', 'Compare versions', true)
      arrow('M102 426V367H183')
      node(20, 429, 163, 61, 'MinIO + FFmpeg', 'Verify SHA-256')
      arrow('M273 426V385')
      node(197, 429, 163, 61, 'LiveKit', 'First decoded frame')
    } else {
      mono(38, 144, '01   PUBLISH')
      mono(287, 144, '02   COMMIT TOGETHER')
      mono(601, 144, '03   NOTIFY')
      node(38, 162, 193, 70, 'React CMS', 'Fastify API')
      arrow('M232 197H283')
      node(286, 162, 248, 70, 'PostgreSQL', 'Schedule + outbox', true)
      arrow('M535 197H598')
      node(601, 162, 281, 70, 'Valkey Pub/Sub', 'Secure WebSocket signal')
      line('M742 233V265M742 289V340', edge, 1.8, '5 5')
      cross(742, 277, 6)
      mono(763, 282, 'MISSED')
      arrow('M409 233V305H548V380H598', true)
      mono(430, 270, 'RECOVER VIA HTTPS')
      label(430, 292, 'Fetch the current version', 16, muted, 'copy')
      node(601, 343, 281, 73, 'Electron player', 'Reconcile the local schedule', true)
      mono(38, 291, '04   PLAYBACK SOURCES')
      node(38, 314, 214, 51, 'FFmpeg + MinIO')
      node(38, 378, 214, 51, 'LiveKit / WebRTC')
      line('M252 339H268V403H252', cu, 1.6)
      arrow('M269 371H318')
      node(321, 338, 192, 67, 'Playback gate', 'File hash / first frame')
      line('M514 371H548V380', cu, 1.6)
    }
    footer(
      'ON STREAM LOSS',
      p
        ? 'Restore the verified backup from local cache.'
        : 'Keep a verified backup ready in the 10 GiB media cache.',
    )
  },
)

plate(
  [
    'signatures',
    'D',
    'POST-QUANTUM',
    'Two signatures on the same grant',
    'LOCAL TESTS',
    'Two signatures, one grant',
    'The strict verifier checks both signatures over a canonical assertion and validates its bindings and expiry. The legacy and dual envelopes are compared by serialized size.',
    480,
    543,
  ],
  ({
    phone: p,
    node,
    mono,
    label,
    line,
    arrow,
    cross,
    box,
    dot,
    footer,
    ink,
    cu,
    muted,
    edge,
    card,
    tint,
  }) => {
    if (p) {
      node(20, 99, 340, 54, 'Canonical assertion', 'Identity / device / tunnel / application')
      line('M190 154V169H101M190 169H279', cu, 1.4)
      arrow('M101 169V187')
      arrow('M279 169V187')
      node(20, 190, 162, 56, 'Ed25519', '64 B signature')
      node(198, 190, 162, 56, 'ML-DSA-65', '3,309 B signature')
      line('M101 247V261H279V247', cu, 1.4)
      arrow('M190 261V280', true)
      node(20, 283, 340, 57, 'Strict verifier', 'Both valid + fresh + correct bindings', true)
    } else {
      node(38, 184, 201, 76, 'Canonical grant', 'Same signed bytes')
      line('M239 222H268V173M268 222V269', cu, 1.6)
      arrow('M268 173H298')
      arrow('M268 269H298')
      node(301, 139, 207, 68, 'Ed25519', '64 B signature')
      node(301, 235, 207, 68, 'ML-DSA-65', '3,309 B signature')
      line('M508 173H544V269H508', cu, 1.6)
      dot(544, 222)
      arrow('M544 222H585', true)
      node(588, 184, 294, 76, 'Strict verifier', 'Both signatures + binding + expiry', true)
      line('M735 261V285H752', cu, 1.5, '3 3')
      cross(761, 285)
      mono(776, 290, 'IF INVALID')
      mono(735, 155, 'BOTH REQUIRED', 'middle')
    }
    mono(p ? 20 : 38, p ? 372 : 343, 'SERIALIZED ASSERTION')
    for (let i = 0; i < 2; i++) {
      const y = (p ? 397 : 367) + i * (p ? 34 : 27),
        x = p ? 85 : 133,
        len = p ? 190 : 605
      label(p ? 20 : 38, y + 5, i ? 'Dual' : 'Legacy', p ? 14 : 16, ink, 'copy')
      box(x, y - 6, len, 12, card, edge, 3)
      box(x, y - 6, i ? len : (len * 1156) / 7700, 12, i ? cu : tint, cu, 3)
      mono(p ? 359 : 880, y + 5, i ? '7,700 B' : '1,156 B', 'end')
    }
    footer(
      'SCOPE',
      p
        ? 'Assertion verification only. IKEv2 is unchanged.'
        : 'The signature policy leaves IKEv2 and ESP unchanged.',
    )
  },
)

plate(
  [
    'review',
    'E',
    'CODING AGENTS',
    'Who checks the proposed fix?',
    'PARTIAL',
    'Who checks the fix?',
    'Standalone tools help trace and test changes. The proposed review system separates the patch author from protected rules and a verifier. A reviewer makes the decision.',
    495,
    561,
  ],
  ({ phone: p, node, mono, label, line, arrow, dot, footer, cu, edge }) => {
    if (p) {
      mono(21, 111, 'LOCAL TOOLS   /   CHOOSE A SKILL')
      node(20, 130, 98, 54, 'Trace', 'Callers')
      node(141, 130, 98, 54, 'Review', 'Diff')
      node(262, 130, 98, 54, 'Verify', 'Tests')
      line('M20 207H360', edge, 1, '4 5')
      mono(21, 235, 'DESIGN   /   INDEPENDENT REVIEW')
      node(20, 253, 160, 57, 'Patch author', 'Isolated workspace')
      node(200, 253, 160, 57, 'Policy owner', 'Protected rules')
      line('M100 311V331H280V311', cu, 1.4)
      arrow('M190 331V349')
      node(20, 352, 340, 54, 'Independent verifier', 'Test allowed and denied actions', true)
      arrow('M190 407V429', true)
      node(20, 432, 340, 38, 'Human review')
    } else {
      mono(38, 147, 'LOCAL TOOLS')
      label(38, 177, 'Choose a skill', 20)
      node(259, 129, 189, 67, 'Trace', 'Find the rule')
      node(475, 129, 189, 67, 'Review', 'Inspect the patch')
      node(691, 129, 191, 67, 'Verify', 'Report test gaps')
      line('M38 221H882', edge, 1, '4 5')
      mono(38, 255, 'PROPOSED REVIEW')
      label(38, 284, 'Separate authors', 20)
      label(38, 308, 'from rule owners', 20)
      node(259, 244, 189, 68, 'Patch author', 'Isolated workspace')
      node(259, 335, 189, 68, 'Policy owner', 'Protected rules')
      line('M449 278H479V369H449', cu, 1.65)
      dot(479, 323)
      arrow('M479 323H513')
      node(516, 286, 181, 75, 'Verifier', 'Allow + deny cases', true)
      arrow('M698 323H739', true)
      node(742, 286, 140, 75, 'Reviewer', 'Decide')
      mono(812, 396, 'HUMAN', 'middle')
    }
    footer(
      'INVOICE REVIEW',
      p
        ? 'Return the fix. Two valid roles lose access.'
        : 'An owner-only rule blocks legitimate manager and finance access.',
    )
  },
)

plate(
  [
    'gates',
    'F',
    'CODE REVIEW',
    'Seven questions before merge',
    'CHECKLIST',
    'Before I merge',
    'A review checklist for lost events, privileges, retries, live traffic, measurements, secure defaults and the next test. Unanswered questions go back to the author.',
    588,
    633,
  ],
  ({ phone: p, mono, label, line, arrow, footer, ink, muted, edge }) => {
    const rows = [
      ['Failure recovery', 'A notification disappears', 'Can the player fetch the latest schedule?'],
      ['Trust boundaries', 'A stale DNS answer', 'Did a separate read confirm the address?'],
      ['Idempotency', 'A command arrives twice', 'Can a retry repeat the side effect?'],
      ['Control and data planes', 'A route gets an ACK', 'Did a real HTTPS request succeed?'],
      ['Measurement', 'A query looks faster', 'Did both plans return the same IDs?'],
      ['Secure defaults', 'One signature is missing', 'Does the strict verifier refuse the grant?'],
      ['Test coverage', 'Only a local test ran', 'Which live path still needs a test?'],
    ]
    if (p) {
      mono(21, 111, 'REVIEW A CHANGE')
      arrow('M155 107H354', true)
    } else {
      mono(38, 144, 'REVIEW')
      mono(290, 144, 'FAILURE OR SIGNAL')
      mono(520, 144, 'CHECK')
      arrow('M620 140H880', true)
    }
    for (let i = 0; i < rows.length; i++) {
      const [subject, signal, q] = rows[i]
      const y = (p ? 155 : 196) + i * (p ? 61 : 49)
      line('M' + (p ? '20 ' : '38 ') + (y - (p ? 24 : 29)) + 'H' + (p ? 360 : 882), edge, 0.8)
      mono(p ? 21 : 39, y, '0' + (i + 1))
      label(p ? 50 : 80, y, subject, p ? 16 : 17.6, ink, 'body', 'start', p ? 305 : 199)
      if (!p) label(290, y, signal, 15.5, muted, 'copy', 'start', 216)
      label(p ? 50 : 520, p ? y + 22 : y, q, p ? 14.3 : 16, p ? muted : ink, 'copy', 'start', p ? 310 : 368)
    }
    footer(
      'IF A CHECK FAILS',
      p
        ? 'Return the change with a reproducible case.'
        : 'Send the author a failing example and the expected behavior.',
    )
  },
)
