#!/usr/bin/env bash
# GhostCode Desktop: instalador de uma linha para Linux (x86_64)
#
#   curl -fsSL https://k19x.github.io/ghostcode-releases/install.sh | bash
#
# Pega a versão mais recente em github.com/k19x/ghostcode-releases e confere o sha512 do pacote
# contra o latest-linux.yml da própria versão. Se o latest-linux.yml não listar o arquivo, confere
# o sha256 que o GitHub calcula para cada asset da release.
#   - Com apt/dpkg (Debian, Ubuntu, Mint, Kali...): instala o .deb com `sudo apt install`.
#   - Nas outras distribuições: AppImage em ~/.local/bin/ghostcode, com atalho no menu.
#
# Variáveis opcionais:
#   GHOSTCODE_FORMAT=appimage   usa o AppImage mesmo com apt
#   GHOSTCODE_DRY_RUN=1         só baixa e confere, sem instalar nada
#
# Tudo fica dentro de main(), chamada só na última linha: se o download do script
# parar no meio, o bash não executa nada pela metade.

set -euo pipefail

REPO="k19x/ghostcode-releases"
API_URL="https://api.github.com/repos/${REPO}/releases/latest"
RELEASES_URL="https://github.com/${REPO}/releases"

if [ -t 2 ] && [ -z "${NO_COLOR:-}" ]; then
  C_OK=$'\033[32m'; C_ERR=$'\033[31m'; C_WARN=$'\033[33m'; C_DIM=$'\033[2m'; C_B=$'\033[1m'; C_0=$'\033[0m'
else
  C_OK=''; C_ERR=''; C_WARN=''; C_DIM=''; C_B=''; C_0=''
fi

step() { printf '%s==>%s %s\n' "$C_B" "$C_0" "$*" >&2; }
ok()   { printf '%s ok%s %s\n' "$C_OK" "$C_0" "$*" >&2; }
warn() { printf '%s !!%s %s\n' "$C_WARN" "$C_0" "$*" >&2; }
die()  { printf '%s erro:%s %s\n' "$C_ERR" "$C_0" "$*" >&2; exit 1; }

# Banner: o Ghost, mascote padrão do app (o logo com o prompt ">_" nos olhos), em pixel art 16×16.
# '#' corpo, 'w' branco, '.' transparente. Cada linha do terminal mostra duas linhas da grade com
# meio-bloco (o de cima na cor da letra, o de baixo na cor do fundo). Truecolor quando o terminal
# anuncia, senão 256 cores. Sem terminal, sem cor ou sem UTF-8, fica só o título.
banner() {
  local title="GhostCode Desktop" sub="instalador para Linux"
  local locale="${LC_ALL:-${LC_CTYPE:-${LANG:-}}}"
  if [ -z "$C_0" ] || [ "${TERM:-dumb}" = dumb ] || ! [[ "$locale" =~ [Uu][Tt][Ff]-?8 ]]; then
    printf '\n%s%s%s %s· %s%s\n\n' "$C_B" "$title" "$C_0" "$C_DIM" "$sub" "$C_0" >&2
    return 0
  fi
  local art=(
    '......####......'
    '....########....'
    '...##########...'
    '..############..'
    '.##############.'
    '.##############.'
    '.###w##########.'
    '.####w#########.'
    '.#####w########.'
    '.####w#########.'
    '.###w###wwww###.'
    '.##############.'
    '.##############.'
    '.##############.'
    '.####..##..####.'
    '.###...##...###.'
  )
  local body white
  if [[ "${COLORTERM:-}" == *truecolor* || "${COLORTERM:-}" == *24bit* ]]; then
    body='2;229;72;77'; white='2;255;255;255'
  else
    body='5;167'; white='5;231'
  fi
  local side=('' '' '' "${C_B}${title}${C_0}" "${C_DIM}${sub}${C_0}" '' '' '')
  local r c t b line top bottom
  printf '\n' >&2
  for ((r = 0; r < ${#art[@]} / 2; r++)); do
    top="${art[2 * r]}"; bottom="${art[2 * r + 1]}"; line='  '
    for ((c = 0; c < ${#top}; c++)); do
      case "${top:c:1}" in '#') t="$body" ;; w) t="$white" ;; *) t='' ;; esac
      case "${bottom:c:1}" in '#') b="$body" ;; w) b="$white" ;; *) b='' ;; esac
      if [ -n "$t" ] && [ "$t" = "$b" ]; then line+=$'\033[38;'"${t}m█"
      elif [ -n "$t" ] && [ -n "$b" ]; then line+=$'\033[38;'"${t};48;${b}m▀"
      elif [ -n "$t" ]; then line+=$'\033[38;'"${t}m▀"
      elif [ -n "$b" ]; then line+=$'\033[38;'"${b}m▄"
      else line+=' '
      fi
      line+="$C_0"
    done
    printf '%s    %s\n' "$line" "${side[r]}" >&2
  done
  printf '\n' >&2
}

