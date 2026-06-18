# AI References

## Tier S

### Harvard CS249r (Machine Learning Systems)

Status: Validated
Categoria: Pesquisa e Educacao
URL: https://github.com/harvard-edge/cs249r_book
Stars: 24.7k | Lang: Python | License: CC-BY-NC-SA 4.0 / MIT

Principios impactados:
- Systems Thinking
- Embedded Intelligence
- Lifecycle Awareness

Dominios impactados:
- Machine Learning Systems
- Edge Computing
- Hardware-Software Co-design

Patterns impactados:
- Model Optimization
- Deployment Lifecycle
- Systematic Evaluation

Resumo:
MIT Press textbook e curriculo integrado que ensina engenharia de AI como disciplina completa. Dois volumes com TinyTorch (build your own ML framework), labs interativos, kits de hardware, simulador MLSys.im e StaffML (entrevistas). Aborda desde single-machine ate warehouse-scale.

---

### CAI (Cybersecurity AI)

Status: Validated
Categoria: Governanca e Observabilidade
URL: https://github.com/aliasrobotics/cai
Stars: 9k | Lang: Python | License: MIT

Principios impactados:
- Governanca
- Observabilidade
- Avaliacao Continua

Dominios impactados:
- AI Agents
- Security
- Compliance

Patterns impactados:
- Agent Evaluation
- Runtime Monitoring
- Trust Boundary

Resumo:
Framework open-source leve para construir agents de ciberseguranca. Suporta 300+ modelos (OpenAI, Anthropic, DeepSeek, Ollama), tem ferramentas integradas de recon, exploit e escalacao de privilegios. Battle-tested em HackTheBox CTFs e bug bounties reais. Arquitetura baseada em agents com handoffs, patterns, tracing com Phoenix e guardrails contra prompt injection.

---

### OpenClaw Skills

Status: Validated
Categoria: Skills Reutilizaveis
URL: https://github.com/LeoYeAI/openclaw-master-skills

Principios impactados:
- Reutilizacao
- Modularidade
- Contexto Operacional

Resumo:
Biblioteca de skills reutilizaveis para agents, provando que conhecimento operacional pode ser encapsulado.

---

### Application Skills

Status: Validated
Categoria: Conhecimento Operacional
URL: https://github.com/membranedev/application-skills

Resumo:
Demonstra que conhecimento de dominio pode ser transformado em skills reutilizaveis por agents.

---

### MCP Toolbox

Status: Validated
Categoria: Tool Layer
URL: https://github.com/googleapis/mcp-toolbox

Nota: Model Context Protocol existe em github.com/modelcontextprotocol (spec, servers, etc.). MCP Toolbox e a implementacao oficial do Google.

---

## Tier A

### SuperClaude

Status: Validated
Categoria: Framework de Agents
URL: https://github.com/SuperClaude-Org/SuperClaude_Framework

Resumo:
Framework para orquestracao de agents com padroes de supervisao e decomposicao de tarefas.

---

### AI Agents for Beginners

Status: Validated
Categoria: Educacao
URL: https://github.com/microsoft/ai-agents-for-beginners
Stars: 66.7k | Lang: Jupyter Notebook | License: MIT

Principios impactados:
- Democratizacao
- Fundamentos
- Acessibilidade

Dominios impactados:
- Agent Development
- AI Education
- Pattern Literacy

Patterns impactados:
- Agent Basics
- Tool Use
- Planning Patterns

Resumo:
Curso da Microsoft com 16 licoes cobrindo todos os fundamentos de AI Agents. Inclui Agentic RAG, Multi-Agent, Context Engineering, Metacognition, Browser Use, Planning, Tool Use, e Agent Memory. Multi-lingua (50+ idiomas).

---

## Tier B

### GENesis-AGI

Status: Validated
Categoria: Autonomous Systems
URL: https://github.com/WingedGuardian/GENesis-AGI

Resumo:
Framework experimental para agentes autonomos com capacidade de autodesenvolvimento.

---

### SocratiCode

Status: Validated
Categoria: IA / Codebase MCP
URL: https://github.com/giancarloerra/SocratiCode
Custo: 🟢 Free

