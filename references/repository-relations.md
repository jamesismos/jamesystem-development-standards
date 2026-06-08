# Relacoes entre Repositorios

Este documento documenta como repositorios se combinam em camadas de conhecimento reutilizaveis.

A biblioteca de referencias nao e uma lista. E um sistema de ativacao por contexto.

## Camadas de Conhecimento

### ERP Layer

ModernWMS + Isoflow + Databasus + Firefly III + MCP Toolbox

- **ModernWMS**: Modela operacoes reais (recebimento, picking, shipping)
- **Isoflow**: Mapeia processos e fluxos operacionais
- **Databasus**: Garante backup, governanca e modelagem de dados
- **Firefly III**: Adiciona camada financeira (double-entry, auditoria)
- **MCP Toolbox**: Conecta o ERP a ferramentas externas via Tool Layer

**Ativar quando**: Construindo qualquer sistema empresarial com dados, operacoes e financeiro.

---

### Knowledge Layer

Memoh + Memanto + Kwipu + Seance + Reclip

- **Memoh**: Memoria organizacional estruturada
- **Memanto**: Memoria persistente entre sessoes de agentes
- **Kwipu**: Knowledge Graph e relacionamentos entre entidades
- **Seance**: Context Engineering e recuperacao de contexto
- **Reclip**: PKM (Personal Knowledge Management) para times

**Ativar quando**: Projetos que precisam de memoria, contexto entre sessoes, ou recuperacao de conhecimento.

---

### UX Layer

OpenCut + Folio + UI UX Pro Max + Godot Make Professional 2D Games

- **OpenCut**: Experiencia de edicao, refinamento de interface
- **Folio**: Portfolio, storytelling e apresentacao visual
- **UI UX Pro Max**: Revisao de UX e padroes de interface
- **Godot**: Polish, refinamento e qualidade visual

**Ativar quando**: Qualquer projeto com interface publica, landing page, SaaS ou aplicativo.

---

### AI Layer

CAI + MCP Toolbox + Application Skills + OpenClaw + mini-swe-agent + SuperClaude

- **CAI**: Governanca, observabilidade e seguranca de agents
- **MCP Toolbox**: Tool Layer para integracao de agents com sistemas
- **Application Skills**: Skills reutilizaveis de dominio
- **OpenClaw**: Biblioteca de skills especializadas
- **mini-swe-agent**: Automacao de engenharia e manutencao
- **SuperClaude**: Orquestracao de agents especializados

**Ativar quando**: Projetos com IA, automacao, agents autonomos ou assistentes inteligentes.

---

### Infraestrutura Layer

Runtipi + Cactus + Traccar + FlightGear + DeadReckoning + Prism Desktop

- **Runtipi**: Self-hosting e orquestracao de apps
- **Cactus**: Escalabilidade e uso eficiente de recursos
- **Traccar**: Tracking, IoT e telemetria
- **FlightGear**: Longevidade, sustentabilidade de projetos open source
- **DeadReckoning**: Offline First e resiliencia
- **Prism Desktop**: Aplicacoes desktop cross-platform

**Ativar quando**: Infraestrutura, hosting, IoT, desktop ou projetos de longa duracao.

---

### Seguranca Layer

CAI + Dirsearch + ProxyBridge + Malicious PDF + Claude for Legal

- **CAI**: Governanca e avaliacao de agents
- **Dirsearch**: Surface review e recon
- **ProxyBridge**: Gateways e proxies seguros
- **Malicious PDF**: Threat modeling
- **Claude for Legal**: Analise juridica e compliance

**Ativar quando**: Projetos que lidam com dados sensiveis, autenticacao, ou requerem compliance.

---

### Dados Layer

Databasus + TableCruncher + FFN + Stirrup + TensorFlow

- **Databasus**: Backup, governanca e modelagem
- **TableCruncher**: Processamento tabular e analise
- **FFN**: KPIs, metricas e performance financeira
- **Stirrup**: Automacao de pipelines de dados
- **TensorFlow**: ML/AI para analise avancada

**Ativar quando**: Projetos com processamento de dados, dashboards, analytics ou ML.

---

### SEO / Marketing Layer

Geo SEO Claude + Show Me The Money + Invidious + AI Text Humanizer + Generative Manim

- **Geo SEO Claude**: SEO local e geolocalizacao
- **Show Me The Money**: Monetizacao e modelos de receita
- **Invidious**: Soberania tecnologica e alternativas independentes
- **AI Text Humanizer**: Clareza textual e copywriting
- **Generative Manim**: Animacoes e conteudo educativo

**Ativar quando**: Projetos web publicos, landing pages, blogs, SaaS ou produtos com monetizacao.

---

## Mapa de Ativacao por Tipo de Projeto

| Tipo de Projeto | Camadas a Ativar |
| --- | --- |
| ERP / Sistema Empresarial | CORE + ERP + Dados + Seguranca |
| SaaS Publico | CORE + UX + SEO + Infraestrutura + Seguranca |
| Aplicativo Mobile | CORE + UX + Infraestrutura + Dados |
| Projeto com IA | CORE + AI + Knowledge + Dados |
| Landing Page | CORE + UX + SEO + Midia |
| Ferramenta de Calculo | CORE + UX + Dados |
| MVP Juridico | CORE + UX + Seguranca + SEO |
| Aplicacao Desktop | CORE + UX + Infraestrutura |
| IoT / Tracking | CORE + Infraestrutura + Dados + Seguranca |
| Open Source / Comunidade | CORE + Infraestrutura + SEO |

---

## Regras de Combinacao

1. **CORE e obrigatorio em todo projeto.** Harvard CS249r + Filipe Deschamps + CAI + Seance.
2. **Nunca ativar uma camada sem entender o dominio primeiro.** Consulte o fluxo obrigatorio.
3. **Menos e mais.** Ative apenas as camadas que o projeto realmente precisa.
4. **Contexto antes de acao.** Carregue o contexto das referencias antes de implementar.
5. **Registre aprendizados.** Depois da implementacao, documente o que funcionou e o que nao.
