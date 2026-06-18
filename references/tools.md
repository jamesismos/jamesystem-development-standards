# Tools References

## Tier S+

### Seance

Status: Validated
Categoria: Context Engineering / Memoria
URL: https://github.com/no1msd/seance

Principios impactados:
- Context Before Action
- Contexto Correto > Prompt Gigante
- Memoria Operacional

Dominios impactados:
- Context Engineering
- Memory Systems
- Long-term Projects
- AI Governance

Patterns impactados:
- Context Loading
- Context Prioritization
- Context Compression
- Context Retrieval
- Context Validation

Resumo:
Reforca que o verdadeiro ativo nao e o modelo, mas o contexto organizado que alimenta o modelo. Uma skill de Context Engineering que prioriza contexto sobre prompts gigantes.

---

## Tier S

### mini-swe-agent

Status: Validated
Categoria: Agent de Software
URL: https://github.com/SWE-agent/mini-swe-agent
Stars: 5k | Lang: Python | License: MIT

Principios impactados:
- Automacao de Engenharia
- Issue-to-Patch
- Test-Driven Repair

Dominios impactados:
- Software Maintenance
- Bug Fixing
- Code Review

Patterns impactados:
- Issue Reproduction
- Patch Validation
- Test Suite Feedback

Resumo:
"O agente de 100 linhas que resolve issues do GitHub." Minimalista, sem ferramentas alem de bash, scores >74% no SWE-bench verified. Construido por Princeton & Stanford. Suporta local, docker/podman, singularity, todos os models via litellm. Filosofia: colocar o modelo (nao o scaffold) no centro da atencao.

---

### FlightGear

Status: Validated
Categoria: Simulacao / Open Source
URL: https://github.com/FlightGear/flightgear
Stars: 754 | Lang: C++ | License: GPL-2.0

Principios impactados:
- Simulacao como Verificacao
- Open Source Longevidade
- Modelagem Fisica

Dominios impactados:
- Simulation
- Physics Modeling
- Open Source Sustainability

Patterns impactados:
- Discrete Event Simulation
- Physics Engine
- Community Governance

Resumo:
Simulador de voo open source mantido ha 25+ anos por voluntarios. Usado por 40+ universidades, NASA e DARPA. Multiplataforma (Windows, macOS, Linux), cenario global, multiplayer online. Prova que comunidade + visao clara superam recursos comerciais.

---

## Tier A

### Proteus

Status: Validated
Categoria: Security / Threat Modeling
URL: https://github.com/rafabd1/Proteus
Stars: ~500 | Lang: JavaScript | License: MIT

Principios impactados:
- DevSecOps Pragmático
- Análise de Vulnerabilidade Contínua
- Modelagem Local baseada em Evidências

Dominios impactados:
- Application Security (AppSec)
- Threat Modeling
- Agent Tooling / Claude Code Plugins

Patterns impactados:
- Vulnerability Scanning
- Attack Path Simulation
- SQLite persistence (`node:sqlite`)

Resumo:
Plugin especializado de segurança de código aberto projetado para estender os recursos do Claude Code e do Codex. Ele atua como um runtime local para a descoberta estruturada e contínua de superfícies de ataque, injeções de código e modelagem de ameaças usando o SQLite nativo do Node.js 24+ para guardar histórico persistente sem vazar dados para nuvens públicas.

Manual / Como usar:
1. **Adicionar como Plugin no Claude Code**:
   Execute no terminal do Claude Code:
   ```bash
   /plugin marketplace add rafabd1/Proteus
   ```
2. **Iniciar Modelagem de Ameaça Local**:
   Proteus usa `node:sqlite` para armazenar o mapa de vulnerabilidades. Peça ao agente de IA:
   > "Use a ferramenta Proteus para varrer as rotas HTTP e endpoints do controller procurando potenciais pontos de SQL Injection ou falhas de Broken Object Level Authorization (BOLA)."
   A IA gerará um grafo de ameaças persistido localmente em `.proteus.db` para acompanhar vulnerabilidades já mitigadas ou persistentes em novos commits.

