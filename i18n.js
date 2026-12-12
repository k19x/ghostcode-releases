// Idioma do site (PT / EN). O português fica no próprio index.html; aqui está só o inglês, por chave.
// Cada elemento com data-i18n="chave" troca o innerHTML; data-i18n-attr="aria-label:chave;alt:outra" troca atributos.
// Escolha: ?lang=en|pt no endereço > o que a pessoa escolheu antes (localStorage) > idioma do navegador (pt → PT, o
// resto → EN). Ao trocar, dispara o evento "gc:lang" para o app.js e o fx.js refazerem o texto que eles desenham.
(() => {
  const EN = {
    navNews: 'What’s new',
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

    newsTitle: 'What’s new in 2.13',
    newsLead: 'Available now in GhostCode Desktop for Windows and Linux. If you already have the app, it updates itself.',
    isNew: 'New',
    u1Title: 'Answers appear as the model writes',
    u1Text: 'Text shows up in real time, piece by piece. Models that think before answering show their reasoning in a separate block that folds away when the answer starts.',
    u2Title: 'Formulas and tables',
    u2Text: 'LaTeX formulas in answers, rendered with KaTeX, and tables with rounded corners, a highlighted header and right-aligned numbers.',
    u3Title: 'A screen to get started',
    u3Text: '“What are we doing today?” shows the open project (language, branch, changed files), your recent folders and suggestions to get started.',
    u4Title: 'A new sidebar',
    u4Text: 'Conversations grouped by day, with a preview of the last answer and filters. The model picker sits at the bottom, next to the connected phone and the server.',
    u5Title: 'Model ratings',
    u5Text: 'Give each answer 1 to 5 stars. The average shows up in the picker (“★ 4.5 (12)”), and a ranking shows which models answer best.',
    u6Title: 'Settings with search',
    u6Text: 'One window with sections and search. Each API shows whether it’s up and how many models it has, with a Test connection button.',
    newsReleases: 'See the notes for each version',
    soonTitle: 'On your phone: Ghost Bot 3.12 and what’s next',
    soonLead: 'Ghost Bot 3.12 is out at <a href="https://github.com/k19x/ghostbot-releases" rel="noopener">ghostbot-releases</a>. Chatting between phones became GhostChat, a separate app coming soon.',
    soon: 'Coming soon',
    n1Title: 'GhostChat, the chat app',
    n1Text: 'The Network left Ghost Bot and became its own app. Voice messages by holding the mic (played one after another), walkie-talkie, reactions, reply, forward, pin, disappearing messages, ✓✓ read receipts and “typing…”. All end-to-end encrypted, even when it goes through the PC.',
    n2Title: 'Bluetooth, no PC, no internet',
    n2Text: 'In GhostChat, nearby phones talk straight over Bluetooth, and a message for someone far away hops from phone to phone until it gets there. You can even make voice calls, and they ring like a real phone.',
    n3Title: 'Termux inside the app',
    n3Text: 'The phone terminal became a real shell, themed with your mascot. The Termux tab opens zsh in the app’s look, and one tap on Plugins installs suggestions and colors.',
    n4Title: 'Every mascot has its field',
    n4Text: 'In Assistant mode, each mascot has a specialty and shortcuts to get started. Shell runs the commands and drives the screen, and the others ask it. It asks with buttons, waits for you and comes back to the app at the end.',
    n5Title: 'Talk instead of typing',
    n5Text: 'Dictation in chats, live mode to talk by voice without touching the screen, and the Assistant with a local model (Ollama, LM Studio, llama.cpp, vLLM) on your PC.',
    n6Title: 'The mascot in the middle of the bar',
    n6Text: 'A new look, with a rounded bottom bar and the Chat in the middle. The mascot sits there, lit up, and shows what it’s doing: thinking or asking for your approval.',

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

    mascotsTitle: 'Nine ghosts, one for every style',
    mascotsLead: 'Each mascot changes the app’s name, color and icon, and reacts to the agent: it works, celebrates, shakes on errors. Click one to try its color.',
    mascotsSecret: 'And there are more than nine: a few secret mascots unlock when you complete hidden tasks in the apps. Which ones, and how to find them, is up to you.',

    phoneTitle: 'And on your phone too',
    phoneLead: 'Ghost Bot, the Android app, talks to the GhostCode on your PC over your home network, with the mascot reacting to every step.',
    phone1: '<b>PC mode:</b> ask for something and follow the agent working on your computer, with Approve/Decline.',
    phone2: '<b>Mascot tasks:</b> “run the tests every day at 8 am”, “let me know if CI fails”, and the PC does it on its own.',
    phone3: '<b>Notifications:</b> your phone tells you when the mascot finishes or asks for approval, even with the app closed.',
    phone4: '<b>Assistant mode:</b> talk straight to your API, without the PC. The key stays only on the phone.',
    phone5: '<b>Browser and email:</b> the mascot browses, reads the page with you and handles your Gmail: reads, archives and replies.',
    phone6: '<b>Your phone, hands-free:</b> the mascot runs commands in the Android terminal and drives the screen through accessibility, always with your Approve.',
    phoneFine: 'Pairing by QR code. No server in the middle: it talks straight to your PC.',
    phoneDownload: 'Download Ghost Bot (APK)',
    phoneRepo: 'See on GitHub',
    phonesNote: 'What’s new in the app is under <a href="#em-breve">On your phone</a>, in What’s new.',

    tuiTitle: 'In the terminal too',
    tuiLead: 'The same agent in a terminal TUI, with the mascot in pixel art and its color everywhere. Pick the look with <code>/temas</code> and the mascot with <code>/mascote</code> (the TUI is in Portuguese for now).',
    t1Title: 'Your way',
    t1Text: 'Five themes (Classic, Compact, Live mascot, Cards and Status bar) and the app’s nine mascots. Your choice is saved for next time.',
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
    downloadPhone: 'On your phone: the Ghost Bot Android app lives at <a href="https://github.com/k19x/ghostbot-releases" rel="noopener">ghostbot-releases</a>.',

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
    faq4: '<summary>Which systems?</summary><p>Windows 10/11 (64-bit) and Linux (.deb for Debian/Ubuntu and AppImage for other distributions). The phone app, <a href="https://github.com/k19x/ghostbot-releases" rel="noopener">Ghost Bot</a>, is for Android.</p>',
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
    altTasks: 'Shell tasks in the Android app: the morning tests run on the PC Monday to Friday at 8 a.m.',
    altAssistant: 'Assistant mode with Shell in the Android app: the mascot on top, Termux and script suggestions and the mascot in the middle of the bottom bar',
    altTerminal: 'Phone terminal with the Shell mascot: sh and Termux tabs, uname and ls commands and extra keys',
    github: 'Caique Pascoal on GitHub',
    linkedin: 'Caique Pascoal on LinkedIn',
  }
  const META_EN = {
    title: 'GhostCode — the coding agent that works until it’s done',
    desc: 'Software engineering agent for Windows and Linux: it reads, edits and runs your project, shows every step and works with local or cloud models. With an Android app.',
    og: 'The coding agent that works until it’s done. Local or cloud models, nine mascots and a phone app.',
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
