// Site do GhostCode: desenha os mascotes (mesma grade do app, em mascots.js), troca a cor do site pelo mascote
// escolhido, roda a demonstração do agente no "terminal" e cuida das abas.
(() => {
  const MASCOTS = window.GC_MASCOTS || []
  const $ = (s, el = document) => el.querySelector(s)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)]
  // idioma (i18n.js): o texto que este arquivo desenha vem nas duas línguas e é refeito no evento "gc:lang"
  const T = (pt, en) => (window.GC_I18N ? window.GC_I18N.t(pt, en) : pt)
  // as dicas dos mascotes vêm do desktop/src/mascots.ts em português; o inglês fica aqui
  const HINT_EN = {
    ghost: 'The classic ghost, with the prompt in its eyes',
    shell: 'Lives in the terminal: its face is a blinking prompt',
    debug: 'Won’t put the magnifying glass down until it finds the bug',
    cache: 'Remembers everything and smiles on a hit',
    daemon: 'Runs in the background and never sleeps',
    null: 'Barely here: spends the day napping',
    segfault: 'Hit a null pointer and came back to haunt you',
    su: 'Switches users: knows root, the bootloader and who is allowed to do what',
    magisk: 'The opera mask that hides root: nobody notices the phone has changed',
  }
  const hintOf = m => T(m.hint, HINT_EN[m.id] || m.hint)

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

  /** SVG do mascote: a grade 16×16 (pixels seguidos viram um retângulo só). O Ghost não tem grade no mascots.ts (no
   *  desktop ele é o logo vetorial); aqui ele usa a do Shell na cor dele, como no celular (mobile/src/ghostPixel.ts). */
  const SHELL_GRID = (MASCOTS.find(x => x.id === 'shell') || { grid: [] }).grid
  function svgFor(m) {
    if (!m.grid.length) m = { ...m, grid: SHELL_GRID }
    const a = m.colors.a || m.colors.body, b = m.colors.b || a, c = m.colors.c || b
    const fill = { '#': m.colors.body, w: '#ffffff', k: '#141417', a, b, c, d: m.colors.d || c }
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
  let current = null
  function choose(id) {
    const m = MASCOTS.find(x => x.id === id) || MASCOTS[0]
    if (!m) return
    current = m.id
    const ac = accentOf(m.colors)
    const root = document.documentElement.style
    root.setProperty('--ac', ac)
    root.setProperty('--ac-fg', lum(ac) > .5 ? '#141417' : '#ffffff')
    const [r, g, b] = rgb(ac)
    root.setProperty('--ac-soft', `rgba(${r}, ${g}, ${b}, .15)`)
    $('[data-mascot-big]').innerHTML = svgFor(m)
    $$('[data-mascot-icon]').forEach(el => { el.innerHTML = svgFor(m) })
    $('[data-picker-name]').innerHTML = `<b>${m.name}</b> · ${hintOf(m)}`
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
    card.innerHTML = `<div class="art">${svgFor(m)}</div><h3>${m.name}</h3><p>${hintOf(m)}</p>`
    card.onclick = () => { choose(m.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }
    grid.appendChild(card)
  })
  let saved = null
  try { saved = localStorage.getItem('gc_site_mascot') } catch { /* nada */ }
  choose(saved || 'ghost')

  // prints do app em abas: [arquivo, aba PT, legenda PT, aba EN, legenda EN]
  const SHOTS = [
    ['chat', 'Conversa', 'O agente acha o bug, edita o arquivo, roda os testes e mostra o diff no painel de código.',
      'Chat', 'The agent finds the bug, edits the file, runs the tests and shows the diff in the code panel.'],
    ['modelos', 'Modelos', 'O seletor no fim da barra lateral: busca, modelos agrupados por API, etiquetas de free e contexto e a nota de cada modelo.',
      'Models', 'The picker at the bottom of the sidebar: search, models grouped by API, free and context tags and each model’s rating.'],
    ['apis', 'APIs', 'Várias APIs salvas: cada uma mostra se está no ar e quantos modelos tem, com o botão Testar conexão.',
      'APIs', 'Several saved APIs: each one shows whether it’s up and how many models it has, with a Test connection button.'],
    ['dividido', 'Chat dividido', 'Duas conversas lado a lado, cada uma com o próprio agente, histórico e modelo.',
      'Split chat', 'Two conversations side by side, each with its own agent, history and model.'],
    ['mascotes', 'Mascotes', 'Nove fantasmas em pixel art: cada um muda o nome, a cor e o ícone do app.',
      'Mascots', 'Nine pixel-art ghosts: each one changes the app’s name, color and icon.'],
    ['chat-claro', 'Tema claro', 'Tema claro, escuro ou do sistema. Aqui com o mascote Magisk, o raciocínio recolhido e uma fórmula em LaTeX.',
      'Light theme', 'Light, dark or system theme. Here with the Magisk mascot, the reasoning folded away and a LaTeX formula.'],
  ]
  const shotTabs = $('[data-shots]')
  const shotImg = $('[data-shot]')
  const shotCap = $('[data-shot-caption]')
  let shot = 0
  function showShot(i) {
    shot = i
    const [file, , capPt, , capEn] = SHOTS[i]
    const cap = T(capPt, capEn)
    shotImg.src = `img/${file}.png?v=4`
    shotImg.alt = cap
    shotCap.textContent = cap
    $$('button', shotTabs).forEach((b, j) => b.setAttribute('aria-selected', String(i === j)))
  }
  SHOTS.forEach(([, labelPt, , labelEn], i) => {
    const b = document.createElement('button')
    b.setAttribute('role', 'tab')
    b.textContent = T(labelPt, labelEn)
    b.onclick = () => showShot(i)
    shotTabs.appendChild(b)
  })
  showShot(0)

  // TUI: as amostras dos 5 temas (tui.js), em abas, com a cor do mascote escolhido
  const TUI_THEMES = {
    classico: ['Clássico', 'Banner grande e cada ferramenta com ⎿, como você já conhece.', 'Classic', 'Big banner and each tool with ⎿, the way you already know it.'],
    compacto: ['Compacto', 'Banner de uma linha, e leituras seguidas viram uma linha só.', 'Compact', 'One-line banner, and consecutive reads collapse into a single line.'],
    mascote: ['Mascote vivo', 'O mascote anima no lugar do spinner, pula no fim e treme no erro.', 'Live mascot', 'The mascot animates instead of the spinner, hops at the end and shakes on errors.'],
    cartoes: ['Cartões', 'Cada etapa num bloco com faixa colorida, horário e duração.', 'Cards', 'Each step in a block with a colored stripe, time and duration.'],
    status: ['Barra de status', 'Mascote, modo, modelo, contexto e branch do git sempre à vista.', 'Status bar', 'Mascot, mode, model, context and git branch always in view.'],
  }
  const tuiData = window.GC_TUI || []
  const tuiPre = $('[data-tui]')
  const tuiTabs = $('[data-tui-tabs]')
  const tuiCap = $('[data-tui-caption]')
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  function tuiLine(l) {
    let cls = ''
    if (l.trimStart().startsWith('&gt; ') || l.trimStart().startsWith('> ')) cls = 'you'
    else if (/^ {2}(⏵⏵|auto ·|root )/.test(l)) cls = 'dim'
    const h = esc(l)
      .replace(/[▄▀█▗▆▖▘▝▐▌▙▟▛▜]+/g, m => `<span class="px">${m}</span>`)
      .replace(/^(\s*)(⏺|┃)/, '$1<span class="bul">$2</span>')
      .replace(/[╭╮╰╯─│]+/g, m => `<span class="box">${m}</span>`)
      .replace(/⎿/g, '<span class="dim">⎿</span>')
    return cls ? `<span class="${cls}">${h}</span>` : h
  }
  let tuiCur = 0
  function showTui(i) {
    tuiCur = i
    const t = tuiData[i]
    if (!t || !tuiPre) return
    tuiPre.innerHTML = t.lines.map(tuiLine).join('\n')
    tuiPre.scrollTop = 0
    const info = TUI_THEMES[t.id] || []
    tuiCap.textContent = T(info[1] || '', info[3] || '')
    $$('button', tuiTabs).forEach((b, j) => b.setAttribute('aria-selected', String(i === j)))
  }
  if (tuiTabs) {
    tuiData.forEach((t, i) => {
      const info = TUI_THEMES[t.id] || [t.id, '', t.id, '']
      const b = document.createElement('button')
      b.setAttribute('role', 'tab')
      b.textContent = T(info[0], info[2])
      b.onclick = () => showTui(i)
      tuiTabs.appendChild(b)
    })
    showTui(0)
  }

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
      try { await navigator.clipboard.writeText(text); btn.textContent = T('Copiado', 'Copied') } catch { btn.textContent = T('Selecione e copie', 'Select and copy') }
      setTimeout(() => { btn.textContent = T('Copiar', 'Copy') }, 1600)
    }
  })

  // demonstração do agente: as linhas aparecem uma a uma (sem animação se o sistema pedir menos movimento)
  // [classe, PT, EN]
  const LINES = [
    ['you', 'o teste de datas está falhando, conserta?', 'the date test is failing, can you fix it?'],
    ['tool', '<b>Read</b>  src/datas.py', '<b>Read</b>  src/dates.py'],
    ['tool', '<b>Bash</b>  pytest tests/test_datas.py', '<b>Bash</b>  pytest tests/test_dates.py'],
    ['', '  1 failed: esperava 2026-02-28, veio 2026-03-01', '  1 failed: expected 2026-02-28, got 2026-03-01'],
    ['tool', '<b>Edit</b>  src/datas.py  (+3 −1)', '<b>Edit</b>  src/dates.py  (+3 −1)'],
    ['tool', '<b>Bash</b>  pytest', '<b>Bash</b>  pytest'],
    ['ok', '  ✓ 48 passed in 2.1s', '  ✓ 48 passed in 2.1s'],
    ['say', 'Pronto: o último dia do mês estourava em fevereiro. Corrigi e todos os testes passam.',
      'Done: the last day of the month overflowed in February. Fixed it, and all tests pass.'],
  ]
  const term = $('[data-term]')
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let shown = -1
  function render(n) {
    shown = n
    term.innerHTML = LINES.slice(0, n).map(([cls, pt, en]) => `<div class="${cls}">${T(pt, en)}</div>`).join('') +
      (n < LINES.length ? '<span class="cursor"></span>' : '')
  }
  // troca de idioma: refaz o que foi desenhado aqui
  document.addEventListener('gc:lang', () => {
    if (current) choose(current)
    $$('[data-mascots] .mascot-card').forEach(card => {
      const m = MASCOTS.find(x => x.id === card.dataset.id)
      if (m) $('p', card).textContent = hintOf(m)
    })
    $$('button', shotTabs).forEach((b, i) => { b.textContent = T(SHOTS[i][1], SHOTS[i][3]) })
    showShot(shot)
    if (tuiTabs) {
      $$('button', tuiTabs).forEach((b, i) => { const t = TUI_THEMES[tuiData[i].id]; if (t) b.textContent = T(t[0], t[2]) })
      showTui(tuiCur)
    }
    if (shown >= 0) render(shown)
  })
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
