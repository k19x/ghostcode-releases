<p align="center">
  <img src="docs/banner.svg" alt="GhostCode Desktop: agente de código para modelos locais e na nuvem" width="100%">
</p>

<p align="center">
  <a href="https://github.com/k19x/ghostcode-releases/releases"><img alt="Versão" src="https://img.shields.io/github/v/release/k19x/ghostcode-releases?label=vers%C3%A3o&color=e5484d"></a>
  <a href="https://github.com/k19x/ghostcode-releases/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/k19x/ghostcode-releases/total?label=downloads&color=374151"></a>
  <img alt="Windows e Linux" src="https://img.shields.io/badge/plataforma-Windows%20%7C%20Linux-374151">
  <img alt="Modelos locais e na nuvem" src="https://img.shields.io/badge/modelos-locais%20e%20na%20nuvem-8e6cf0">
  <img alt="MCP" src="https://img.shields.io/badge/MCP-cliente%20%2B%20servidor-1c9aa8">
  <img alt="Electron, React e Python" src="https://img.shields.io/badge/Electron%20%C2%B7%20React%20%C2%B7%20Python-2f9e44">
</p>

<p align="center">
  O <b>GhostCode Desktop</b> é um agente de engenharia de software com interface própria. Ele lê, edita e
  executa código no seu projeto, mostra cada passo enquanto trabalha e funciona com <b>modelos locais</b>
  (llama.cpp, Ollama, LM Studio, vLLM) tão bem quanto com <b>APIs na nuvem</b>. O modo <b>Auto</b> escolhe
  sozinho um modelo grátis que esteja respondendo, e o agente também controla o seu <b>celular Android</b> pareado.
  Ele tem nome, personalidade e <b>memória entre conversas</b>, as mesmas no app e no celular.
</p>

<p align="center">
  <a href="#novidades">Novidades</a> ·
  <a href="#download">Download</a> ·
  <a href="#telas">Telas</a> ·
  <a href="#funcionalidades">Funcionalidades</a> ·
  <a href="#ferramentas-do-agente">Ferramentas</a> ·
  <a href="#modelos-e-provedores">Modelos</a> ·
  <a href="#atualizações">Atualizações</a>
</p>

---

<p align="center">
  <img src="docs/screenshots/chat.png" alt="O agente acha um bug de data, edita o arquivo, roda os testes e mostra o diff no painel de código" width="100%">
  <br><sub>O agente acha o bug, edita o arquivo, roda os testes e mostra o diff no painel de código.</sub>
</p>

## Novidades

### 3.12.0

- **Memória entre conversas (MEMORY.md).** O agente guarda o que vale lembrar (preferências, contexto técnico,
  projetos, decisões, lições) em `~/.ghostcode/MEMORY.md`, pela ferramenta `Memory`. Acréscimos simples entram
  sozinhos; corrigir, apagar, algo que contradiz o que já existe e dado sensível pedem a sua aprovação. Senhas,
  chaves, tokens e cartões são recusados, aprovados ou não.
- **Personalidade (SOUL.md).** Um arquivo diz quem o agente é e como trabalha: identidade, estilo, princípios e
  limites. Vem com um modelo em português e pode ser editado à mão. Nada escrito nele passa por cima das regras e
  das permissões do app.
- **Configurações → Identidade e Memória.** Edite o SOUL com visualização e veja as lembranças por seção, com
  busca, edição, exportar e apagar tudo. O que muda numa janela aparece nas outras e no celular.
- **O agente se apresenta e ganha um nome.** Na primeira vez, ele diz o que sabe fazer e pergunta como quer
  chamá-lo. Para trocar, use **Configurações → Agente**.
- **GhostChat no PC.** O botão **Chat** no cabeçalho conversa com os celulares que usam o GhostChat, cifrado de
  ponta a ponta, com aviso do Windows e contador de não lidas. O PC também repassa as mensagens entre celulares
  longe um do outro.
- **Conexão com o celular cifrada de ponta a ponta** (X25519 + XSalsa20-Poly1305), com a chave do PC no QR. Se o
  IP do PC muda, o celular o reencontra sozinho na rede de casa.
- **O agente conversa com os mascotes dos celulares** (`MascotChat`) e tira **print da tela do PC**
  (`DesktopScreenshot`), com todos os monitores.
