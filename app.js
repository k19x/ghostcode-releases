// Site do GhostCode: desenha os mascotes (mesma grade do app, em mascots.js), troca a cor do site pelo mascote
// escolhido, roda a demonstração do agente no "terminal" e cuida das abas.
(() => {
  const MASCOTS = window.GC_MASCOTS || []
  const GHOST = 'M16 30a16 16 0 0 1 32 0V51q-2.67-3.5-5.33 0t-5.33 0t-5.34 0t-5.33 0t-5.33 0t-5.34 0Z'
  const $ = (s, el = document) => el.querySelector(s)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)]

  const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
  /** cor de destaque: o corpo, ou o detalhe quando o corpo é apagado (Daemon cinza, Segfault osso) — igual ao app */
  function accentOf(c) {
    if (!c.a) return c.body
    const [r, g, b] = rgb(c.body).map(v => v / 255)
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2
    const sat = max === min ? 0 : (max - min) / (1 - Math.abs(2 * l - 1))
    return sat < 0.35 ? c.a : c.body
  }
  const lum = hex => { const lin = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }; const [r, g, b] = rgb(hex); return .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b) }

  /** SVG do mascote: o Ghost é o logo vetorial; os outros, a grade 16×16 (pixels seguidos viram um retângulo só) */
  function svgFor(m) {
    if (!m.grid.length) {
      return `<svg viewBox="12 12 40 42" xmlns="http://www.w3.org/2000/svg"><path d="${GHOST}" fill="${m.colors.body}"/>` +
        `<polyline points="24,26.5 28,30.5 24,34.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<line x1="32" y1="35" x2="39.5" y2="35" stroke="#fff" stroke-width="3" stroke-linecap="round"><animate attributeName="opacity" values="1;1;0;0" dur="1s" repeatCount="indefinite"/></line></svg>`
    }
    const fill = { '#': m.colors.body, w: '#ffffff', k: '#141417', a: m.colors.a || m.colors.body }
    let rects = ''
    m.grid.forEach((row, y) => {
      let x = 0
      while (x < row.length) {
        const ch = row[x]
        let end = x
        while (end < row.length && row[end] === ch) end++
        if (fill[ch]) rects += `<rect x="${x}" y="${y}" width="${end - x}" height="1" fill="${fill[ch]}"/>`
        x = end
      }
    })
    return `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`
  }

  // troca o mascote: o grande, os ícones da marca e a cor do site inteiro
  function choose(id) {
    const m = MASCOTS.find(x => x.id === id) || MASCOTS[0]
    if (!m) return
    const ac = accentOf(m.colors)
    const root = document.documentElement.style
    root.setProperty('--ac', ac)
    root.setProperty('--ac-fg', lum(ac) > .5 ? '#141417' : '#ffffff')
    const [r, g, b] = rgb(ac)
    root.setProperty('--ac-soft', `rgba(${r}, ${g}, ${b}, .15)`)
    $('[data-mascot-big]').innerHTML = svgFor(m)
    $$('[data-mascot-icon]').forEach(el => { el.innerHTML = svgFor(m) })
    $('[data-picker-name]').innerHTML = `<b>${m.name}</b> · ${m.hint}`
    $$('[data-picker] button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.id === m.id)))
    $$('[data-mascots] .mascot-card').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.id === m.id)))
    try { localStorage.setItem('gc_site_mascot', m.id) } catch { /* sem armazenamento: tudo bem */ }
  }

  const picker = $('[data-picker]')
  const grid = $('[data-mascots]')
  MASCOTS.forEach(m => {
    const b = document.createElement('button')
    b.type = 'button'
    b.dataset.id = m.id
    b.setAttribute('role', 'radio')
    b.setAttribute('aria-label', m.name)
    b.innerHTML = svgFor(m)
    b.onclick = () => choose(m.id)
    picker.appendChild(b)

    const card = document.createElement('button')
    card.type = 'button'
    card.className = 'mascot-card'
    card.dataset.id = m.id
    card.style.setProperty('--c', accentOf(m.colors))
    card.innerHTML = `<div class="art">${svgFor(m)}</div><h3>${m.name}</h3><p>${m.hint}</p>`
    card.onclick = () => { choose(m.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }
    grid.appendChild(card)
  })
  let saved = null
  try { saved = localStorage.getItem('gc_site_mascot') } catch { /* nada */ }
  choose(saved || 'ghost')

  // prints do app em abas
  const SHOTS = [
    ['chat', 'Conversa', 'O agente acha o bug, edita o arquivo, roda os testes e mostra o diff no painel de código.'],
    ['modelos', 'Modelos', 'Busca, modo Auto, modelos agrupados por API e etiquetas de grátis, visão e contexto.'],
    ['apis', 'APIs', 'Várias APIs salvas, failover e o teste de saúde de cada modelo.'],
    ['dividido', 'Chat dividido', 'Duas conversas lado a lado, cada uma com o próprio agente, histórico e modelo.'],
    ['mascotes', 'Mascotes', 'Oito fantasmas em pixel art: cada um muda o nome, a cor e o ícone do app.'],
    ['chat-claro', 'Tema claro', 'Tema claro, escuro ou do sistema. Aqui com o mascote Root.'],
  ]
  const shotTabs = $('[data-shots]')
  const shotImg = $('[data-shot]')
  const shotCap = $('[data-shot-caption]')
  function showShot(i) {
    const [file, , cap] = SHOTS[i]
    shotImg.src = `img/${file}.png`
    shotImg.alt = cap
    shotCap.textContent = cap
    $$('button', shotTabs).forEach((b, j) => b.setAttribute('aria-selected', String(i === j)))
  }
  SHOTS.forEach(([, label], i) => {
    const b = document.createElement('button')
    b.setAttribute('role', 'tab')
    b.textContent = label
    b.onclick = () => showShot(i)
    shotTabs.appendChild(b)
  })
  showShot(0)

  // download por sistema + copiar comando
  $$('[data-os-tab]').forEach(tab => {
    tab.onclick = () => {
      $$('[data-os-tab]').forEach(t => t.setAttribute('aria-selected', String(t === tab)))
      $$('[data-os-panel]').forEach(p => { p.hidden = p.dataset.osPanel !== tab.dataset.osTab })
    }
  })
  $$('[data-copy]').forEach(btn => {
    btn.onclick = async () => {
      const text = btn.parentElement.querySelector('code').textContent
      try { await navigator.clipboard.writeText(text); btn.textContent = 'Copiado' } catch { btn.textContent = 'Selecione e copie' }
      setTimeout(() => { btn.textContent = 'Copiar' }, 1600)
    }
  })

  // demonstração do agente: as linhas aparecem uma a uma (sem animação se o sistema pedir menos movimento)
  const LINES = [
    ['you', 'o teste de datas está falhando, conserta?'],
    ['tool', '<b>Read</b>  src/datas.py'],
    ['tool', '<b>Bash</b>  pytest tests/test_datas.py'],
    ['', '  1 failed: esperava 2026-02-28, veio 2026-03-01'],
    ['tool', '<b>Edit</b>  src/datas.py  (+3 −1)'],
    ['tool', '<b>Bash</b>  pytest'],
    ['ok', '  ✓ 48 passed in 2.1s'],
    ['say', 'Pronto: o último dia do mês estourava em fevereiro. Corrigi e todos os testes passam.'],
  ]
  const term = $('[data-term]')
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  function render(n) {
    term.innerHTML = LINES.slice(0, n).map(([cls, html]) => `<div class="${cls}">${html}</div>`).join('') +
      (n < LINES.length ? '<span class="cursor"></span>' : '')
  }
  if (still) render(LINES.length)
  else {
    let n = 0
    const step = () => {
      render(n)
      if (n++ < LINES.length) setTimeout(step, n === 1 ? 700 : 900)
      else setTimeout(() => { n = 0; step() }, 5000)
    }
    new IntersectionObserver((entries, obs) => {
      if (entries.some(e => e.isIntersecting)) { obs.disconnect(); step() }
    }).observe(term)
  }
})()
