# GhostCode Desktop: instalador de uma linha para Windows (10/11, 64 bits)
#
#   irm https://k19x.github.io/ghostcode-releases/install.ps1 | iex
#
# Pega a versao mais recente em github.com/k19x/ghostcode-releases, baixa o instalador e o latest.yml
# para uma pasta nova no %TEMP%, confere o sha512 do instalador contra o latest.yml (se nao bater,
# apaga e para), roda o instalador em silencio (/S), espera terminar e abre o app.
#
# Nao mexe na execution policy nem no registro: quem escreve no registro e o proprio instalador,
# como faria com dois cliques. So HTTPS e TLS 1.2.
#
# Opcional, antes do comando:  $env:GHOSTCODE_DRY_RUN = '1'   (so baixa e confere, nao instala)
#
# Este arquivo e so ASCII de proposito: o "irm" do Windows PowerShell 5.1 decodifica como Latin-1
# quando o servidor nao manda o charset, e os acentos virariam lixo. Os textos com acento usam \uXXXX.
#
# Tudo roda dentro de um bloco: se o download do script parar no meio, o bloco fica sem fechar e o
# PowerShell nao executa nada.

& {
  param([bool]$AsFile)

  $ErrorActionPreference = 'Stop'
  Set-StrictMode -Version 2

  $Repo = 'k19x/ghostcode-releases'
  $ApiUrl = "https://api.github.com/repos/$Repo/releases/latest"
  $ReleasesUrl = "https://github.com/$Repo/releases"
  $UserAgent = 'ghostcode-install'

  # T 'texto com \u00e3 e {0}' valor: o unescape vale so para o texto fixo; os valores (caminhos com
  # barra invertida, por exemplo) entram depois, pelo -f.
  function T([string]$Text) { $t = [regex]::Unescape($Text); if ($args.Count) { $t -f $args } else { $t } }
  function Step { Write-Host '==> ' -ForegroundColor Cyan -NoNewline; Write-Host (T @args) }
  function Ok { Write-Host ' ok ' -ForegroundColor Green -NoNewline; Write-Host (T @args) }
  function Warn { Write-Host ' !! ' -ForegroundColor Yellow -NoNewline; Write-Host (T @args) }

  # Baixa com HttpWebRequest para mostrar o progresso (o Invoke-WebRequest do 5.1 e lento com a barra)
  # e para conferir que o redirecionamento do GitHub continua em HTTPS.
  function Get-Download([string]$Url, [string]$Dest, [switch]$Quiet) {
    if (-not $Url.StartsWith('https://')) { throw (T 'URL sem HTTPS: {0}' $Url) }
    $req = [System.Net.HttpWebRequest]::Create($Url)
    $req.UserAgent = $UserAgent
    $req.AllowAutoRedirect = $true
    $req.Timeout = 30000
    $req.ReadWriteTimeout = 60000
    $resp = $req.GetResponse()
    try {
      if ($resp.ResponseUri.Scheme -ne 'https') { throw (T 'o download saiu do HTTPS ({0}); parei.' $($resp.ResponseUri.Host)) }
      $total = $resp.ContentLength
      $in = $resp.GetResponseStream()
      $out = [System.IO.File]::Create($Dest)
      try {
        $buf = New-Object byte[] 262144
        $done = [long]0
        $shown = -1
        while (($n = $in.Read($buf, 0, $buf.Length)) -gt 0) {
          $out.Write($buf, 0, $n)
          $done += $n
          if (-not $Quiet -and $total -gt 0) {
            $pct = [int][math]::Floor(100 * $done / $total)
            if ($pct -ne $shown) {
              $shown = $pct
              Write-Host ("`r    {0,3}%  {1:N1} de {2:N1} MB" -f $pct, ($done / 1MB), ($total / 1MB)) -NoNewline
            }
          }
        }
        if (-not $Quiet -and $total -gt 0) { Write-Host '' }
      } finally { $out.Dispose(); $in.Dispose() }
      if ($total -gt 0 -and $done -ne $total) { throw (T 'o download veio incompleto ({0} de {1} bytes).' $done $total) }
    } finally { $resp.Close() }
  }

  function Get-Sha512Base64([string]$Path) {
    $sha = [System.Security.Cryptography.SHA512]::Create()
    $fs = [System.IO.File]::OpenRead($Path)
    try { [Convert]::ToBase64String($sha.ComputeHash($fs)) } finally { $fs.Dispose(); $sha.Dispose() }
  }

  # sha512 de um arquivo no latest.yml: o da entrada "- url: <arquivo>" ou, sem ela, o do "path:" do topo.
  function Get-YmlSha512([string]$YmlPath, [string]$Name) {
    $cur = $null; $top = $null; $topSha = $null
    foreach ($line in [System.IO.File]::ReadAllLines($YmlPath)) {
      if ($line -match '^\s*-\s*url:\s*(.+?)\s*$') { $cur = $Matches[1].Trim('"', "'"); continue }
      if ($line -match '^\s+sha512:\s*(\S+)') { if ($cur -eq $Name) { return $Matches[1].Trim('"', "'") }; continue }
      if ($line -match '^path:\s*(.+?)\s*$') { $top = $Matches[1].Trim('"', "'"); continue }
      if ($line -match '^sha512:\s*(\S+)') { $topSha = $Matches[1].Trim('"', "'"); continue }
    }
    if ($top -eq $Name -and $topSha) { return $topSha }
    return $null
  }

  function Find-InstalledExe {
    # so leitura do registro: onde o instalador disse que pos o app
    $roots = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall',
             'HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall',
             'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall'
    foreach ($root in $roots) {
      if (-not (Test-Path $root)) { continue }
      foreach ($key in Get-ChildItem $root -ErrorAction SilentlyContinue) {
        $p = Get-ItemProperty $key.PSPath -ErrorAction SilentlyContinue
        if (-not $p -or -not ($p.PSObject.Properties.Name -contains 'DisplayName')) { continue }
        if ($p.DisplayName -notlike 'GhostCode Desktop*') { continue }
        if ($p.PSObject.Properties.Name -contains 'InstallLocation' -and $p.InstallLocation) {
          $exe = Join-Path $p.InstallLocation 'GhostCode Desktop.exe'
          if (Test-Path $exe) { return $exe }
        }
      }
    }
    $fallback = Join-Path $env:LOCALAPPDATA 'Programs\GhostCode Desktop\GhostCode Desktop.exe'
    if (Test-Path $fallback) { return $fallback }
    return $null
  }

  # Banner: o Ghost, mascote padrao do app (o logo com o prompt ">_" nos olhos), em pixel art 16x16.
  # '#' corpo, 'w' branco, '.' transparente. Cada linha do terminal mostra duas linhas da grade com
  # meio-bloco (o de cima na cor da letra, o de baixo na cor do fundo). So Write-Host com ConsoleColor:
  # funciona ate no console antigo do 5.1, sem sequencias ANSI. O Red do console (#E74856) e quase o
  # #e5484d do mascote.
  function Show-Banner {
    $art = @(
      '......####......',
      '....########....',
      '...##########...',
      '..############..',
      '.##############.',
      '.##############.',
      '.###w##########.',
      '.####w#########.',
      '.#####w########.',
      '.####w#########.',
      '.###w###wwww###.',
      '.##############.',
      '.##############.',
      '.##############.',
      '.####..##..####.',
      '.###...##...###.'
    )
    $color = @{ '#' = 'Red'; 'w' = 'White' }
    $up = [string][char]0x2580; $down = [string][char]0x2584; $full = [string][char]0x2588
    $side = @{
      3 = @('GhostCode Desktop', 'White')
      4 = @('instalador para Windows', 'DarkGray')
    }
    Write-Host ''
    for ($r = 0; $r -lt $art.Count / 2; $r++) {
      Write-Host '  ' -NoNewline
      $top = $art[2 * $r]; $bottom = $art[2 * $r + 1]
      for ($c = 0; $c -lt $top.Length; $c++) {
        $t = $color[[string]$top[$c]]; $b = $color[[string]$bottom[$c]]
        if ($t -and $b -and $t -eq $b) { Write-Host $full -ForegroundColor $t -NoNewline }
        elseif ($t -and $b) { Write-Host $up -ForegroundColor $t -BackgroundColor $b -NoNewline }
        elseif ($t) { Write-Host $up -ForegroundColor $t -NoNewline }
        elseif ($b) { Write-Host $down -ForegroundColor $b -NoNewline }
        else { Write-Host ' ' -NoNewline }
      }
      if ($side.ContainsKey($r)) { Write-Host ('    ' + $side[$r][0]) -ForegroundColor $side[$r][1] } else { Write-Host '' }
    }
    Write-Host ''
  }

  $oldProtocol = [System.Net.ServicePointManager]::SecurityProtocol
  $tmp = $null
  $keep = $false
  try {
    Show-Banner

    if (-not [Environment]::Is64BitOperatingSystem) { throw (T 'o GhostCode Desktop s\u00f3 existe para Windows de 64 bits.') }
    if ([Environment]::OSVersion.Version.Major -lt 10) { throw (T 'o GhostCode Desktop precisa do Windows 10 ou 11.') }

    [System.Net.ServicePointManager]::SecurityProtocol = $oldProtocol -bor [System.Net.SecurityProtocolType]::Tls12

    Step 'Procurando a vers\u00e3o mais recente'
    try {
      $release = Invoke-RestMethod -Uri $ApiUrl -UseBasicParsing -UserAgent $UserAgent -Headers @{ Accept = 'application/vnd.github+json' }
    } catch {
      throw (T 'n\u00e3o consegui falar com a API do GitHub (sem internet ou limite de acessos). Tente de novo em alguns minutos ou baixe em {0}' $ReleasesUrl)
    }
    $tag = [string]$release.tag_name
    if (-not $tag) { throw (T 'a resposta da API do GitHub n\u00e3o tem a vers\u00e3o (tag_name).') }
    $version = $tag.TrimStart('v')
    Ok 'vers\u00e3o {0}' $version

    $exeName = "GhostCode-Desktop-Setup-$version.exe"
    $names = @($release.assets | ForEach-Object { $_.name })
    if ($names -notcontains $exeName) { throw (T 'a vers\u00e3o {0} n\u00e3o tem o {1}. Veja os arquivos em {2}/tag/{3}' $version $exeName $ReleasesUrl $tag) }
    if ($names -notcontains 'latest.yml') { throw (T 'a vers\u00e3o {0} n\u00e3o tem o latest.yml; sem ele n\u00e3o d\u00e1 para conferir o instalador.' $version) }

    $tmp = Join-Path $env:TEMP ('ghostcode-install-' + [guid]::NewGuid().ToString('N').Substring(0, 8))
    New-Item -ItemType Directory -Path $tmp | Out-Null
    $base = "https://github.com/$Repo/releases/download/$tag"
    $exe = Join-Path $tmp $exeName
    $yml = Join-Path $tmp 'latest.yml'

    Step 'Baixando {0}' $exeName
    Get-Download "$base/$exeName" $exe
    Get-Download "$base/latest.yml" $yml -Quiet

    Step 'Conferindo a integridade do instalador (sha512)'
    $want = Get-YmlSha512 $yml $exeName
    if (-not $want) { throw (T 'o latest.yml n\u00e3o lista o {0}; sem conferir, n\u00e3o instalo.' $exeName) }
    $got = Get-Sha512Base64 $exe
    if ($got -cne $want) {
      Remove-Item -LiteralPath $exe -Force -ErrorAction SilentlyContinue
      throw (T 'o sha512 do {0} n\u00e3o bate com o latest.yml. O arquivo foi apagado e nada foi instalado.' $exeName)
    }
    Ok 'sha512 confere com o latest.yml'

    if ($env:GHOSTCODE_DRY_RUN) {
      $keep = $true
      Ok 'GHOSTCODE_DRY_RUN: baixado e conferido em {0}, nada foi instalado.' $exe
      return
    }

    if (Get-Process -Name 'GhostCode Desktop' -ErrorAction SilentlyContinue) {
      Warn 'o GhostCode Desktop est\u00e1 aberto: o instalador vai fech\u00e1-lo para atualizar.'
    }
    Step 'Instalando (em sil\u00eancio, leva alguns segundos)'
    $p = Start-Process -FilePath $exe -ArgumentList '/S' -PassThru
    $null = $p.Handle   # guarda o handle para ler o ExitCode depois
    $p.WaitForExit()
    if ($p.ExitCode -ne 0) { throw (T 'o instalador terminou com o c\u00f3digo {0}.' $($p.ExitCode)) }
    Ok 'GhostCode Desktop instalado'

    $app = Find-InstalledExe
    if ($app) {
      Step 'Abrindo o GhostCode Desktop'
      Start-Process -FilePath $app
    } else {
      Warn 'instalado, mas n\u00e3o achei o execut\u00e1vel para abrir. Procure "GhostCode Desktop" no menu Iniciar.'
    }
    Write-Host ''
  } catch {
    Write-Host ''
    Write-Host ' erro: ' -ForegroundColor Red -NoNewline
    Write-Host $_.Exception.Message
    Write-Host ''
    if ($AsFile) { exit 1 }
  } finally {
    [System.Net.ServicePointManager]::SecurityProtocol = $oldProtocol
    if ($tmp -and -not $keep -and (Test-Path -LiteralPath $tmp)) {
      Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue
    }
  }
} ($MyInvocation.MyCommand.CommandType -eq 'ExternalScript')
