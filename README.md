# JAMESYSTEM Development Standards

**Site:** [jamesystem.vercel.app](https://jamesystem.vercel.app) · **English:** [jamesystem.vercel.app/en](https://jamesystem.vercel.app/en)

O site é público e este repositório é privado. Como as partes se ligam:

- `data/references.ts`: base completa, para uso interno.
- `lib/catalogo.ts`: decide o que aparece no site, junta repetidos e acerta os acentos. A lista `FORA` guarda o que não vai a público.
- `data/en.json`: textos em inglês, pelo mesmo `id`. Ferramenta nova sem tradução aparece em português até ganhar a sua linha aqui.
- `components/Catalogo.tsx`: a página, igual nos dois idiomas.

```bash
npm ci && npm run dev
```

Este repositorio e a base organizacional da JAMESYSTEM para desenvolvimento de software assistido por IA.

Ele nao existe para criar aplicacoes finais. **Este repositório é um professor, uma Wikipedia do James.** É um setup, um desktop, uma caixa de ferramentas com manual bruto e linguagem acessível. Ele existe para o James aprender, saber onde buscar respostas e para manter padroes, memoria, governanca, templates, agentes especializados e processos reutilizaveis para todos os projetos da JAMESYSTEM.

## Regras comuns de todos os projetos

`templates/REGRAS_COMUNS.md` junta o vídeo do Diolinux, o ERPCONTROLL e este standards: quem decide, análise de impacto,
Teste CONTROLL, testes, memória de decisões, segurança, fonte oficial, celular e issues.
Para aplicar ou atualizar em projetos: `scripts/atualizar-regras.sh ~/Projetos/<projeto> ...`
(atualiza só o bloco comum do `CLAUDE.md` e põe os modelos de issue que faltarem).

## Identidade Organizacional

JAMESYSTEM é o guarda-chuva oficial de produtos, serviços e experimentações liderado por **James Oliveira (Fundador)**, dividido em três frentes de atuação:

```txt
JAMES OLIVEIRA
(Fundador)

└── JAMESYSTEM
    │
    ├── Jamesystem Solutions (Serviços e Consultoria corporativa)
    │   ├── Suporte
    │   ├── Infraestrutura
    │   ├── Redes
    │   └── Consultoria
    │
    ├── Jamesystem Software (Produtos consolidados e SaaS comerciais)
    │   ├── CONTROLL ERP
    │   ├── Ponto Fácil
    │   └── Apps futuros para venda (sem modelo de doação)
    │
    └── Jamesystem Labs (Iniciativas experimentais e B2C livres)
                  "Respira..."
        ├── Tem Juros Abusivos
        ├── Calcular Minha Rescisão
        ├── Calcular Meu INSS
        └── Projetos experimentais
```

## Filosofia

A IA acelera produtividade, mas nao substitui entendimento de produto, decisao arquitetural, estrategia de negocio e validacao humana.

### Principios Fundamentais

Toda recomendacao deve priorizar:

1. Valor ao usuario
2. Simplicidade
3. Conversao
4. SEO
5. Acessibilidade
6. Seguranca
7. Manutencao
8. Escalabilidade
9. Monetizacao
10. Eficiencia operacional

### Utilidade > Elegancia Tecnica

Resolve problema real? Usa. Nao resolve? Nao usa.

Muitos devs odeiam WordPress. O mercado ama. Por que? Resolve problema real.

Aplicacao: nao escolher tecnologia pela aparencia ou complexidade. Escolher pelo valor entregue.

### Research Before Build

Regra: antes de desenvolver uma solucao relevante:

1. Pesquisar referencias existentes.
2. Pesquisar projetos open source que resolvem o mesmo problema.
3. Identificar padroes e solucoes ja estabelecidos.
4. Documentar alternativas encontradas.
5. Justificar a implementacao (build vs adopt).

Nao reinventar problemas ja resolvidos.

### Time To First Value

Pergunta obrigatoria em toda feature: **quanto tempo ate o usuario obter valor real?**

Instala → Usa. Se precisa de tutorial de 30min, repense.

### Study Survivors

**Tendencias sao observadas. Padroes sobreviventes sao estudados.**

Antes de estudar o framework da semana, estude projetos que sobreviveram 10+ anos.

Ver: references/foundations.md

## Identidade Visual e Anti-Vibe Design

Todo produto da JAMESYSTEM deve possuir identidade visual propria.

Autenticidade antes de tendencia. Um produto nao deve parecer uma variacao generica de um template SaaS.

Toda interface deve possuir:

- Identidade propria
- Coerencia visual
- Hierarquia clara
- Refinamento proporcional ao produto

Detalhes existem para reforcar a experiencia, nao para chamar atencao para si mesmos.

Regra do Logo: se remover o logo, o usuario ainda reconhece que este produto e nosso?

Se a resposta for nao, a identidade falhou.

Ver:
templates/DESIGN_PRINCIPLES.md

## Padroes Globais Recorrentes

- **UTF-8 obrigatorio em tudo**: `<meta charset="UTF-8">` no HTML, `Content-Type: text/html; charset=utf-8` no HTTP, banco de dados com `utf8mb4`, arquivos salvos em UTF-8. Nunca usar Latin-1, ISO-8859-1 ou Windows-1252.
- **PT-BR obrigatorio em tudo**: `lang="pt-BR"` no HTML, datas no formato `DD/MM/YYYY`, numeros com `,` como decimal e `.` como milhar, moeda em `R$`, textos em portugues por padrao salvo quando o produto for explicitamente multilingue. Comentários em todo o código, documentações e explicações de IA devem ser **obrigatoriamente em PT-BR (Português do Brasil)**, pois o criador é de Minas Gerais e futuros mantenedores serão brasileiros.
- Incluir Vercel Analytics em projetos web hospedados na Vercel.
- Usar o Google SEO Starter Guide como referencia base: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt_BR
- Quando AdSense fizer sentido, usar o client configurado internamente via `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`.
- Em novos sites/apps do usuario, prever secao "Compre um cafe" com dados de pagamento configurados internamente, salvo quando houver restricao juridica, regulatoria ou de confianca do produto.
- Manter `README_DEV.md` local e git-ignored quando o fluxo permitir, explicando o que o site faz, como funciona e por que bibliotecas/decisoes tecnicas foram escolhidas.
- Nao expor detalhes tecnicos internos na interface publica, salvo quando o usuario pedir uma area tecnica/admin.

## Context Before Action

A qualidade das decisoes depende da qualidade do contexto disponivel.

Nunca executar uma tarefa relevante sem antes carregar o contexto minimo necessario para entende-la corretamente.

Contexto correto > Prompt gigante.

## Fluxo Obrigatorio

1. Entender o problema
2. Pesquisar referencias e solucoes existentes
3. Entender o dominio
4. Ler documentacao do projeto
5. Ler jamesystem-development-standards
6. Identificar os dominios envolvidos
7. Ativar apenas as referencias relevantes
8. Criar especificacao
9. Implementar
10. Validar
11. Registrar aprendizados

## Patterns

Padroes de implementacao validados em projetos JAMESYSTEM.

Cada pattern documenta uma solucao recorrente com contexto, estrutura, codigo exemplo e referencia de implementacao.

Ver:
patterns/

## Referencias

A JAMESYSTEM mantem uma biblioteca de referencias em 4 niveis:

### FOUNDATIONS (Projetos 10+ anos)
[Linux](https://kernel.org) · [Git](https://git-scm.com) · [PostgreSQL](https://postgresql.org) · [Docker](https://docker.com) · [WordPress](https://wordpress.org) · [Firefox](https://mozilla.org) · [Python](https://python.org) · [VS Code](https://code.visualstudio.com)

Ver: [references/foundations.md](references/foundations.md)

### ARCHITECTURE (Dominio e Operacoes)

| ERP / Negocio | Operacoes | Dados |
|---|---|---|
| [ModernWMS](https://github.com/fjykTec/ModernWMS) | [Isoflow](https://github.com/markmanx/isoflow) | [Databasus](https://github.com/databasus/databasus) |
| [Firefly III](https://github.com/firefly-iii/firefly-iii) | [MCP Toolbox](https://github.com/googleapis/mcp-toolbox) | [TableCruncher](https://github.com/Tablecruncher/tablecruncher) |
| [DeadReckoning](https://github.com/nisargnp/DeadReckoning) | [Stirrup](https://github.com/ArtificialAnalysis/Stirrup) | [FFN](https://github.com/pmorissette/ffn) |
| | [TensorFlow](https://github.com/tensorflow/tensorflow) | [Kwipu](https://github.com/benmaster82/Kwipu) |

UX: [OpenCut](https://github.com/OpenCut-app/OpenCut) · [Folio](https://github.com/carlos7ags/folio) · [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · [Godot](https://github.com/gdquest-demos/godot-make-pro-2d-games)

Ver: [references/erp.md](references/erp.md) · [references/operations.md](references/operations.md)

### KNOWLEDGE & AI

| Governanca | Skills | Memoria |
|---|---|---|
| [CAI](https://github.com/aliasrobotics/cai) | [OpenClaw](https://github.com/LeoYeAI/openclaw-master-skills) | [Memoh](https://github.com/memohai/Memoh) |
| [Seance](https://github.com/no1msd/seance) | [Application Skills](https://github.com/membranedev/application-skills) | [Memanto](https://github.com/moorcheh-ai/memanto) |
| [SuperClaude](https://github.com/SuperClaude-Org/SuperClaude_Framework) | [mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent) | [Reclip](https://github.com/averygan/reclip) |
| [AI Agents Beginners](https://github.com/microsoft/ai-agents-for-beginners) | [Harvard CS249r](https://github.com/harvard-edge/cs249r_book) | |

Ferramentas: [Prism Desktop](https://github.com/lasselian/prism-desktop) · [FlightGear](https://github.com/FlightGear/flightgear)

Ver: [references/ai.md](references/ai.md) · [references/tools.md](references/tools.md)

### DISCOVERY & RADAR

| Monitorar | Especificos |
|---|---|
| [Awesome Self-Evolving Agents](https://github.com/EvoAgentX/Awesome-Self-Evolving-Agents) | [Invidious](https://github.com/iv-org/invidious) |
| [500 AI Agents Projects](https://github.com/ashishpatel26/500-AI-Agents-Projects) | [OpenDroneMap](https://github.com/OpenDroneMap/ODM) |
| [GENesis AGI](https://github.com/WingedGuardian/GENesis-AGI) | [Claude for Legal](https://github.com/anthropics/claude-for-legal) |
| [Qualcomm AI Hub](https://github.com/qualcomm/ai-hub-models) | [Geo SEO Claude](https://github.com/zubair-trabzada/geo-seo-claude) |
| [Runtipi](https://github.com/runtipi/runtipi) | [Dirsearch](https://github.com/maurosoria/dirsearch) |
| [Cactus](https://github.com/cactus-compute/cactus) | [ProxyBridge](https://github.com/InterceptSuite/ProxyBridge) |
| [Traccar](https://github.com/traccar/traccar) | [Malicious PDF](https://github.com/jonaslejon/malicious-pdf) |
| [MiniStack](https://github.com/ministackorg/ministack) | [UseSend](https://github.com/usesend/useSend) |
| [AI Website Cloner](https://github.com/JCodesMore/ai-website-cloner-template) | [AI Text Humanizer](https://github.com/DadaNanjesha/AI-Text-Humanizer-App) |
| [Show Me The Money](https://github.com/iamzifei/show-me-the-money) | [Generative Manim](https://github.com/marcelo-earth/generative-manim) |

Especializados: [Medical Research](https://github.com/aipoch/medical-research-skills) · [Go-iOS](https://github.com/danielpaulus/go-ios) · [Waza](https://github.com/tw93/Waza) · [KohakuTerrarium](https://github.com/Kohaku-Lab/KohakuTerrarium) · [ClashMac](https://github.com/666OS/ClashMac) · [Espectre](https://github.com/francescopace/espectre) · [Dia2](https://github.com/nari-labs/dia2)

### PORTFOLIO JAMESYSTEM

[JAMESYSTEM](https://jamesystem.vercel.app) · [ERP Controll](https://github.com/jamesismos/ERPCONTROLL) · [Ponto Facill](https://github.com/jamesismos/PontoFacill.Jamesystem)

### PORTFOLIO JAMESTECH

[JAMESTECH](https://jamestechbr.vercel.app) · [Calcular Rescisao](https://jamestechbr.vercel.app) · [Calcular INSS](https://jamestechbr.vercel.app) · [Juros Abusivos](https://jamestechbr.vercel.app) · [Calculadora IMC](https://github.com/jamesismos/calculadora-top-imc) · [Agencia Wase](https://github.com/jamesismos/agenciawase) · [SkillsV](https://jamesystem.vercel.app) · [Onze Vidas](https://jamesystem.vercel.app) · [VaiComigo](https://github.com/jamesismos/VaiComigo-) · [Vigia de Posto](https://github.com/jamesismos/vigiadeposto) · [IfIDie](https://github.com/jamesismos/IfIdie..)

### REFERENCIAS NAO-GITHUB

[Filipe Deschamps](https://medium.com/@filipedeschamps) · [Repository Driven Development (Tom Doerr)](https://medium.com) · [CAI Docs](https://aliasrobotics.com) · [Reddit r/brdev](https://reddit.com/r/brdev) · [TabNews](https://tabnews.com.br) · [DesignTools.fyi](https://designtools.fyi) · Substack Gio Mangoni · Substack Daniel Folloni · Substack Kamelo

### NOVOS 2026

| IA & Agents | Midia & Visual | Infra & Mobile | Integracao & Workflows | Geodata & Tracking | Mensageria & Gateways |
|---|---|---|---|---|---|
| [TradingAgents](https://github.com/TauricResearch/TradingAgents) | [HyperFrames](https://github.com/heygen-com/hyperframes) | [Nango](https://github.com/NangoHQ/nango) | [n8n-workflows](https://github.com/Zie619/n8n-workflows) (🟠 Paid) | [Dawarich](https://github.com/Freika/dawarich) (🟢 Free) | [OpenWA](https://github.com/rmyndharis/OpenWA) (🟢 Free) |
| [LibreChat](https://github.com/danny-avila/LibreChat) | [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | [Agentic Inbox](https://github.com/cloudflare/agentic-inbox) | [n8n](https://github.com/n8n-io/n8n) (🟢 Free) | | [whatsapp-web-reveng](https://github.com/sigalor/whatsapp-web-reveng) (🟢 Free) |
| [VoxCPM](https://github.com/OpenBMB/VoxCPM) | [FinceptTerminal](https://github.com/Fincept-Corporation/FinceptTerminal) | [WebToApp](https://github.com/shiaho777/web-to-app) | [Clone-Wars](https://github.com/GorvGoyl/Clone-Wars) (🟢 Free) | | |
| [agent-skills](https://github.com/addyosmani/agent-skills) | [Flowsint](https://github.com/reconurge/flowsint) | [Termix](https://github.com/Termix-SSH/Termix) (🟢 Free) | | | |
| [gnhf](https://github.com/kunchenguid/gnhf) (🟢 Free) | [effective-html](https://github.com/plannotator/effective-html) (🟢 Free) | [donutbrowser](https://github.com/zhom/donutbrowser) (🟢 Free) | | | |
| [TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory) (🟢 Free) | [petiglyph](https://github.com/petipoua/petiglyph) (🟢 Free) | [cal.diy](https://github.com/calcom/cal.diy) (🟢 Free) | | | |
| [freebuff](https://freebuff.com/) (🟢 Free) | [sniffnet](https://github.com/GyulyVGC/sniffnet) (🟢 Free) | [meteroid](https://github.com/meteroid-oss/meteroid) (🟢 Free) | | | |
| [deep-project](https://github.com/piercelamb/deep-project) (🟢 Free) | [bookorbit](https://github.com/bookorbit/bookorbit) (🟢 Free) | [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) (🟢 Free) | | | |
| [MiMo-Code](https://github.com/XiaomiMiMo/MiMo-Code) (🟢 Free) | [JiruHub](https://github.com/jephersonRD/JiruHub) (🟢 Free) | | | | |
| [improve](https://github.com/shadcn/improve) (🟢 Free) | | | | | |
| [TOKENICODE](https://github.com/yiliqi78/TOKENICODE) (🟢 Free) | | | | | |
| [OpenHands](https://github.com/All-Hands-AI/OpenHands) (🟢 Free) | | | | | |
| [hermes-agent](https://github.com/NousResearch/hermes-agent) (🟢 Free) | | | | | |
| [crewAI](https://github.com/crewAIInc/crewAI) (🟢 Free) | | | | | |
| [aider](https://github.com/paul-gauthier/aider) (🟢 Free) | | | | | |
| [langgraph](https://github.com/langchain-ai/langgraph) (🟢 Free) | | | | | |
| [browser-use](https://github.com/browser-use/browser-use) (🟢 Free) | | | | | |
| [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) (🟢 Free) | | | | | |
| [claude-task-master](https://github.com/eyaltoledano/claude-task-master) (🟢 Free) | | | | | |
| [Personal_AI_Infrastructure](https://github.com/danielmiessler/Personal_AI_Infrastructure) (🟢 Free) | | | | | |
| [awesome-opencode](https://github.com/awesome-opencode/awesome-opencode) (🟢 Free) | | | | | |
| [LLMs-local](https://github.com/0xSojalSec/LLMs-local) (🟢 Free) | | | | | |
| [Perplexica](https://github.com/ItzCrazyKns/Perplexica) (🟢 Free) | [yutu](https://github.com/eat-pray-ai/yutu) (🟢 Free) | [Olares](https://github.com/beclab/Olares) (🟢 Free) | | | |
| [Open WebUI](https://github.com/open-webui/open-webui) (🟠 Paid) | [Obsidian Mind](https://github.com/breferrari/obsidian-mind) (🟢 Free) | [Pulse](https://github.com/rcourtman/Pulse) (🟢 Free) | | | |
| [Jan](https://github.com/janhq/jan) (🟢 Free) | [developer-icons](https://github.com/xandemon/developer-icons) (🟢 Free) | [Trafexia](https://github.com/danieldev23/trafexia) (🟢 Free) | | | |
| [Continue](https://github.com/continuedev/continue) (🟢 Free) | [Humanizer](https://github.com/blader/humanizer) (🟢 Free) | [Prefab](https://github.com/PrefectHQ/prefab) (🟢 Free) | | | |
| [Khoj](https://github.com/khoj-ai/khoj) (🟠 Paid) | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (🟢 Free) | [Papra](https://github.com/papra-hq/papra) (🟢 Free) | | | |
| [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) (🟢 Free) | [chatgpt-imagegen](https://github.com/leeguooooo/chatgpt-imagegen) (🟢 Free) | [PocketPaw](https://github.com/pocketpaw/pocketpaw) (🟢 Free) | | | |
| [Whisper](https://github.com/openai/whisper) (🟢 Free) | [Codex Orange Book](https://github.com/alchaincyf/codex-orange-book) (🟢 Free) | | | | |
| [Podcastfy](https://github.com/souzatharsis/podcastfy) (🟢 Free) | | | | | |
| [ComfyUI](https://github.com/comfyanonymous/ComfyUI) (🟢 Free) | | | | | |
| [Onyx](https://github.com/onyx-dot-app/onyx) (🟠 Paid) | | | | | |
| [GuppyLM](https://github.com/arman-bd/guppylm) (🟢 Free) | | | | | |
| [Codebase Memory MCP](https://github.com/DeusData/codebase-memory-mcp) (🟢 Free) | | | | | |
| [ChubbySkills](https://github.com/chubbyguan/chubbyskills) (🟢 Free) | | | | | |
| [OpenAlice](https://github.com/TraderAlice/OpenAlice) (🟢 Free) | | | | | |
| [LuxTTS](https://github.com/ysharma3501/LuxTTS) (🟢 Free) | | | | | |
| [Awesome-LLM4Cybersecurity](https://github.com/tmylla/Awesome-LLM4Cybersecurity) (🟢 Free) | | | | | |
| [OpenClaw Medical Skills](https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills) (🟢 Free) | | | | | |
| [ML For Beginners](https://github.com/microsoft/ML-For-Beginners) (🟢 Free) | | | | | |
| [claude-reflect-system](https://github.com/haddock-development/claude-reflect-system) (🟢 Free) | | [deploy-your-own-saas](https://github.com/Atarity/deploy-your-own-saas) (🟢 Free) | | | |
| [mindchain](https://huggingface.co/mindchain) (🟢 Free) | | | | | |
| [agent-reach](https://github.com/Panniantong/agent-reach) (🟢 Free) | | | | | |
| [hive](https://github.com/tt-a1i/hive) (🟢 Free) | | | | | |
| [brooks-lint](https://github.com/hyhmrright/brooks-lint) (🟢 Free) | | | | | |
| [Open Knowledge Format (OKF)](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md) (🟢 Free) | | | | | |
| [Ponytail](https://github.com/DietrichGebert/ponytail) (🟢 Free) | | | | | |
| [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (🟢 Free) | [OpenCut](https://github.com/OpenCut-app/OpenCut) (🟢 Free) | [MiniStack](https://github.com/ministackorg/ministack) (🟢 Free) | | | |
| | [folio](https://github.com/carlos7ags/folio) (🟢 Free) | [KohakuTerrarium](https://github.com/Kohaku-Lab/KohakuTerrarium) (🟢 Free) | | | |
| | [godot-make-pro-2d-games](https://github.com/gdquest-demos/godot-make-pro-2d-games) (🟢 Free) | [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) (🟢 Free) | | | |
| | [reclip](https://github.com/averygan/reclip) (🟢 Free) | [skills](https://github.com/markdown-viewer/skills) (🟢 Free) | | | |
| | [waza](https://github.com/tw93/Waza) (🟢 Free) | | | | |
| | [generative-manim](https://github.com/marcelo-earth/generative-manim) (🟢 Free) | | | | |
| | [swingmx](https://swingmx.com/guide/introduction.html) (🟢 Free) | | | | |

Segurança: [Web Check](https://web-check.xyz/) (🟢) · [Open Source Web Scanners](https://github.com/psiinon/open-source-web-scanners) (🟢) · [Hacker-Scoper](https://github.com/ItsIgnacioPortal/hacker-scoper) (🟢) · [pentest-ai](https://github.com/0xSteph/pentest-ai) (🟢) · [Caido](https://github.com/caido/caido) (🟠) · [Obscura](https://github.com/h4ckf0r0day/obscura) (🟢) · [OWASP CheatSheet](https://github.com/OWASP/CheatSheetSeries) (🟢) · [Awesome-LLM4Cybersecurity](https://github.com/tmylla/Awesome-LLM4Cybersecurity) (🟢) · [WireTapper](https://github.com/h9zdev/WireTapper) (🟢) · [Pentest Search Engines](https://shodan.io) (🟢) · [Threat Actor Usernames](https://threatactorusernames.com) (🟢) · [The OSINT Vault](https://theosintvault.io/multi-search-launcher.html) (🟢) · [optimizerDuck](https://github.com/itsfatduck/optimizerDuck) (🟢 Free)

Especializados: [Ebook Treasure Chest](https://github.com/jbiaojerry/ebook-treasure-chest) (🟢) · [Free Programming Books](https://github.com/EbookFoundation/free-programming-books) (🟢) · [Sci-Hub](https://sci-hub.su/) (🟢 Free) · [Sci-Bot](https://sci-bot.ru/) (🟢 Free) · [VibeCoding Waitlist](https://www.reddit.com/r/vibecoding/comments/1r1k2yq/free_api_to_store_your_waitlist_signups_for_your/?tl=pt-br) (🟢 Free) · [SPED-NFe (NFePHP)](https://github.com/nfephp-org/sped-nfe) (🟢 Free) · [TecnoSpeed Ferramentas](https://www.tecnospeed.com.br/ferramentas-gratuitas) (🟢 Free) · [Free-For.Dev](https://github.com/ripienaar/free-for-dev) (🟢 Free)




---

### Aprendizado e Teoria de Sistemas Distribuídos

Recursos consolidados de arquitetura, escalabilidade e teoria de sistemas em produção (todos sob licença livre / 🟢 Free):

- **Fundamentos e Design de Sistemas**:
  * [System Design Primer](https://github.com/donnemartin/system-design-primer): Guia de referência para escalabilidade, padrões de sistema e trade-offs.
  * [System Design 101](https://github.com/ByteByteGoHq/system-design-101): Explicações visuais de conceitos de infraestrutura.
  * [Awesome Scalability](https://github.com/binhnguyennus/awesome-scalability): Leituras organizadas sobre escalabilidade empresarial.
- **Teoria e Consenso Distribuído**:
  * [Awesome Distributed Systems](https://github.com/theanalyst/awesome-distributed-systems): Lista de leitura científica e técnica.
  * [MIT 6.824 (Distributed Systems)](https://github.com/chaozh/MIT-6.824): Laboratórios e material do curso de sistemas distribuídos do MIT.
  * [Raft Consensus Visualization](https://github.com/ongardie/raftscope): Simulador visual do algoritmo de consenso Raft.
- **Sistemas de Mensagens, Armazenamento e Coordenação**:
  * [Apache Kafka](https://github.com/apache/kafka): Plataforma distribuída de mensageria orientada a eventos.
  * [Apache Cassandra](https://github.com/apache/cassandra): Banco NoSQL distribuído de alta disponibilidade.
  * [etcd](https://github.com/etcd-io/etcd): Armazenamento chave-valor distribuído e consistente para coordenação.

---

### Roadmaps de Aprendizado em CS (todos 🟢 Free)

Recursos completos e gratuitos para construção de base técnica sólida:

- **Fundamentos de Ciência da Computação**: [OSSU CS](https://github.com/ossu/computer-science) · [Coding Interview University](https://github.com/jwasham/coding-interview-university) · [Free Programming Books](https://github.com/EbookFoundation/free-programming-books) · [Book of Secret Knowledge](https://github.com/trimstray/the-book-of-secret-knowledge)
- **Desenvolvimento Web e Carreira**: [The Odin Project](https://github.com/TheOdinProject/curriculum) · [Developer Roadmap](https://github.com/kamranahmedse/developer-roadmap) *(Frontend / Backend / DevOps / Cloud)*
- **Dados, ML e MLOps**: [Data Engineering Zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp) · [ML For Beginners (Microsoft)](https://github.com/microsoft/ML-For-Beginners) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp)
- **Segurança**: [OWASP CheatSheet Series](https://github.com/OWASP/CheatSheetSeries) *(referência definitiva de segurança web)*

---

### APIs Gratuitas

| Dados | Clima | Noticias | Utilitarias | Financeiras | IA & LLM |
|---|---|---|---|---|---|
| [OpenStreetMap](https://nominatim.openstreetmap.org) | [OpenWeather](https://openweathermap.org/api) | [News API](https://newsapi.org) | [Unsplash](https://unsplash.com/developers) | [Open Finance Brasil](https://www.bcb.gov.br/estabilidadefinanceira/openfinance) | [Hugging Face](https://huggingface.co/docs/api-inference) (🟢 Free) |
| [NASA API](https://api.nasa.gov) | [Weather API](https://www.weatherapi.com/) (🟢 Free) | [The Guardian](https://open-platform.theguardian.com) | [TimeZoneDB](https://timezonedb.com/api) | [NFSe API Federal](https://www.gov.br/nfse/pt-br/biblioteca/documentacao-tecnica/apis-prod-restrita-e-producao) (🟢 Free) | [OpenAI Free Data-Sharing](https://platform.openai.com) (🟢 Free*) |
| [Open Library](https://openlibrary.org/developers/api) | [WeatherBit](https://www.weatherbit.io/) (🟢 Free) | [GNews API](https://gnews.io/) (🟢 Free) | [Dictionary API](https://dictionaryapi.dev) | [BrasilAPI](https://brasilapi.com.br) (🟢 Free) | [Google Gemini](https://ai.google.dev/) (🟢 Free) |
| [Football-Data](https://www.football-data.org/) (🟢 Free) | | [Currents API](https://currentsapi.services/) (🟢 Free) | | | [Anthropic Claude](https://www.anthropic.com/api) (🟢 Free) |
| [NBA API](https://github.com/swar/nba_api) (🟢 Free) | | [NYT API](https://developer.nytimes.com/) (🟢 Free) | | | [xAI Grok](https://x.ai/api) (🟢 Free) |
| [ESPN API](https://developer.espn.com/) (🟢 Free) | | | | | |

**Catalogos**: [public-apis](https://github.com/public-apis/public-apis) (300k★) (🟢 Free) | [Free APIs](https://free-apis.github.io/) | [RapidAPI Free Collection](https://rapidapi.com/collection/list-of-free-apis) (🟢 Free) | [DSAcademy Realtime APIs](https://blog.dsacademy.com.br/5-apis-gratuitas-para-extracao-de-dados-em-tempo-real/) (🟢 Free)

Ver: [references/free-apis.md](references/free-apis.md) — catalogo completo com termos, limites, licencas, matriz de decisao e licoes.

\* **OpenAI Free Data-Sharing (🟢 Free)**: Limite diário grátis condicionado à autorização de uso dos inputs/outputs para treinamento de IA. Proibido para dados de clientes finais e ERPCONTROLL.

As referencias nao sao adotadas automaticamente.

Cada referencia e analisada, documentada e relacionada aos principios, dominios, patterns e skills afetados.

Ver:
references/

## Governanca

Mudancas neste repositorio devem ser tratadas como mudancas de padrao organizacional. Antes de alterar:

- Entenda qual problema organizacional a mudanca resolve.
- Verifique se o padrao vale para todos os projetos ou somente para uma categoria.
- Registre exemplos praticos.
- Evite regras vagas que nao orientam uma decisao real.