need() { command -v "$1" >/dev/null 2>&1 || die "preciso do '$1' instalado para continuar."; }

# Só HTTPS, inclusive nos redirecionamentos (o GitHub manda o download para outro host).
fetch() { # fetch URL [arquivo]
  local args=(-fL --proto '=https' --proto-redir '=https' --tlsv1.2 --retry 3 --connect-timeout 20
              -H 'User-Agent: ghostcode-install')
  if [ $# -ge 2 ]; then
    if [ -t 2 ]; then args+=(--progress-bar); else args+=(-sS); fi
    curl "${args[@]}" -o "$2" "$1"
  else
    curl "${args[@]}" -sS "$1"
  fi
}

# Pares "chave": "valor" do JSON, um por linha e na ordem (funciona com JSON identado ou não).
json_pairs() { { grep -o '"[a-z_]*": *"[^"]*"' || true; } | sed 's/^"\([a-z_]*\)": *"\(.*\)"$/\1=\2/'; }

# sha512 (base64) de um arquivo no latest-linux.yml: o da entrada "- url: <arquivo>" ou, sem ela,
# o do "path:" do topo. Imprime vazio se o arquivo não estiver no yml.
yml_sha512() { # yml_sha512 latest-linux.yml nome-do-arquivo
  awk -v want="$2" '
    function val(line) { sub(/^[^:]*:[ \t]*/, "", line); gsub(/["\047\r]/, "", line); sub(/[ \t]+$/, "", line); return line }
    /^[ \t]*-[ \t]*url:/  { cur = val($0); next }
    /^[ \t]+sha512:/      { if (cur == want && !found) { print val($0); found = 1 } next }
    /^path:/              { top = val($0); next }
    /^sha512:/            { topsha = val($0); next }
    END { if (!found && top == want && topsha != "") print topsha }
  ' "$1"
}

b64_to_hex() { printf '%s' "$1" | base64 -d | od -An -vtx1 | tr -d ' \n'; }

check_sha512() { # check_sha512 arquivo sha512-base64
  local want got
  want="$(b64_to_hex "$2")" || return 1
  got="$(sha512sum "$1" | cut -d' ' -f1)"
  [ -n "$want" ] && [ "$want" = "$got" ]
}

as_root() { if [ "$(id -u)" -eq 0 ]; then "$@"; else sudo "$@"; fi; }

install_deb() { # install_deb arquivo.deb
  local deb="$1"
  if [ "$(id -u)" -ne 0 ] && ! command -v sudo >/dev/null 2>&1; then
    die "o .deb precisa de root, e não achei o sudo. Rode como root ou use GHOSTCODE_FORMAT=appimage."
  fi
  # o apt instala como _apt: deixa a pasta e o .deb legíveis para ele não reclamar
  chmod 755 "$(dirname "$deb")"; chmod 644 "$deb"
  step "Instalando o .deb (o sudo pode pedir a sua senha)"
  # o script chega pelo stdin (curl | bash): a confirmação do apt vem do terminal
  if { : </dev/tty; } 2>/dev/null; then
    as_root apt install "$deb" </dev/tty
  else
    as_root apt install -y "$deb"
  fi
  ok "GhostCode Desktop instalado. Abra pelo menu de aplicativos ou com: ghostcode-desktop"
}

install_appimage() { # install_appimage arquivo.AppImage pasta-temporária
  local src="$1" tmp="$2"
  local bin_dir="$HOME/.local/bin" app_dir="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
  local icon_root="${XDG_DATA_HOME:-$HOME/.local/share}/icons/hicolor"
  local icon_dir="$icon_root/512x512/apps"
  local dest="$bin_dir/ghostcode" icon="ghostcode"

  step "Instalando o AppImage em $dest"
  mkdir -p "$bin_dir" "$app_dir"
  install -m 755 "$src" "$dest.novo"
  mv -f "$dest.novo" "$dest"

  # ícone: o próprio AppImage sabe se extrair (não precisa de FUSE). O .png da raiz é só um link para
  # usr/share/icons, então extrai de lá. É um extra: se não der, fica o ícone genérico.
  local png=""
  if (cd "$tmp" && "$dest" --appimage-extract 'usr/share/icons/*' >/dev/null 2>&1); then
    png="$(find "$tmp/squashfs-root/usr/share/icons" -type f -path '*/apps/*.png' 2>/dev/null | sort -V | tail -n1 || true)"
  fi
  if [ -n "$png" ]; then
    local size; size="$(basename "$(dirname "$(dirname "$png")")")"   # hicolor/<tamanho>/apps/x.png
    case "$size" in [0-9]*x[0-9]*) icon_dir="$icon_root/$size/apps" ;; *) ;; esac
    mkdir -p "$icon_dir" && cp -f "$png" "$icon_dir/ghostcode.png" || true
  fi

  cat >"$app_dir/ghostcode.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=GhostCode Desktop
Comment=Agente de código com chat, editor, terminal e navegador
Exec="$dest" %U
Icon=$icon
Terminal=false
Categories=Development;
EOF
  if command -v update-desktop-database >/dev/null 2>&1; then update-desktop-database "$app_dir" >/dev/null 2>&1 || true; fi

  ok "GhostCode Desktop instalado. Abra pelo menu de aplicativos ou com: ghostcode"
  case ":$PATH:" in
    *":$bin_dir:"*) ;;
    *) warn "$bin_dir não está no PATH. Para abrir pelo terminal: $dest" ;;
  esac
  if command -v ldconfig >/dev/null 2>&1 && ! ldconfig -p 2>/dev/null | grep -q 'libfuse\.so\.2'; then
    warn "o AppImage precisa da libfuse2 (no Fedora: fuse-libs; no Arch: fuse2). Sem ela, rode com APPIMAGE_EXTRACT_AND_RUN=1 ghostcode"
  fi
}

