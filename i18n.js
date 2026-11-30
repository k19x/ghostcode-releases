// Idioma do site (PT / EN). O português fica no próprio index.html; aqui está só o inglês, por chave.
// Cada elemento com data-i18n="chave" troca o innerHTML; data-i18n-attr="aria-label:chave;alt:outra" troca atributos.
// Escolha: ?lang=en|pt no endereço > o que a pessoa escolheu antes (localStorage) > idioma do navegador (pt → PT, o
// resto → EN). Ao trocar, dispara o evento "gc:lang" para o app.js e o fx.js refazerem o texto que eles desenham.
(() => {
  const EN = {
    navNews: 'Coming soon',
    navFeatures: 'Features',
    navMascots: 'Mascots',
    navPhone: 'Mobile',
    navTui: 'Terminal',
    navFaq: 'FAQ',
    download: 'Download',

    eyebrow: '<span class="dot"></span> Windows and Linux · Android app',
    heroTitle: 'The coding agent that <em>works until it’s done</em>.',
    heroLead: `GhostCode reads, edits and runs your project, shows every step as it goes and works with
          <b>local models</b> or <b>in the cloud</b>. No key? <b>Auto</b> mode picks a free model that’s
          responding on its own.`,
    heroSee: 'See what it does',
    heroFine: 'Installer with everything included. Updates itself.',
    termTitle: 'ghostcode — my-project',

    worksWith: 'Works with',

    shotsTitle: 'Built to follow the agent',
    shotsLead: 'Every tool becomes a card with its input, output and time. Edits open the diff in the code panel.',

    newsTitle: 'Coming soon',
    newsLead: 'Ready and being tested: it ships in the next version of GhostCode and the Android app.',
    soon: 'Coming soon',
    n1Title: 'Phone-to-phone chat',
    n1Text: 'Chat with the other phones paired with the same PC and send photos, videos and files up to 25 MB, or paste a copied image. Photos and videos open inside the app, with zoom. The PC only relays them: nothing is stored on it.',
    n2Title: 'Root takes the wheel on your phone',
    n2Text: 'With the Root mascot, the app gets an Android terminal (with or without root), and Root opens apps, taps, types and reads the screen through accessibility. Every action waits for your Approve, even from the notification.',
    n3Title: 'From your PC to your phone',
    n3Text: 'In the PC chat, <code>@</code> lists the paired phone and sends commands to it, and the phone’s Assistant mode conversations show up in the PC history.',
    n4Title: 'GhostCode in the terminal',
    n4Text: 'The TUI gets five layout themes, the eight mascots in pixel art and the same modes as the app: normal, edits, auto and free.',
    n5Title: 'Modes on the phone too',
    n5Text: 'Normal, Edits, Auto and Free in the Android app, named like on the PC, covering the PC agent, the Terminal and what Root does on the phone.',
    n6Title: 'More room to chat',
    n6Text: 'In the app, the tab bar folds into a button, dialogs follow the app’s look and the mascot rests still when idle, saving battery.',
    newsReleases: 'See the published releases',

    featuresTitle: 'What it does',
    f1Title: 'Works until it’s done',
    f1Text: 'Reads, creates and edits files, runs commands, searches the web and keeps a to-do list, in a loop that only stops when the task is finished.',
    f2Title: 'Auto mode',
    f2Text: 'Picks the most capable free model that’s responding and moves to the next one if it fails or hits a limit. With failover across your APIs.',
    f3Title: 'Parallel subagents',
    f3Text: 'Delegates parts of the task, even to another model, with isolated writes per file. A panel follows each subagent live.',
    f4Title: 'Code, terminal and browser',
    f4Text: 'Editor with diffs, a built-in terminal and a browser the agent drives itself: it clicks, types, reads the page and sees the console.',
    f5Title: 'Go back',
    f5Text: '<code>/rewind</code> (or Esc Esc) takes the conversation and the files back to before a turn. Nothing gets lost along the way.',
    f6Title: 'You’re in control',
    f6Text: 'Permission modes: ask first, edit on its own, or let the auto mode rules allow what’s safe and block what’s dangerous.',

    mascotsTitle: 'Eight ghosts, one for every style',
    mascotsLead: 'Each mascot changes the app’s name, color and icon, and reacts to the agent: it works, celebrates, shakes on errors. Click one to try its color.',

    phoneTitle: 'And on your phone too',
    phoneLead: 'The Android app talks to the GhostCode on your PC over your home network, with the mascot reacting to every step.',
    phone1: '<b>PC mode:</b> ask for something and follow the agent working on your computer, with Approve/Decline.',
    phone2: '<b>Mascot tasks:</b> “run the tests every day at 8 am”, “let me know if CI fails”, and the PC does it on its own.',
    phone3: '<b>Notifications:</b> your phone tells you when the mascot finishes or asks for approval, even with the app closed.',
    phone4: '<b>Assistant mode:</b> talk straight to your API, without the PC. The key stays only on the phone.',
    phoneFine: 'Pairing by QR code. No server in the middle: it talks straight to your PC.',
    phonesNote: 'The screens shown here are from the next version of the app (see <a href="#novidades">Coming soon</a>).',

    tuiTitle: 'In the terminal too',
    tuiLead: 'The same agent in a terminal TUI, with the mascot in pixel art and its color everywhere. Pick the look with <code>/temas</code> and the mascot with <code>/mascote</code> (the TUI is in Portuguese for now).',
    t1Title: 'Your way',
    t1Text: 'Five themes (Classic, Compact, Live mascot, Cards and Status bar) and the app’s eight mascots. Your choice is saved for next time.',
    t2Title: 'The app’s modes',
    t2Text: '<b>Shift+Tab</b> cycles through normal, edits, auto and free. <code>@file</code> attaches, <code>!cmd</code> runs in the shell, <b>Alt+V</b> pastes an image and <code>/rewind</code> goes back.',
    t3Title: 'CLI for scripts',
    t3Text: '<code>-p "task"</code> runs one task and exits, great for scripts and CI. <code>--doctor</code> checks the shell, connection, key and context, and <code>-c</code> resumes the last session.',

    downloadTitle: 'Download and get started',
    downloadLead: 'The installer ships its own Python and dependencies: nothing to install beforehand.',
    winSteps: `
          <li>Download <code>GhostCode-Desktop-Setup.exe</code> from the releases page.</li>
          <li>Run it and choose the folder. If Windows warns you (the installer isn’t signed yet), click <b>More info → Run anyway</b>.</li>
          <li>Open GhostCode and pick an API, or leave it on <b>Auto</b> mode.</li>
        `,
    copy: 'Copy',
    seeReleases: 'See the releases',
    installTerminal: 'Install from the terminal',

    terminalLead: 'One command downloads the latest version, checks its sha512 against the release and installs it. If the file doesn’t match, nothing is installed.',
    winFine: 'Runs the installer silently and opens GhostCode at the end. Doesn’t touch the execution policy.',
    linuxFine: 'With apt (Debian, Ubuntu, Mint, Kali) it installs the <code>.deb</code>; on other distributions, the AppImage in <code>~/.local/bin/ghostcode</code> with a menu shortcut.',
    readFirst: 'Rather download and read the script before running it?',
    readWin: '<b>Windows</b>: download, read and run.',
    readLinux: '<b>Linux</b>: download, read and run.',

    faqTitle: 'FAQ',
    faq1: '<summary>Do I need to pay for a model?</summary><p>No. With Auto mode you don’t even need a paid key: it uses the free models that are responding (NVIDIA, OpenRouter’s <code>:free</code> ones, or a model running on your PC).</p>',
    faq2: '<summary>Does it work offline?</summary><p>It works with local models: llama.cpp, Ollama, LM Studio or vLLM on your computer. In that case, nothing leaves your machine.</p>',
    faq3: '<summary>Can the agent break my project?</summary><p>You choose the permission mode: ask before editing and running commands, allow only edits, or let the rules decide what’s safe. And <code>/rewind</code> takes files and conversation back to before any turn.</p>',
    faq4: '<summary>Which systems?</summary><p>Windows 10/11 (64-bit) and Linux (.deb for Debian/Ubuntu and AppImage for other distributions). The phone app is for Android.</p>',
    faq5: '<summary>Where are my API keys kept?</summary><p>On your computer (and, in Assistant mode, only on the phone, in the Android keystore). GhostCode has no server of its own in the middle.</p>',

    footerTagline: 'A coding agent with its own interface, for local and cloud models.',
    footerBy: 'By: <b>Caique Pascoal</b>',
  }
  const ATTR_EN = {
    home: 'GhostCode, home',
    sections: 'Sections',
    language: 'Language',
    pickMascot: 'Pick a mascot',
    termExample: 'Example of the agent at work',
    tuiSample: 'TUI sample',
    altRede: 'Phone chat in the Android app: a message and an image delivered to another phone',
    altAssistant: 'Assistant mode: Root opened Settings, read the Android version and came back, in 9 actions on the phone',
    altTerminal: 'Phone terminal with the Root mascot: root granted and accessibility on',
    github: 'Caique Pascoal on GitHub',
    linkedin: 'Caique Pascoal on LinkedIn',
  }
  const META_EN = {
    title: 'GhostCode — the coding agent that works until it’s done',
    desc: 'Software engineering agent for Windows and Linux: it reads, edits and runs your project, shows every step and works with local or cloud models. With an Android app.',
    og: 'The coding agent that works until it’s done. Local or cloud models, eight mascots and a phone app.',
  }

  const KEY = 'gc_site_lang'
  const $$ = s => [...document.querySelectorAll(s)]
  // o português é o que já está na página: guarda antes de trocar qualquer coisa
  const texts = $$('[data-i18n]').map(el => [el, el.dataset.i18n, el.innerHTML])
  const attrs = $$('[data-i18n-attr]').flatMap(el => el.dataset.i18nAttr.split(';').map(pair => {
    const [attr, key] = pair.split(':')
    return [el, attr, key, el.getAttribute(attr)]
  }))
  const desc = document.querySelector('meta[name="description"]')
  const og = document.querySelector('meta[property="og:description"]')
  const META_PT = { title: document.title, desc: desc && desc.content, og: og && og.content }

  function detect() {
    const q = new URLSearchParams(location.search).get('lang')
    if (q === 'en' || q === 'pt') return q
    try { const s = localStorage.getItem(KEY); if (s === 'en' || s === 'pt') return s } catch { /* sem armazenamento */ }
    const first = (navigator.languages && navigator.languages[0]) || navigator.language || 'pt'
    return /^pt\b/i.test(first) ? 'pt' : 'en'
  }

  let lang = 'pt'
  function apply(next, chosen) {
    lang = next === 'en' ? 'en' : 'pt'
    const en = lang === 'en'
    document.documentElement.lang = en ? 'en' : 'pt-BR'
    texts.forEach(([el, key, pt]) => {
      if (en && !(key in EN)) console.warn('i18n: falta o inglês de', key)
      el.innerHTML = en && key in EN ? EN[key] : pt
    })
    attrs.forEach(([el, attr, key, pt]) => el.setAttribute(attr, en && key in ATTR_EN ? ATTR_EN[key] : pt))
    const meta = en ? META_EN : META_PT
    document.title = meta.title
    if (desc) desc.content = meta.desc
    if (og) og.content = meta.og
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)))
    if (chosen) {
      try { localStorage.setItem(KEY, lang) } catch { /* sem armazenamento */ }
      // se o endereço tem ?lang=, acompanha a escolha (para o link copiado abrir no idioma certo)
      const url = new URL(location.href)
      if (url.searchParams.has('lang')) { url.searchParams.set('lang', lang); history.replaceState(null, '', url) }
    }
    document.dispatchEvent(new CustomEvent('gc:lang', { detail: lang }))
  }

  window.GC_I18N = {
    get lang() { return lang },
    t: (pt, en) => (lang === 'en' ? en : pt),
    set: next => apply(next, true),
  }
  $$('[data-lang]').forEach(b => { b.onclick = () => apply(b.dataset.lang, true) })
  apply(detect(), false)
})()
