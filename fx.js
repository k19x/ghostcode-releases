// Fundo do site: um canvas atrás de todo o conteúdo, na cor do mascote escolhido (--ac). A cada carregamento da
// página, sorteia entre o céu de pixels e os fantasmas flutuando.
// Para comparar os outros (testes): ?fx=pixels | codigo | grade | fantasmas | aurora | constelacao | nenhum, que
// também mostra um seletor embaixo. Quem pede "reduzir movimento" no sistema vê um quadro parado.
(() => {
  const EFFECTS = {
    pixels: 'Céu de pixels', codigo: 'Chuva de código', grade: 'Grade em perspectiva',
    fantasmas: 'Fantasmas flutuando', aurora: 'Aurora', constelacao: 'Constelação',
  }
  const EFFECTS_EN = {
    pixels: 'Pixel sky', codigo: 'Code rain', grade: 'Perspective grid',
    fantasmas: 'Floating ghosts', aurora: 'Aurora', constelacao: 'Constellation',
  }
  const T = (pt, en) => (window.GC_I18N ? window.GC_I18N.t(pt, en) : pt)
  const params = new URLSearchParams(location.search)
  const pick = params.get('fx')
  const DEFAULTS = ['pixels', 'fantasmas']
  const fx = pick === null ? DEFAULTS[Math.floor(Math.random() * DEFAULTS.length)] : EFFECTS[pick] ? pick : null

  // seletor para comparar (só com ?fx no endereço)
  if (pick !== null) {
  const bar = document.createElement('nav')
  bar.className = 'fx-bar'
  const drawBar = () => {
    bar.setAttribute('aria-label', T('Efeito de fundo', 'Background effect'))
    bar.innerHTML = `<span>${T('Fundo:', 'Background:')}</span>` + Object.entries(EFFECTS).map(([k, pt], i) => {
      const v = T(pt, EFFECTS_EN[k])
      return `<a href="?fx=${k}" title="${v}" ${k === fx ? 'aria-current="true"' : ''}>${i + 1}. ${v}</a>`
    }).join('') +
      `<a href="?fx=nenhum" ${!fx ? 'aria-current="true"' : ''}>${T('Nenhum', 'None')}</a>`
  }
  drawBar()
  document.addEventListener('gc:lang', drawBar)
  document.body.appendChild(bar)
  }
  if (!fx) return
  document.documentElement.dataset.fx = fx            // qual saiu (para testes e para o CSS, se precisar)

  const canvas = document.createElement('canvas')
  canvas.className = 'fx-canvas'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.prepend(canvas)
  const ctx = canvas.getContext('2d')
  let W = 0, H = 0, dpr = 1
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = innerWidth; H = innerHeight
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    init()
  }
  // a cor do mascote em uso (o app.js muda --ac quando você troca)
  function accent() {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ac').trim() || '#e5484d'
    const n = parseInt(v.replace('#', ''), 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  let AC = accent()
  const A = a => `rgba(${AC[0]},${AC[1]},${AC[2]},${a})`
  const R = Math.random
  let state = {}
  let mouse = null
  addEventListener('mousemove', e => { mouse = { x: e.clientX, y: e.clientY } })
  addEventListener('mouseout', e => { if (!e.relatedTarget) mouse = null })

  const GHOST = ['....####....', '..########..', '.##########.', '##..####..##', '############', '############', '##.##..##.##']
  const GLYPHS = '01{}<>/=;$#_()[]*+'

  function init() {
    const area = W * H
    if (fx === 'pixels') state.stars = Array.from({ length: Math.round(area / 5200) }, () =>
      ({ x: R() * W, y: R() * H, p: R() * 6, s: R() < 0.12 ? 3 : 2, c: R() < 0.12 }))
    if (fx === 'codigo') {
      const step = 22
      state.step = step
      state.cols = Array.from({ length: Math.ceil(W / step) }, () => ({ y: R() * H, v: 0.6 + R() * 1.4, g: GLYPHS[Math.floor(R() * GLYPHS.length)] }))
    }
    if (fx === 'fantasmas') state.ghosts = Array.from({ length: Math.max(8, Math.round(area / 60000)) }, () =>
      ({ x: R() * W, y: R() * H, v: 0.15 + R() * 0.35, s: 3 + Math.floor(R() * 3), a: 0.06 + R() * 0.12, p: R() * 6 }))
    if (fx === 'aurora') state.blobs = [0, 1, 2].map(i => ({ p: i * 2.1, r: Math.max(W, H) * (0.35 + i * 0.06) }))
    if (fx === 'constelacao') state.pts = Array.from({ length: Math.round(area / 16000) }, () =>
      ({ x: R() * W, y: R() * H, vx: (R() - 0.5) * 0.35, vy: (R() - 0.5) * 0.35 }))
  }

  const DRAW = {
    pixels(t) {
      ctx.clearRect(0, 0, W, H)
      for (const s of state.stars) {
        const a = 0.15 + 0.6 * Math.abs(Math.sin(t * 0.7 + s.p))
        ctx.fillStyle = s.c ? A(a) : `rgba(236,236,241,${a * 0.55})`
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.s, s.s)
      }
    },
    codigo() {
      ctx.fillStyle = 'rgba(11,11,14,0.14)'
      ctx.fillRect(0, 0, W, H)
      ctx.font = '13px JetBrains Mono, monospace'
      state.cols.forEach((c, i) => {
        c.y += c.v
        if (c.y > H + 20) { c.y = -20; c.g = GLYPHS[Math.floor(R() * GLYPHS.length)] }
        if (R() < 0.04) c.g = GLYPHS[Math.floor(R() * GLYPHS.length)]
        ctx.fillStyle = A(0.28)
        ctx.fillText(c.g, i * state.step, c.y)
      })
    },
    grade(t) {
      ctx.clearRect(0, 0, W, H)
      const hz = H * 0.55
      ctx.lineWidth = 1
      ctx.strokeStyle = A(0.22)
      for (let i = -30; i <= 30; i++) {
        ctx.beginPath(); ctx.moveTo(W / 2 + i * 14, hz); ctx.lineTo(W / 2 + i * 160, H); ctx.stroke()
      }
      for (let k = 0; k < 16; k++) {
        const z = ((k + t * 0.5) % 16) / 16, y = hz + (H - hz) * z * z
        ctx.globalAlpha = z * 0.9
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
      }
      ctx.globalAlpha = 1
      const g = ctx.createLinearGradient(0, hz - 160, 0, hz)
      g.addColorStop(0, A(0)); g.addColorStop(1, A(0.14))
      ctx.fillStyle = g
      ctx.fillRect(0, hz - 160, W, 160)
    },
    fantasmas(t) {
      ctx.clearRect(0, 0, W, H)
      for (const g of state.ghosts) {
        g.y -= g.v
        if (g.y < -40) { g.y = H + 20; g.x = R() * W }
        const gx = g.x + Math.sin(t * 0.8 + g.p) * 14
        ctx.fillStyle = A(g.a)
        GHOST.forEach((row, ry) => {
          for (let rx = 0; rx < row.length; rx++) if (row[rx] === '#') ctx.fillRect(Math.round(gx + rx * g.s), Math.round(g.y + ry * g.s), g.s, g.s)
        })
      }
    },
    aurora(t) {
      ctx.clearRect(0, 0, W, H)
      const colors = [AC.join(','), '142,108,240', '28,154,168']
      state.blobs.forEach((b, i) => {
        const bx = W / 2 + Math.cos(t * 0.15 + b.p) * W * 0.35
        const by = H / 2 + Math.sin(t * 0.12 + b.p * 1.3) * H * 0.35
        const gr = ctx.createRadialGradient(bx, by, 0, bx, by, b.r)
        gr.addColorStop(0, `rgba(${colors[i]},0.16)`); gr.addColorStop(1, `rgba(${colors[i]},0)`)
        ctx.fillStyle = gr
        ctx.fillRect(0, 0, W, H)
      })
    },
    constelacao() {
      ctx.clearRect(0, 0, W, H)
      for (const p of state.pts) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1
      }
      const all = mouse ? [...state.pts, mouse] : state.pts
      const D = 130
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
        const dx = all[i].x - all[j].x, dy = all[i].y - all[j].y
        if (Math.abs(dx) > D || Math.abs(dy) > D) continue
        const d = Math.hypot(dx, dy)
        if (d < D) {
          ctx.strokeStyle = A(0.22 * (1 - d / D))
          ctx.beginPath(); ctx.moveTo(all[i].x, all[i].y); ctx.lineTo(all[j].x, all[j].y); ctx.stroke()
        }
      }
      ctx.fillStyle = A(0.55)
      for (const p of state.pts) ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3)
    },
  }

  addEventListener('resize', resize)
  resize()
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let frame = 0
  function loop(ms) {
    if (frame++ % 30 === 0) AC = accent()          // acompanha a troca de mascote
    DRAW[fx](ms / 1000)
    if (!still) requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
})()