Principios impactados:
- Análise Baseada em Símbolos (AST-Aware Chunking)
- Pesquisa Híbrida RRF (Reciprocal Rank Fusion)
- Privacidade Local de Codebase

Dominios impactados:
- Codebase Understanding
- Semantic Search / RAG de Código
- Model Context Protocol (MCP)

Patterns impactados:
- Dependency Graph Analysis
- Blast Radius Identification
- Docker & Qdrant local pipelines

Resumo:
Um servidor MCP open-source projetado para rodar localmente no Docker com Ollama e Qdrant. Ele provê ao agente de IA uma compreensão profunda e detalhada do seu codebase por meio de AST-aware chunking, pesquisa semântica híbrida e análise de impacto ("blast radius") no nível do símbolo (funções, classes, tipos).

Manual / Como usar:
1. **Configuração e Execução do Servidor**:
   SocratiCode requer o Docker rodando localmente para as bases vetoriais. Crie o container:
   ```bash
   docker compose up -d
   ```
   A indexação é baseada em Ollama (local) para extrair os embeddings.
2. **Integração com o seu Agent (ex: Claude Code)**:
   Adicione o servidor no arquivo de configuração do Claude Code:
   ```json
   {
     "mcpServers": {
       "socraticode": {
         "command": "docker",
         "args": ["run", "-i", "--rm", "-v", ".:/workspace", "giancarloerra/socraticode"]
       }
     }
   }
   ```
3. **Casos de Uso Práticos**:
   - **Pesquisa Semântica**: Peça ao agente para buscar com semântica híbrida RRF: *"Onde tratamos validações de CPF/CNPJ nos planos?"*.
   - **Análise de Impacto (Blast Radius)**: Peça: *"Se eu alterar a assinatura da função X no backend do ERP, quais controllers serão impactados?"*. O servidor MCP gerará um grafo AST de chamadores recursivos para guiar o patch.

---

### Understand Anything

Status: Validated
Categoria: IA / Codebase Visualizer
URL: https://github.com/Egonex-AI/Understand-Anything
Stars: 63.5k | Lang: TypeScript / Python | License: MIT
Custo: 🟢 Free

Principios impactados:
- Visualização de Estrutura de Sistemas
- Grafos de Aprendizado Orientados a Negócio
- Análise de Ripple Effects / Diff Impact

Dominios impactados:
- Architecture Mapping
- Knowledge Base Discovery (Wiki)
- Developer Onboarding

Patterns impactados:
- Multi-Agent Parsing Pipeline
- Force-Directed Graph Layout
- Karpathy-pattern LLM Wiki Parsing

Resumo:
Understand Anything é uma ferramenta CLI e plugin (compatível com Claude Code, Cursor, Copilot, Gemini CLI) que analisa repositórios de código extensos usando um pipeline multi-agente. Ele extrai relacionamentos de dependência, módulos, classes e fluxos, gerando um grafo de conhecimento interativo visualizável no navegador que auxilia no onboarding de novos desenvolvedores.

Manual / Como usar:
1. **Instalação via Script de Plataforma**:
   - No Windows (PowerShell):
     ```powershell
     iwr -useb https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/install.ps1 | iex
     ```
   - No macOS / Linux:
     ```bash
     curl -fsSL https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/install.sh | bash -s codex
     ```
2. **Analisar o Codebase**:
   Execute na raiz do projeto:
   ```bash
   /understand
   ```
   Para gerar as descrições e o dashboard adaptado ao seu idioma (PT-BR):
   ```bash
   /understand --language pt
   ```
   Isso criará o arquivo de metadados `.understand-anything/knowledge-graph.json` e abrirá um dashboard visual interativo local.
3. **Analisar Wiki/Documentação (Karpathy Pattern)**:
   ```bash
   /understand-knowledge --wiki ./docs
   ```
   O interpretador processará o arquivo `index.md`, descobrindo wikilinks implícitos e montando um grafo de ideias interconectadas no navegador.
4. **Prever Impactos de Alterações**:
   Antes de dar push em commits complexos, execute:
   ```bash
   /understand-diff
   ```
   A ferramenta analisará a árvore de dependências local indicando as áreas com maior probabilidade de sofrer efeitos colaterais.

---

## Radar

### Novos modelos
### Novos agents
### Novos frameworks