- Prints e imagens maiores no chat, com zoom, e modelos pequenos que escrevem a ferramenta como texto (JSON) agora
  têm a ferramenta executada de verdade.

### 2.13.0

- **A resposta aparece enquanto o modelo escreve.** O texto sai em tempo real, pedaço por pedaço, em vez de
  surgir inteiro no fim de cada passo.
- **Raciocínio visível.** Modelos que pensam antes de responder (Qwen, Nemotron…) mostram o raciocínio num bloco
  **Raciocínio** acima da resposta: aberto enquanto o modelo pensa, recolhido quando a resposta começa.
- **Fórmulas LaTeX** nas respostas, com KaTeX (`$$…$$`, `\[…\]`, `$…$` e `\(…\)`). Valores como "R$ 10" e código
  continuam texto.
- **Tabelas novas:** do tamanho do conteúdo, com cantos arredondados, cabeçalho destacado e alinhamento por coluna.
- **Seletor de modelo no fim da barra lateral**, acima de "Servidor". Com a barra recolhida, ele volta ao topo.
- Fundo do chat limpo, sem o fantasma animado.

As notas completas de cada versão ficam na página de [Releases](https://github.com/k19x/ghostcode-releases/releases).

## Download

Baixe o instalador na página de [**Releases**](https://github.com/k19x/ghostcode-releases/releases) ou instale com
uma linha:

```powershell
# Windows (PowerShell)
irm https://k19x.github.io/ghostcode-releases/install.ps1 | iex
```

```bash
# Linux (.deb ou AppImage, conforme a distribuição; confere o sha512 do arquivo)
curl -fsSL https://k19x.github.io/ghostcode-releases/install.sh | bash
```

| Sistema | Arquivo | Como instalar |
|---|---|---|
| **Windows 10/11** (64 bits) | `GhostCode-Desktop-Setup-<versão>.exe` | Execute o instalador e escolha a pasta |
| **Linux** (Debian, Ubuntu e derivados) | `GhostCode-Desktop-<versão>-amd64.deb` | `sudo apt install ./GhostCode-Desktop-<versão>-amd64.deb` |
| **Linux** (qualquer distribuição) | `GhostCode-Desktop-<versão>-x86_64.AppImage` | `chmod +x` no arquivo e execute |

- **Tudo incluído.** O instalador traz o próprio Python e as dependências do agente: não é preciso instalar
  nada antes.
- **Windows SmartScreen.** O instalador ainda não é assinado digitalmente, então o Windows pode avisar na
  primeira execução. Clique em **Mais informações → Executar assim mesmo**.
- **Inicia com o Windows,** escondido na bandeja. Para mudar, use **Configurações → Sistema → Iniciar com o
  Windows**; ali também se escolhe o que o **×** da janela faz (esconder na bandeja ou sair).
- **Depois de instalado,** o app se atualiza sozinho (veja [Atualizações](#atualizações)).
- **No celular:** o app Android **Ghost Bot** fica em [**ghostbot-releases**](https://github.com/k19x/ghostbot-releases).
  Baixe o APK lá e pareie com o PC em **Configurações → Celular → Mostrar código**.

## Telas

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/modelos.png" alt="Seletor de modelos no fim da barra lateral, com busca, etiquetas de grátis e contexto e a nota média de cada modelo"></td>
    <td width="50%"><img src="docs/screenshots/apis.png" alt="Configurações, seção Modelos e APIs, com três APIs no ar e o formulário da NVIDIA"></td>
  </tr>
  <tr>
    <td><sub><b>Seletor de modelos.</b> No fim da barra lateral, com busca, modelos agrupados por API, etiquetas de grátis e contexto e a nota média de cada modelo.</sub></td>
    <td><sub><b>Várias APIs.</b> Cada uma mostra se está no ar e quantos modelos tem, com o custo no Auto e o botão Testar conexão.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/mascotes.png" alt="Configurações, seção Aparência, com o tema, o tamanho do texto e os nove mascotes"></td>
    <td><img src="docs/screenshots/chat-claro.png" alt="O app no tema claro com o mascote Magisk, uma fórmula em LaTeX e uma tabela"></td>
  </tr>
  <tr>
    <td><sub><b>Aparência.</b> Tema, tamanho do texto e os mascotes em pixel art. Cada um muda o nome, a cor de destaque e o ícone do app.</sub></td>
    <td><sub><b>Tema claro, escuro ou do sistema.</b> Aqui com o mascote Magisk, o raciocínio do modelo recolhido e uma fórmula em LaTeX.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/identidade.png" alt="Configurações, seção Identidade e Memória, com o SOUL.md visualizado"></td>
    <td><img src="docs/screenshots/memoria.png" alt="Configurações, seção Identidade e Memória, com as lembranças do MEMORY.md por seção"></td>
  </tr>
  <tr>
    <td><sub><b>Personalidade (SOUL.md).</b> Quem o agente é e como trabalha, com editor e visualização. As regras do app continuam valendo acima dele.</sub></td>
    <td><sub><b>Memória (MEMORY.md).</b> O que o agente lembra entre as conversas, por seção, com busca, edição e as chaves de usar e guardar sozinho.</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/dividido.png" alt="Duas conversas lado a lado, cada uma com o próprio agente"></td>
  </tr>
  <tr>
    <td colspan="2"><sub><b>Chat dividido.</b> Duas conversas lado a lado, cada uma com o próprio agente, histórico e modelo.</sub></td>
  </tr>
</table>

## Funcionalidades

### Agente

- **Trabalha até terminar.** Lê, cria e edita arquivos, roda comandos (também em segundo plano), busca na web e
  mantém uma lista de tarefas, num loop que só para quando a tarefa acaba. O **Parar** interrompe também o
  comando em andamento.
- **Mostra cada passo.** Cada ferramenta vira um card com a entrada, a saída e o tempo. Edições abrem o diff no
  painel de código, e a resposta aparece enquanto o modelo escreve, com o raciocínio à parte.
- **Subagentes em paralelo.** A ferramenta `Task` delega partes da tarefa, inclusive para outro modelo salvo,
  com escrita isolada por arquivo. Um painel acompanha cada subagente ao vivo.
- **`@` no chat** chama uma API salva ou um papel definido em `agents/*.md`, menciona arquivos do projeto e manda
  pedidos ao celular pareado (`@aparelho`).
- **Contexto sob controle.** Poda resultados antigos a 60% da janela e compacta a conversa a 80%, sem
  interromper. O medidor no rodapé mostra quanto da janela está em uso.
- **Voltar atrás.** `/rewind` (ou Esc Esc) volta a conversa e os arquivos para antes de um turno.
- **Nome, personalidade e memória.** O agente tem um nome que você escolhe, segue o `SOUL.md` e lembra entre
  conversas pelo `MEMORY.md`. A memória entra no prompt como dado, não como ordem, e só o essencial vai sempre;
  o resto entra quando tem a ver com o pedido.

### Interface

- **Tela inicial** com o projeto aberto (linguagem, branch, arquivos alterados), pastas recentes e sugestões
  para começar.
- **Abas e chat dividido.** Várias conversas ao mesmo tempo, cada uma com agente, modelo e modo próprios. O menu
  **⋯** da aba exporta a conversa, divide a tela ou fecha a aba.
- **Barra lateral** com as conversas por dia, prévia da última resposta, busca, filtros **Todas / PC / Celular /
  Tarefas**, o explorador de arquivos, o painel do Git e o seletor de modelo no rodapé.
- **Respostas ricas:** Markdown, tabelas, fórmulas LaTeX, diagramas Mermaid e blocos de código.
- **Painel de código** com editor Monaco, diff, visualização de Markdown, HTML, SVG, imagens e diagramas
  Mermaid, e o botão ▶ para rodar o arquivo numa sandbox Docker.
- **Terminal integrado** (embaixo ou ao lado do chat) e **`!comando`** no chat para rodar algo direto no shell
  do projeto.
- **Navegador integrado** que o próprio agente controla: navegar, clicar, digitar, ler a página, ver o console
  e a rede e tirar prints.
- **Fila de mensagens.** O que você escreve com o agente trabalhando entra na fila; **Ctrl+Enter** manda no
  meio do turno. O chip na caixa de mensagem mostra o modo de permissão em uso.
- **Anexos.** Arraste, cole ou escolha arquivos e imagens. Quando o modelo não lê imagens, outra API salva
  descreve a imagem para ele.
- **Corretor ortográfico** em português, com sugestões no clique direito, e tamanho do texto do chat ajustável
  (12 a 16 px).

### Modelos e APIs

- **Várias APIs salvas**, cada uma com chave, modelo e custo. O seletor tem busca, separa os modelos por provedor
  e mostra nomes legíveis ("Claude Sonnet 4.6", "(grátis)").
- **Saúde de cada API.** Em **Configurações → Modelos e APIs**, cada uma mostra se está no ar e com quantos
  modelos, tem o botão **Testar conexão** e avisa quando o nome e a URL são de provedores diferentes. A chave
  salva aparece só com o final.
- **Modo Auto.** Escolhe sozinho o modelo grátis mais capaz que está respondendo (NVIDIA, os `:free` do
  OpenRouter e, por último, os servidores locais) e troca para o próximo se ele falhar, travar ou atingir o
  limite de uso. **Testar todos** confere a lista de uma vez, e dá para montar a sua própria.
- **Subagentes num modelo leve.** No Auto, as tarefas paralelas usam um modelo grátis rápido e a conversa
  fica com o mais capaz.
- **Failover.** Se a API em uso cair, o pedido continua na próxima que responder, e o chat avisa.
- **Notas dos modelos.** Estrelas e comentários em cada resposta, média no seletor e ranking em
  **Configurações → Notas**, para ver quais modelos respondem melhor.
- **Erros claros.** "OpenRouter: o provedor Nvidia está fora do ar ou sobrecarregado (HTTP 502)" no lugar do
  JSON cru da resposta. Modelos de lote (batch) aparecem com o aviso **lote · lento**.

### Celular Android

- **Pareamento por QR**, com o app Android [Ghost Bot](https://github.com/k19x/ghostbot-releases). O código só aparece com **Mostrar código** e some depois
  de 2 minutos. Em **Configurações → Celular**, você renomeia e remove aparelhos e vê o último sinal de cada um.
- **O agente controla o celular:** roda comandos (com root, se o aparelho tiver), lê a tela, toca e digita, abre
  apps e links, e usa lanterna, volume, notificações e voz.
- **`@aparelho` no chat:** `$` roda um comando no shell do celular, `#` roda como root e um pedido em texto vai
  ao agente. O ícone do celular conectado fica no topo.
- **Tarefas agendadas** criadas no celular rodam no PC por horário, por intervalo ou manualmente, e avisam só se
  der problema. Elas aparecem na barra lateral com o selo "tarefa", junto das conversas do Assistente do celular.
- **Conexão cifrada de ponta a ponta.** A chave do PC vai no QR, e um aparelho que se passe pelo PC não recebe
  o código de acesso. Se o IP do PC mudar, o celular o acha de novo na rede de casa.
- **Mascotes que conversam.** O agente do PC fala com o mascote de cada celular (`MascotChat`), e os mascotes
  falam entre si. Comando pedido por outro aparelho sempre espera a aprovação de quem está com o celular.
- **GhostChat no PC:** o botão **Chat** no cabeçalho conversa com o app GhostChat dos celulares, cifrado de ponta a
  ponta. As conversas e as chaves ficam só no PC.
- Passo a passo de **Wake-on-LAN** e **Tailscale** para alcançar o PC de fora de casa.

### Permissões e segurança

- **Modos de permissão:** normal (pergunta antes de editar ou executar), aceitar edições, **auto** (regras
  fixas mais um avaliador), plano (só investiga e propõe) e livre (para ambientes isolados). Dá para escolher o
  modo com que cada conversa começa e tocar um som quando o agente pede permissão.
- **Regras `allow/ask/deny`**, hooks antes e depois de cada ferramenta e checkpoints para desfazer edições.
- **Sandbox Docker** opcional para rodar código sem tocar no seu sistema.
- **Servidor local protegido.** O backend só aceita o app, a extensão e os celulares pareados, com token. O
  acesso pela rede vem desligado, e o app instalado roda com Content Security Policy.

### Personalização e integrações

- **Mascotes animados.** Nove fantasmas em pixel art (Ghost, Shell, Debug, Cache, Daemon, Null, Segfault, Su e
  Magisk) e alguns secretos para descobrir. Eles se mexem do seu jeito e **reagem** quando o agente conclui, erra
  ou pede permissão. Cada um muda o nome do app ("ShellCode", "DebugCode"…), a cor de destaque, o tom da barra
  lateral e o ícone na barra de tarefas, e os avisos do chat aparecem como fala do mascote.
- **Tema** escuro, claro ou do sistema.
- **MCP:** usa servidores MCP externos (inclusive o Playwright) e também funciona como servidor MCP para outros
  agentes.
- **Comandos personalizados e skills** (`/criar-skill`, `/importar-skills`), em `~/.ghostcode/` ou na pasta
  do projeto.
- **Extensão do Chrome** pareada, para o agente usar o seu navegador.

## Ferramentas do agente

| Ferramenta | O que faz | Pede permissão |
|---|---|:---:|
| `Read` | Lê arquivos com números de linha; imagens o modelo vê e o chat mostra | — |
| `Write` | Cria ou sobrescreve um arquivo, mostrando o diff | ✅ |
| `Edit` / `MultiEdit` | Troca trechos exatos de um arquivo; várias edições de uma vez, atômicas | ✅ |
| `Glob` / `Grep` | Acha arquivos por padrão e busca texto (regex) no conteúdo | — |
| `Bash` | Roda comandos com a saída ao vivo; também em segundo plano | ✅ |
| `BashOutput` / `KillShell` | Acompanha e encerra comandos em segundo plano | — |
| `WebSearch` / `WebFetch` | Pesquisa na web e lê páginas, sem chave de API | — |
| `TodoWrite` | Mantém a lista de tarefas que aparece embaixo do chat | — |
| `Task` | Delega uma subtarefa a um subagente, que pode usar outro modelo | conforme o uso |
| `Browser*` | Controla o navegador integrado: navegar, clicar, digitar, ler, console, rede e prints | conforme o modo |
| `AndroidShell` | Roda um comando no celular pareado, também como root | ✅ no celular |
| `AndroidScreen` | Lê os elementos da tela do celular ou tira um print | conforme o modo do celular |
| `AndroidInput` | Toca, desliza, digita e aperta botões (voltar, início…) no celular | conforme o modo do celular |
| `AndroidDevice` | Lista e abre apps, abre links, lanterna, volume, vibração, notificação, voz e bateria | conforme o modo do celular |
| `DesktopScreenshot` | Tira print da tela do PC, com todos os monitores | ✅ |
| `Memory` | Guarda, busca, corrige e apaga lembranças no `MEMORY.md` | só para mudar, apagar ou dado sensível |
| `MascotChat` | Conversa com o mascote dos celulares pareados e espera as respostas | no celular, se virar comando |
| `SemanticSearch` | Acha código pelo significado (opcional, com ChromaDB) | — |
| `Skill` | Carrega as instruções de uma skill instalada | — |
| `mcp__*` | Ferramentas dos servidores MCP configurados | ✅ |

## Modelos e provedores

Qualquer API compatível com OpenAI funciona. Os provedores abaixo já vêm prontos em **Configurações → Modelos e
APIs → Nova API**, com a URL e o link para criar a chave:

| | | |
|---|---|---|
| Claude (Anthropic) | ChatGPT (OpenAI) | Grok (xAI) |
| Gemini (Google) | OpenRouter | DeepSeek |
| Qwen (Alibaba Cloud) | Mistral | NVIDIA (NIM) |

**Servidores locais:** llama.cpp (`llama-server`), Ollama, LM Studio e vLLM. O GhostCode lê a janela de
contexto do próprio servidor e funciona com modelos pequenos, inclusive os que não têm *tool calling* nativo.

## Atualizações

O app instalado procura versões novas sozinho, baixa em segundo plano e avisa quando uma está pronta. Ela é
instalada na hora, pelo botão **Reiniciar e atualizar**, ou ao sair pelo **Sair** da bandeja. Para procurar
manualmente, use **Configurações → Sistema → Procurar agora**. As novidades de cada versão ficam na página de
[Releases](https://github.com/k19x/ghostcode-releases/releases).

## Privacidade

- As chaves de API ficam só no seu computador (`~/.ghostcode/`) e vão apenas para o provedor de cada uma.
- Com um modelo local, nada sai da sua máquina.
- A memória e a personalidade do agente (`MEMORY.md` e `SOUL.md`) ficam no seu PC. Um segredo colado à mão no
  `MEMORY.md` não vai ao modelo nem ao celular.
- A conexão entre o PC e o celular é cifrada de ponta a ponta.
- O app não coleta telemetria.

---

<p align="center">
  <sub>Feito por <b>Caique Pascoal</b>. Este repositório guarda só os instaladores e as atualizações; o
  código-fonte fica em um repositório privado.</sub>
</p>