main() {
  banner

  [ "$(uname -s)" = "Linux" ] || die "este instalador é para Linux. No Windows, use o install.ps1 (veja $RELEASES_URL)."
  local arch; arch="$(uname -m)"
  [ "$arch" = "x86_64" ] || die "o GhostCode Desktop para Linux só existe para x86_64 (esta máquina é $arch)."
  need curl; need sha512sum; need sha256sum; need base64; need od; need awk; need mktemp

  local format="${GHOSTCODE_FORMAT:-}"
  if [ -z "$format" ]; then
    if command -v apt >/dev/null 2>&1 && command -v dpkg >/dev/null 2>&1 \
       && [ "$(dpkg --print-architecture 2>/dev/null)" = "amd64" ]; then
      format=deb
    else
      format=appimage
    fi
  fi
  case "$format" in deb|appimage) ;; *) die "GHOSTCODE_FORMAT deve ser deb ou appimage (veio '$format')." ;; esac

  step "Procurando a versão mais recente"
  local release
  release="$(fetch "$API_URL")" || die "não consegui falar com a API do GitHub (sem internet ou limite de acessos). Tente de novo em alguns minutos ou baixe em $RELEASES_URL"
  local pairs tag
  pairs="$(printf '%s' "$release" | json_pairs)"
  tag="$(printf '%s\n' "$pairs" | sed -n 's/^tag_name=//p' | head -n1)"
  [ -n "$tag" ] || die "a resposta da API do GitHub não tem a versão (tag_name)."
  local version="${tag#v}"
  ok "versão $version"

  local file
  if [ "$format" = deb ]; then file="GhostCode-Desktop-${version}-amd64.deb"
  else file="GhostCode-Desktop-${version}-x86_64.AppImage"; fi

  # nomes dos assets e o digest de cada um (o GitHub põe "name" antes de "digest" em cada asset).
  # grep com <<< e não com pipe: o grep -q sai cedo e, com pipefail, o pipe daria falso negativo.
  local names digests
  names="$(printf '%s\n' "$pairs" | sed -n 's/^name=//p')"
  digests="$(printf '%s\n' "$pairs" | awk -F= '$1=="name"{n=substr($0,6)} $1=="digest"{print n "\t" substr($0,8)}')"
  if ! grep -qxF "$file" <<<"$names"; then
    if ! grep -qE '\.(deb|AppImage)$' <<<"$names"; then
      die "a versão $version não tem pacote para Linux (.deb/AppImage); os pacotes Linux começam na 1.42.2. Acompanhe em $RELEASES_URL"
    fi
    die "a versão $version não tem o $file. Veja os arquivos em $RELEASES_URL/tag/$tag"
  fi

  local tmp
  tmp="$(mktemp -d "${TMPDIR:-/tmp}/ghostcode-install.XXXXXX")"
  # shellcheck disable=SC2064  # a pasta é fixa a partir daqui: expandir já é o que se quer
  [ -n "${GHOSTCODE_DRY_RUN:-}" ] || trap "rm -rf '$tmp'" EXIT

  local base="https://github.com/${REPO}/releases/download/${tag}"
  step "Baixando $file"
  fetch "$base/$file" "$tmp/$file" || die "o download do $file falhou."

  step "Conferindo a integridade do arquivo"
  local sha512="" sha256=""
  if grep -qxF latest-linux.yml <<<"$names" \
     && fetch "$base/latest-linux.yml" "$tmp/latest-linux.yml" 2>/dev/null; then
    sha512="$(yml_sha512 "$tmp/latest-linux.yml" "$file")"
  fi
  if [ -n "$sha512" ]; then
    check_sha512 "$tmp/$file" "$sha512" \
      || { rm -f "$tmp/$file"; die "o sha512 do $file não bate com o latest-linux.yml. O arquivo foi apagado e nada foi instalado."; }
    ok "sha512 confere com o latest-linux.yml"
  else
    sha256="$(printf '%s\n' "$digests" | awk -F'\t' -v f="$file" '$1==f{print $2; exit}')"
    sha256="${sha256#sha256:}"
    [ -n "$sha256" ] || die "não achei o hash do $file no latest-linux.yml nem na release; sem conferir, não instalo."
    [ "$(sha256sum "$tmp/$file" | cut -d' ' -f1)" = "$sha256" ] \
      || { rm -f "$tmp/$file"; die "o sha256 do $file não bate com o da release. O arquivo foi apagado e nada foi instalado."; }
    ok "sha256 confere com o da release (o latest-linux.yml não lista o $file)"
  fi

  if [ -n "${GHOSTCODE_DRY_RUN:-}" ]; then
    ok "GHOSTCODE_DRY_RUN: baixado e conferido em $tmp/$file, nada foi instalado."
    return 0
  fi

  if [ "$format" = deb ]; then install_deb "$tmp/$file"; else install_appimage "$tmp/$file" "$tmp"; fi
}

main "$@"