---

### Prism Desktop

Status: Validated
Categoria: Desktop / Cross-Platform
URL: https://github.com/lasselian/prism-desktop

Resumo:
Framework desktop que busca conciliar performance nativa com desenvolvimento moderno.

---

## Tier B

### OpenCut

Status: Validated
Categoria: Video / Editacao
URL: https://github.com/OpenCut-app/OpenCut

Resumo:
Editor de video open source que explora automacao e versionamento de conteudo visual.

---

### Open Mock

Status: Validated
Categoria: UX / Visual Mockups
URL: https://open-mock.vercel.app
Custo: 🟢 Free

Resumo:
Ao contrário de simuladores de código (como servidores HTTP mockados), o **Open Mock** é um **gerador visual de capturas de tela/mockups de chat** para apresentações, landing pages e validação rápida de UX de integrações. Suporta gerar imagens e layouts fiéis para 49 tipos diferentes de aplicativos populares de comunicação (Slack, WhatsApp, Tweets, e-mails, Discord, Teams, Telegram, etc.).

Manual / Como usar:
1. **Acessibilidade de Design**: Acesse `https://open-mock.vercel.app` para criar layouts visuais realistas.
2. **Geração de mockups de notificação**: Muito útil para gerar assets que simulam o envio de mensagens de alerta do sistema (ex: "Deploy finalizado no Slack" ou "Fatura enviada via e-mail") em apresentações de design para clientes da JAMESYSTEM sem expor conversas reais.
3. **Substituição de PNGs estáticos**: Evita a necessidade de abrir programas de edição gráfica pesados (Figma/Photoshop) para demonstrar como notificações enviadas pelas APIs da JAMESYSTEM aparecerão na tela do usuário.

---

### Claude Skills Collection

Status: Validated
Categoria: IA / Prompts & Skills
URL: https://github.com/abubakarsiddik31/claude-skills-collection
Custo: 🟢 Free

Principios impactados:
- Modularidade de Agentes
- Redução do Consumo de Tokens (Context Compression)
- Test-Driven Prompting

Dominios impactados:
- AI Agent Engineering
- Claude Code Customization
- Prompt Architecture

Patterns impactados:
- Progressive Disclosure
- System Instruction Injection
- Socratic Requirements Interview

Resumo:
Um catálogo abrangente que reúne **204 skills organizadas em 13 categorias** para especializar o comportamento do Claude e do Claude Code. As skills funcionam como plugins de contexto injetando diretrizes, loops de raciocínio lógico estruturados (como TDD e depuração disciplinada) e anti-patterns de escrita a serem evitados.

Manual / Como usar:
1. **Instalando uma Skill localmente**:
   Copie a estrutura do arquivo de skill de interesse para o diretório `.agents/skills/` do seu projeto. Por exemplo, para usar a skill `grill-me` (que questiona as premissas de um plano antes de executá-lo):
   Crie `.agents/skills/grill-me/SKILL.md` contendo as regras estruturadas de entrevista do catálogo. O Claude carregará essas instruções automaticamente ao ser inicializado no workspace.
2. **Exemplos de Skills de Alto Impacto para uso diário**:
   - `grill-me`: Força a IA a realizar uma entrevista socrática com o desenvolvedor para alinhar designs de arquitetura.
   - `caveman`: Instrui a IA a responder de forma ultra-comprimida e telegráfica, ideal para economizar até 60% de tokens de saída em depurações longas.
   - `handoff`: Gera resumos comprimidos de contexto para que a próxima sessão da IA retome exatamente do ponto em que a anterior parou, sem perda de histórico relevante.
   - `diagnose`: Conduz um loop lógico disciplinado de causa-raiz para bugs complexos (reproduzir -> hipótese -> instrumentar -> corrigir -> teste de regressão).

---

## Radar

### Novas ferramentas de agentes especializados
### Ferramentas de simulacao e validacao
