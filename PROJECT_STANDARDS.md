# PROJECT_STANDARDS

Padroes oficiais para projetos JAMESYSTEM.

## Regra Vital: Interpretation-First (antes de tudo)

**Prioridade acima de todas as demais regras deste documento**, inclusive a divisão em 3 fases.

- Fonte canônica: [`principles/interpretation-first.md`](principles/interpretation-first.md)
- Mudança grande ou pedido ambíguo → IA **interpreta primeiro**, devolve até **5 opções** com **pedido técnico** reescrito, **aguarda confirmação**, só então executa. Pedido claro e seguro → executa direto (decisão de 2026-12-15).
- Regras comuns de todos os projetos (inclui esta): [`templates/REGRAS_COMUNS.md`](templates/REGRAS_COMUNS.md), aplicadas em cada `CLAUDE.md` por `scripts/atualizar-regras.sh`.
- Cursor: copiar `templates/cursor-rules/interpretation-first.mdc` para `.cursor/rules/` do projeto; opcionalmente colar `templates/cursor-user-rule-interpretation-first.txt` em **Cursor → Settings → Rules → User Rules** (global).

Objetivo: acertar 100% do pedido e eliminar mal-entendidos antes de tocar em código.

## Regra Primordial: Divisão em 3 Fases

Todo planejamento e execução de tarefas ou projetos sob a governança da JAMESYSTEM deve ser obrigatoriamente dividido em exatamente **3 Fases**, com cada fase finalizada por um envio ao repositório remoto (`git push`):

1. **Fase 1 (Git Push):** Estrutura inicial, fundamentos, definições e esqueleto base.
2. **Fase 2 (Git Push):** Implementação das funcionalidades centrais e da lógica de negócio principal.
3. **Fase 3 (Git Push final):** Refinamento, polimento de interface/UX, otimizações, testes e encerramento.

Esta divisão em 3 etapas com pushes incrementais garante rastreabilidade, commits organizados e clareza na evolução do projeto.

## Estratégia: O Inverno dos Tokens

O preço atual de inferência de IA (tokens) é artificialmente baixo, sustentado por capital de risco e investimentos ("efeito Netflix"). Não haverá subsídio eterno. O token *vai subir de preço*.

Portanto, **estoque conhecimento e código enquanto está barato**.

- Gere **boilerplates**, **integrações pre-made** e **frameworks próprios consolidados** para o dia a dia:
  - Autenticação e Login
  - Servidores HTTP e APIs
  - Pipelines de CI/CD
  - Observability (Tracing, Metrics, Logs)
- O objetivo de ter uma infraestrutura consolidada e com boa especificação é permitir que, no futuro, a manutenção possa ser feita por **modelos de linguagem pequenos e baratos**.
- Ter estrutura para usar modelos baratos em 2 anos será um diferencial massivo de custo e velocidade.

## Stack Padrao Web

- Next.js
- React
- TypeScript
- TailwindCSS
- Vercel

Use outra stack somente quando o produto justificar.

## Banco De Dados

Supabase e a opcao padrao quando um backend gerenciado for realmente necessario.

Evite banco de dados em MVPs simples. Muitas ferramentas podem comecar com estado local, arquivos estaticos, formulario externo ou API leve.

## Arquitetura

Priorize:

- Simplicidade
- Componentes reutilizaveis
- Baixo acoplamento
- Baixo custo operacional
- Caminho claro para crescer depois

Evite criar camadas genericas antes de existir dor real.

## SEO

Referencia base: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt_BR

Todo projeto publico deve avaliar:

- Metadata API
- Titulo e descricao unicos por pagina
- Open Graph
- Sitemap
- Robots
- Schema.org
- FAQ Schema quando houver perguntas reais
- URLs legiveis
- Conteudo util para intencao de busca

## Analytics

Projetos web na Vercel devem incluir Vercel Analytics por padrao.

Eventos customizados so devem ser adicionados quando responderem a uma decisao de produto ou crescimento.

## AdSense

Quando o modelo de monetizacao por anuncios fizer sentido, usar:

- Client: `ca-pub-3090285265842642`
- Script: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`

Nao usar AdSense em experiencias onde anuncios prejudiquem confianca, conversao principal, conformidade legal ou percepcao profissional.

## Doacoes

Em novos sites/apps do usuario, prever uma secao "Compre um cafe" quando ela for adequada ao produto.

Dados:

- Pix: `c23396a1-9c0e-4795-919e-d48e528074f2`
- Bitcoin: `bc1qzewr447fjwln66es26qdzkwmpqy3ukfvs89nnz`

Produtos juridicos, financeiros, regulados ou de captacao profissional exigem cautela extra. Nesses casos, a secao deve ser validada antes de ir para a interface publica.

## UI E Acessibilidade

Priorize:

- Mobile first
- Clareza visual
- Contraste adequado
- Navegacao por teclado
- Estados de erro e vazio
- Formularios com labels reais
- Performance percebida

## Testes Automatizados (Jest)

Todo aplicativo que utiliza este repositório como base de desenvolvimento deve ter testes unitários para regras de negócio configurados e executados localmente.

### Padrão de Configuração
- **Framework base:** Jest configurado junto ao padrão do compilador do Next.js (`next/jest`).
- **Instalação básica:** `jest`, `jest-environment-jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`.
- **Scripts mandatórios:** `test`, `test:watch`, `test:coverage`.
- **Diretório:** Os testes devem ser organizados em `apps/web/__tests__/`.

### Diretrizes de Teste
- **Foco:** Priorizar testes unitários em lógica pura, como permissões de navegação, formatação/linguagem de negócios, precificação/planos de pagamento e validações críticas (CPF/CNPJ).
- **Abordagem:** Não começar por testes visuais ou de tela que quebram facilmente com mudanças de layout. Focar em estabilidade lógica.
- **Isolamento:** Não alterar bancos de dados, rotas ou a lógica de produção apenas para os testes, exceto para isolar funções puras testáveis.

## Comentários e Idioma de Desenvolvimento (Regra de Ouro)

Todo projeto sob a tutela da JAMESYSTEM ou JAMESTECH deve seguir a seguinte regra de idioma e escrita de código:

- **PT-BR Mandatório**: Todos os comentários de código (inline e de bloco), documentações internas (`README_DEV.md`, especificações), mensagens de commits e explicações de IA devem ser escritos exclusivamente em **PT-BR (Português do Brasil)**.
- **Justificativa**: Os futuros mantenedores que farão a manutenção contínua no código serão brasileiros, e o criador original do ecossistema é mineiro (de Minas Gerais).

## Git E GitHub

Todo projeto JAMESYSTEM e gerenciado via GitHub em `github.com:jamesismos/`.

Acesso ao repositorio e feito via SSH key. Nao usar tokens nem credenciais no codigo.

Acesso ja esta ativo:

- Metodo: SSH
- Permissao: Read/Write
- Fingerprint: `SHA256:xORtyrnxiV+Lbn1bWUBQYLZteIT78EGrPUEIcjdCf1M`
- Adicionado em: Jun 7, 2026

Para novos projetos, configurar o remote:

```bash
git remote set-url origin git@github.com:jamesismos/nome-do-repo.git
```

Isso evita exposicao de tokens e padroniza o acesso entre todos os projetos.

## README_DEV e Referência de Padrões (Regra Absoluta)

Todo projeto deve ter um `README_DEV.md` local (e git-ignored quando o fluxo permitir) e um `README.md` público. 

### Regra de Ouro do README
É **obrigatório** que o `README.md` (e/ou o `README_DEV.md`) de qualquer projeto sob o selo JAMESYSTEM ou JAMESTECH contenha, de forma explícita e destacada no topo ou na introdução, uma referência direta ao repositório central de governança, linkando para o site oficial:
> [!IMPORTANT]
> **Referência de Desenvolvimento**: Este projeto segue as diretrizes, padrões de segurança, UX e governança definidos em [JAMESYSTEM Development Standards](https://jamesystem-development-standards.vercel.app/).

O `README_DEV.md` deve ensinar:
- O que o produto faz
- Como a arquitetura funciona
- Por que cada biblioteca importante existe
- Como rodar, testar e publicar
- Onde ficam decisões relevantes e links de referência do central de padrões.

### Verificação Ativa de Novidades (Regra de Atualização)
> [!IMPORTANT]
> **Sempre Consultar o Cérebro Central**: Ao iniciar o desenvolvimento de um **novo aplicativo**, site, ou realizar refatorações em projetos existentes, é **obrigatório** verificar o repositório central (`jamesystem-development-standards` ou o site `https://jamesystem-development-standards.vercel.app/`) em busca de novos padrões, manuais de API grátis catalogados, ferramentas de segurança ofensiva ou templates de arquitetura adicionados recentemente. O repositório central é vivo e deve guiar a concepção do novo projeto desde o primeiro dia.

## Documentacao Interna

Arquivos como `PROJECT_VISION.md`, `PRODUCT_MEMORY.md`, `DATABASE_SCHEMA.md`, `MODULES_CATALOG.md` e `DEVELOPMENT_PLAYBOOK.md` sao documentacao interna da JAMESYSTEM.

Eles nao precisam ser commitados ou subidos ao repositorio.

Em projetos open source, aplicar os padroes e metodos no codigo, mas nunca expor a documentacao interna.

## AI Development Best Practices

### Start Small

Analise primeiro o subconjunto relevante do projeto.

### Understand Before Modifying

Entenda objetivo, publico, monetizacao e estado do produto antes de alterar.

### Iterate And Refine

Trabalhe em mudancas pequenas e verificaveis.

### Human Review Required

Decisoes de negocio, legais, marca e publicacao final exigem revisao humana.

### Context Optimization

Leia apenas arquivos relevantes. Evite consumir contexto com varreduras amplas sem necessidade.

### Repository Synchronization

Antes de prometer push ou deploy, confirme branch, remoto, estado sujo e divergencia com origin.

### Documentation First

Leia documentacao local antes de implementar. Se o projeto nao tiver documentacao minima, crie a base necessaria.

### Simplicity First

Evite complexidade desnecessaria. Prefira solucao simples que resolva a dor atual.

### Desenvolvimento Minimalista e Antissuperdimensionamento (Padrão Ponytail)

AI coding agents devem obrigatoriamente seguir a **Escada de Decisão Ponytail** antes de escrever qualquer código ou instalar dependências:

1. **YAGNI (Necessidade Real)**: Isso precisa mesmo existir para resolver a dor atual? Se não for estritamente necessário agora, descarte.
2. **Biblioteca Padrão (Stdlib)**: A biblioteca nativa da linguagem já faz isso? Use os recursos nativos em vez de criar funções customizadas.
3. **Plataforma Nativa**: O navegador ou o sistema operacional já possui isso nativo? Priorize o recurso da plataforma (ex: utilizar `<input type="date">` nativo do HTML5 em vez de arrastar uma biblioteca de datepicker externa).
4. **Dependência Já Instalada**: O projeto já possui alguma biblioteca instalada que resolva isso? Reutilize-a em vez de adicionar uma nova dependência.
5. **Soluções de Uma Linha**: Se puder ser resolvido de forma limpa em uma única linha funcional, escreva-a.
6. **Código Mínimo Viável**: Somente quando todas as opções anteriores falharem, escreva a menor quantidade possível de código funcional.

Sempre que um atalho de simplicidade for adotado (como usar tags nativas), o agente deve documentar a escolha no código com um comentário curto (ex: `// ponytail: o browser já possui datepicker nativo`).

Periodicamente, execute revisões de superdimensionamento de código (`/ponytail-review` conceitual) para identificar e remover código redundante, dependências desnecessárias ou abstrações prematuras introduzidas nos commits anteriores.


## Retrocompatibilidade e Tenancy (Padrão Securo)

### Autostamping de Tenant/Workspace ID

Ao adicionar isolamento multiempresa/multitenant em sistemas existentes com dados e fluxos legados:
- **Autostamp Dinâmico (ORM/Database level)**: Adicione listeners ou triggers no nível do banco de dados (ex: SQLAlchemy `before_insert`, triggers PostgreSQL, etc.) que preenchem automaticamente a coluna `workspace_id`/`company_id` com base no relacionamento pai (ex: herdar do ID da conta, conexão bancária ou grupo) ou, em último caso, no workspace padrão do usuário.
- **Transição Transparente**: Isso garante que código legado ou APIs que ainda não enviam o ID do tenant explicitamente continuem funcionando sem quebrar durante a migração. Remova os listeners apenas após refatorar 100% dos fluxos de escrita.

## Arquitetura e Engenharia de IA

### 1. Coordenação de Agentes e Especialização
- **Desacoplamento e Granularidade (TradingAgents)**: Evite agentes monolíticos de IA. Divida tarefas complexas em múltiplos agentes especializados com responsabilidades limitadas e focadas, coordenados por um orquestrador central ou barramento de mensagens.
- **Agnosticismo de Modelos (LibreChat)**: Implemente uma camada de abstração unificada para interações com LLMs (OpenAI, Anthropic, Gemini, modelos locais). Preveja mecanismos resilientes de tratamento de falhas e fallback automatizado para outros provedores caso a API principal fique indisponível.
- **Engenharia de Habilidades Executáveis (agent-skills)**: Em ambientes automatizados por agentes de desenvolvimento (como Claude Code, Cursor, Antigravity), use especificações formais (`skills/<name>/SKILL.md`) acompanhadas por scripts executáveis dedicados. Isso reduz a dependência de prompts longos e garante consistência na execução de pipelines técnicos.
- **Loops Autônomos de Código (Padrão GNHF)**: Automações que envolvem execução contínua ou noturna de agentes de desenvolvimento devem estruturar fluxos baseados em commits e verificações de integridade granulares. Cada iteração concluída deve gerar um commit git atômico correspondente. Erros ou quebras de build devem acionar automaticamente o rollback (`git reset --hard`) ou iniciar rotinas específicas de auto-reparação antes de novas tentativas.
- **Isolamento Concorrente com Git Worktrees (Padrão GNHF)**: Para executar múltiplos agentes de IA de forma paralela e simultânea no mesmo projeto de software, utilize o isolamento físico oferecido por `git worktree` em vez de múltiplos clones clonados separadamente, evitando conflitos na árvore de trabalho ativa e economizando recursos de disco.
- **Gerenciamento de Memória Piramidal (Padrão TencentDB)**: Estruture a memória e o contexto de agentes de IA de forma hierárquica e piramidal (Progressive Disclosure) em vez de acumular dados planos. Divida em: Conversa bruta L0 (logs pesados guardados em banco externo) → Fatos atômicos L1 (Atoms) → Contextos e cenários de média duração L2 (Scenarios) → Instruções, preferências e perfis de alto nível L3 (Personas). Armazene o topo da pirâmide em Markdown simples para legibilidade humana, e a base em bancos de dados estruturados.
- **Memória Simbólica e Context Offloading (Padrão TencentDB)**: Reduza o consumo de tokens de contexto em sessões longas substituindo históricos brutos de ferramentas por representações simbólicas resumidas (ex: grafos em sintaxe Mermaid mapeando transições com chaves `node_id`). Forneça mecanismos para o agente resgatar logs brutos offloaded sob demanda fazendo consultas com base no `node_id` associado.
- **Infraestruturas de IA Local e Privacidade (Padrão LLMs-local)**: Priorize a infraestrutura de IA local (utilizando motores de inferência eficientes como Ollama, llama.cpp ou Apple MLX) para processamento offline de dados confidenciais ou fluxos internos proprietários, minimizando a dependência de APIs em nuvem.
- **Segurança na Integração Open-Source de IA (Padrão awesome-opencode)**: Ao adotar plugins ou SDKs de desenvolvimento com IA de terceiros, implemente ganchos de sanitização e filtros de contexto locais para evitar o envio inadvertido de chaves de API, segredos ou código proprietário para servidores externos não confiáveis.
- **Sistema de Aprendizado e Reflexão Autônoma (Padrão Claude Reflect System)**: Para evitar que agentes de desenvolvimento de IA repitam repetidamente os mesmos erros lógicos ou de sintaxe em uma sessão, projete camadas locais de persistência (como um banco SQLite) para catalogar assinaturas de erros e correções bem-sucedidas. Antes de propor novos códigos, consulte semanticamente esse histórico para ajustar decisões de codificação.
- **Conectividade Scrapless e Roteamento Sem APIs (Padrão Agent-Reach)**: Agentes de IA que necessitem pesquisar e enriquecer contextos com base em dados de mídias sociais ou repositórios públicos (Twitter, Reddit, YouTube, GitHub, Bilibili) devem priorizar middlewares inteligentes de roteamento e raspagem limpa de dados sem necessidade de dependência direta ou chaves de API dispendiosas, otimizando os custos de infraestrutura de dados da aplicação.
- **Representação de Conhecimento Autodescritivo e Markdown-First (Padrão OKF)**: Estruture bases de conhecimento, memórias organizacionais de IA e manuais técnicos de integração em diretórios minimalistas de arquivos Markdown utilizando frontmatter YAML (`type`, `title`, `description`, `resource`, `tags`) conforme a especificação do Open Knowledge Format. Evite esquemas de dados proprietários ou formatos rígidos de bancos de dados para conhecimento estático. Isso permite que qualquer agente de desenvolvimento de IA ou desenvolvedor humano compreenda a tipagem e o escopo de cada conceito de forma diffable, portátil e autodescritiva diretamente através do sistema de arquivos.


### 2. Processamento Assíncrono e Multimídia
- **Pipelines de Renderização e Mídia (HyperFrames/MoneyPrinterTurbo)**: Processamento pesado de mídia (vídeo, áudio TTS, renderizações complexas) deve ocorrer em segundo plano. Crie pipelines de execução linear desacoplados, validando a integridade dos dados em cada etapa para evitar falhas silenciosas.
- **Processamento Local Pesado (VoxCPM)**: Tarefas locais de machine learning e processamento de áudio/voz de baixa latência devem rodar em workers ou microsserviços dedicados para não bloquear a thread principal do servidor HTTP.
- **Arquiteturas de Extensão Plugáveis e Sandboxed (Padrão JiruHub/BookOrbit)**: Sistemas de coleta de metadados, raspagem ou reprodução de mídias que utilizem plugins externos em JavaScript devem rodar essas extensões em contextos de execução restritos (sandbox como isolated-vm ou iframes sem privilégios), isolando o runtime principal de acessos arbitrários ao sistema de arquivos ou rede. Sincronizações bidirecionais de progresso de leitura (ex: KOReader/Kindle) devem seguir contratos de sincronização idempotentes baseados em timestamps.


### 3. Sistemas Baseados em Eventos e Tempo Real
- **Ingestão Reativa baseada em Workers (Agentic Inbox)**: A ingestão e triagem inicial de eventos externos rápidos (como webhooks de e-mails ou mensagens) deve ocorrer em servidores serverless rápidos ou edge workers leves (ex: Cloudflare Workers), delegando o processamento pesado de IA para filas de execução assíncrona.
- **UIs de Tempo Real (Fincept Terminal)**: Dashboards com atualização de alta frequência de dados devem utilizar WebSockets para transmissão de dados, gerenciando com segurança fallbacks para HTTP polling quando houver perda de conexão.

## Rastreamento, Localização e Operações de Deploy

### 1. Processamento de Geodados e Integração de APIs
- **Uso de Protocolos Abertos (Dawarich)**: Para soluções que lidam com dados de geolocalização e histórico de rotas, priorize o suporte a formatos e integrações padronizadas e abertas (como arquivos GPX, GeoJSON, endpoints OwnTracks e Overland) em vez de projetar aplicações de captura proprietárias mobile complexas.

### 2. Segurança operacional e Backup
- **Segurança de Auto-Update para Dados Críticos**: Sistemas operacionais ou self-hosted que persistam séries temporais densas ou dados históricos sensíveis (ex: logs de localização de anos) devem desencorajar pipelines de atualização automática (auto-updates) sem antes forçar triggers de backup e leitura manual de release notes, minimizando riscos de corrupção ou incompatibilidade de schemas estruturais.

## Comunicação e Mensageria

### 1. Integração de Gateways e Mensageria (OpenWA)
- **Agnosticismo de Infraestrutura e Stack Plugável**: Interfaces e rotinas de backend voltadas para mensageria e gateways de integração devem adotar uma arquitetura plugável via injeção de dependência/variáveis de ambiente, permitindo a substituição transparente de adaptadores de banco de dados (ex: SQLite para PostgreSQL), armazenamento (ex: Local filesystem para S3) e cache (ex: Memory para Redis).
- **Priorização de Ferramentas Open Source e Self-Hosted**: Para evitar custos recorrentes por mensagem e taxas de lock-in de fornecedores (como APIs de WhatsApp empresariais pagas por envio), priorize a implementação e hospedagem de gateways 100% de código aberto e auto-hospedados (como o OpenWA), mantendo auditoria direta e segurança de dados do tráfego.
- **Engenharia Reversa de Protocolos e Conexões WebSocket (Padrão whatsapp-web-reveng)**: Projetos que dependam de conexões reversas ou emulação de protocolos proprietários baseados em WebSockets devem validar rigorosamente os cabeçalhos de handshake (`Origin`, `User-Agent`) e estruturar fluxos estáveis para tratamento de chaves criptográficas simétricas/assimétricas (AES/Curve25519) e reconexão resiliente de sessões.


## Engenharia de Dados e Bancos de Dados

### 1. Representação de Valores Monetários (Financeiro)
- **Proibição de Ponto Flutuante**: Nunca utilize tipos de ponto flutuante nativos do processador ou do banco (como `float`, `double` ou `real`) para armazenar, transferir ou realizar operações aritméticas com valores monetários. Computadores operam em aritmética binária fracionária discreta, o que gera erros acumulados de arredondamento inevitáveis.
- **Tratamento Preciso de Dinheiro**:
  * **Uso de Tipos Decimais Exatos**: Em linguagens de programação, utilize bibliotecas ou tipos de dados nativos com precisão decimal exata e controle explícito sobre o modo de arredondamento (ex: `BigDecimal` no Java, `decimal` no C#, bibliotecas como `decimal.js` no JavaScript/TypeScript e `BCMath` no PHP).
  * **Modelagem em Centavos (Inteiros)**: Alternativamente, manipule e armazene todos os valores financeiros em centavos (inteiros/`int`/`bigint` no banco de dados) e converta para decimal apenas no momento da formatação visual na interface do usuário (ex: 100,32 R$ é tratado como `10032` inteiros).
  * **Tipos de Banco**: No banco de dados relacional, utilize exclusivamente tipos decimais de precisão fixa (como `NUMERIC(precision, scale)` ou `DECIMAL(precision, scale)`) ou guarde em inteiros de alta capacidade (`bigint`). Nunca use tipos que representem dinheiro como strings (`varchar`) ou tipos com comportamento de arredondamento implícito não documentado.

## Aceleração de MVPs via Clones Educacionais (Padrão Clone-Wars)

### 1. Prototipação Arquitetural e Estudos de Caso
- **Aceleração via Estudos de Caso**: Para acelerar o design de novas interfaces ou validar fluxos de UX complexos, utilize a base técnica e padrões arquiteturais de clones open-source estáveis e validados de grandes plataformas de mercado (ex: Spotify, Airbnb, Netflix). Estude suas soluções de gerenciamento de estado e estruturação de rotas para evitar reinventar padrões já maduros.

## Alternativas Open-Source a Serviços Pagos (Padrão Onyx/Perplexica)

### 1. Avaliação de Custo-Benefício em Ferramentas de IA
- **Substituição Planejada de SaaS**: Antes de assinar serviços enterprise de IA (ex: Perplexity Pro ~$40/mês, ChatGPT Enterprise ~$60/mês), avalie sistematicamente alternativas self-hosted com licença MIT/Apache (ex: Onyx, Perplexica, AnythingLLM). A diferença de capacidade técnica geralmente não justifica o custo recorrente em projetos internos ou de uso solo.
- **Separação de Tiers**: Ao usar projetos open-source com edição enterprise paga (ex: Onyx — MIT core vs. pago para SSO/RBAC/Audit), documente explicitamente quais funcionalidades são acessíveis na camada gratuita antes de comprometer o projeto com dependências de features pagas.
- **Agnosticismo de Modelo como Princípio**: Sistemas de chat/RAG devem ser projetados para aceitar múltiplos backends de LLM (Ollama local, OpenAI, Anthropic, Gemini) através de variáveis de ambiente. Isso evita lock-in de provedor e possibilita migração para inferência local quando o volume de API aumentar.

### 2. Infraestrutura de Instalação e Deploy
- **Cautela em Scripts de Instalação One-liner (curl|bash)**: Scripts de instalação executados diretamente de domínios remotos (ex: `curl | bash`, `irm | iex`) devem sempre ser inspecionados localmente antes de execução, mesmo de projetos conhecidos. Mantenha a prática de baixar, ler e somente então executar, especialmente em ambientes com dados de clientes ou segredos de produção.
- **Modo Lite vs. Standard**: Sistemas self-hosted complexos (ex: Onyx Standard com indexação RAG) geralmente requerem substancialmente mais recursos do que modos "lite". Documente requisitos mínimos de hardware (RAM, CPU, GPU) antes de provisionar servidores de produção.
- **Hospedagem Sustentável de Alternativas SaaS (Padrão Deploy Your Own SaaS)**: Avalie sistematicamente catálogos open-source auto-hospedados (como Vaultwarden para Bitwarden, Umami para Analytics, e Nextcloud para armazenamento) para reduzir custos operacionais com ferramentas terceirizadas em novos projetos da empresa ou de clientes, mapeando a infraestrutura Docker-compose e reverse proxies SSL (Caddy, Let's Encrypt) como modelos de implantação padrão.

## Segurança Ofensiva e Auditoria Web (Padrão OWASP/Caido/Web-Check)

### 1. Postura de Segurança em Projetos Web
- **OWASP como Base Mandatória**: Todo projeto web da JAMESYSTEM que exponha formulários, autenticação, upload de arquivos ou APIs deve ser auditado contra o OWASP CheatSheet Series antes de ir para produção. As vulnerabilidades críticas (SQLi, XSS, CSRF, IDOR, SSRF) devem ter contramedidas documentadas no README_DEV do projeto.
- **Auditoria com Proxy Moderno (Padrão Caido)**: Para testes de segurança em APIs e interfaces web internas, prefira proxies de intercepção modernos (ex: Caido) que oferecem melhor DX do que ferramentas legadas. Registre e reproduza requests suspeitos antes de escalar para analistas de segurança.
- **Escopo de Bug Bounty e Recon (Padrão Hacker-Scoper/Web-Check)**: Ao realizar testes de penetração ou recon em sistemas próprios, utilize ferramentas de filtragem de escopo (ex: hacker-scoper) para garantir que apenas alvos autorizados sejam testados e ferramentas de análise de exposição (ex: web-check) para identificar superfícies de ataque antes dos atacantes.
- **Auditoria de Usernames e Threat Intelligence (Padrão Threat Actor Usernames)**: Durante a fase de inteligência e auditoria de vazamento de credenciais, cruze as identidades virtuais (handles/nomes de usuário) de colaboradores com bases globais de atores maliciosos conhecidos (como `threatactorusernames.com`) para evitar ataques de personificação (spoofing) ou identificar infiltrações em canais de comunicação corporativos.
- **Privacidade do Investigador em Reconhecimento (Padrão The OSINT Vault)**: Ao conduzir investigações defensivas ou inteligência de fontes abertas (OSINT) contra potenciais ameaças, utilize ferramentas baseadas inteiramente no lado do cliente (client-side/browser-native) com controle de taxa de requisições e cabeçalhos de referência ocultos (stealth mode). Isso impede que o alvo detecte a origem das consultas ou rastreie os IPs dos analistas através de logs de servidores intermediários.

### 2. IA Aplicada a Segurança Ofensiva
- **Uso Ético e Controlado de AI-Pentest**: Agentes de IA voltados para segurança ofensiva (ex: pentest-ai) devem ser executados exclusivamente em ambientes isolados (labs, VMs sem acesso à internet pública) com escopo explicitamente definido e documentado. Nunca execute ferramentas de pentest automatizadas em alvos de produção sem autorização formal por escrito.
- **Auditoria de Exposição de Ativos Externos (Padrão Pentest Search Engines / Web Check)**: Implemente avaliações de segurança periódicas baseadas em inteligência de ameaças (Threat Intelligence) e OSINT usando motores de busca especializados (Shodan, Censys, FOFA, LeakIX, SOCRadar) para auditar portas expostas, certificados TLS obsoletos e possíveis vazamentos de credenciais ou chaves de API corporativas.
- **Wireless OSINT e Mitigação de Sinais (Padrão WireTapper / WiGle)**: Ao projetar sistemas de IoT ou gateways sem fio corporativos, implemente a minimização de sinais e desativação de broadcasts não-essenciais. Realize varreduras passivas periódicas e correlação espacial de sinais em busca de dispositivos clonados ou espiões na rede física.

## Humanização de Dados e UX de Formatação (Padrão Humanizer)

### 1. Formatação Legível de Dados Técnicos
- **Humanização Obrigatória em Interfaces**: Dados técnicos exibidos para usuários finais (tamanhos de arquivo, durações, datas relativas, contagens) devem sempre ser formatados em linguagem natural legível (ex: "há 3 minutos", "1.2 GB", "há 2 dias") utilizando bibliotecas de humanização em vez de exibir valores brutos em bytes, timestamps Unix ou ISO.
- **Consistência de Locale**: A formatação humanizada deve respeitar o locale do usuário (pt-BR, en-US) de forma centralizada via configuração de aplicação, nunca de forma ad-hoc por componente.

## PKM e Mapeamento de Conhecimento Visual (Padrão Obsidian Mind)

### 1. Organização de Conhecimento Organizacional
- **Mapas Mentais como Ferramenta de Síntese**: Para documentação de arquitetura complexa, fluxos de decisão ou mapeamento de domínios de produto, complemente arquivos de texto com mapas mentais visuais. Prefira formatos portáveis (Mermaid inline em Markdown) para garantir rastreabilidade em Git.
- **PKM sobre Notas Isoladas**: O repositório de padrões e memória organizacional deve ser navegável como grafo de conhecimento, não como diretório de arquivos planos. Cada documento deve referenciar outros documentos relacionados com links relativos.

## Roadmaps de Carreira e Bases Técnicas (Padrão OSSU/Developer-Roadmap)

### 1. Trilhas de Desenvolvimento Técnico
- **Roadmaps Públicos como Referência de Contratação**: Para definir critérios de avaliação técnica de candidatos ou planos de desenvolvimento de times, utilize os roadmaps públicos validados pela comunidade (ex: developer-roadmap.io) como base de referência, adaptando às especificidades do stack da JAMESYSTEM.
- **Currículo Contínuo**: Todo desenvolvedor da equipe deve manter um plano de aprendizado ativo documentado, incluindo progresso em fundamentos de CS (algoritmos, estruturas de dados, sistemas distribuídos) mesmo após a formação inicial. Recursos gratuitos curados (OSSU, Coding Interview University) eliminam a justificativa de custo para lacunas técnicas.


## Padrões de Design e Layout de Interfaces (Padrão CONTROLL / Navegador de Operações)

### 1. Arquitetura de Layout para Sistemas de Alta Produtividade
- **Visão Visual (Navegador de Operações)**: Evite a estrutura tradicional de ERPs baseada em menu lateral estático vertical, painel/dashboard com cards genéricos e atalhos redundantes. O CONTROLL adota um paradigma de **Navegador de Operações** (mistura de Chrome, VSCode, Edge, Cursor e Raycast):
  * **TopBar (32-40px)**: Uma barra horizontal minimalista contendo a marca CONTROLL, seletor de empresa/tenant, busca global integrada e menu de conta do usuário.
  * **Menu Principal do Módulo**: Links horizontais diretos no TopBar com fontes compactas (11px-13px SemiBold) para troca rápida de módulos (Financeiro, Estoque, RH, Oficina, etc.).
  * **Abas de Trabalho (Work Tabs)**: Barra de abas posicionada logo abaixo do TopBar, funcionando exatamente como abas de um navegador (ex: "Clientes ✕ | OS #152 ✕ | Caixa ✕"). Permite ao operador abrir múltiplos cadastros ou operações concorrentes sem perder o progresso ou o contexto visual.
  * **Área Útil Maximizada**: Sem sidebars permanentes largas. Sidebars devem ser puramente contextuais (ex: menu de sub-ações específico de um cadastro aberto) e ocultáveis, otimizando o espaço horizontal útil.
- **Tipografia e Densidade de Informação**: Por ser uma ferramenta intensiva de trabalho, utilize fontes pequenas e alta densidade de dados (tamanhos 11px, 12px, 13px e 14px em SemiBold/Regular) com excelente espaçamento horizontal e pouco desperdício vertical. Evite botões, inputs ou cards excessivamente grandes.
- **Busca Universal Inteligente (Ctrl + K)**: Centralize todas as buscas operacionais em um modal global estilo Command Palette (inspirado em Raycast e VSCode). O usuário deve ser capaz de buscar clientes, produtos, ordens de serviço, relatórios ou configurações com poucos atalhos do teclado.
- **Separação Estrutural de Configurações**:
  * **Conta**: Perfil do usuário, segurança (senha, 2FA), notificações e sessões ativas.
  * **Empresa**: Dados corporativos, filiais, usuários, regras de permissão, planos/assinatura e parâmetros fiscais/certificados.
  * **Avançado**: Banco de dados, controle de logs, backup, auditoria, APIs, webhooks e importações/exportações.

### 2. Dicionário de Segmentos (Business Language)
- **Normalização de Vocabulário**: ERPs multi-segmento devem manter o desacoplamento de termos comerciais por meio de um arquivo único central de idiomas (`lib/business-language.ts`).
  * **Packs de Segmento**: Cada pack mapeia os termos de acordo com o segmento configurado (ex: no segmento `clinica`, cliente é `Paciente` e produto é `Procedimento`; no segmento `oficina`, cliente é `Cliente` e o processo chave é `Ordem de Serviço`).
  * **Variantes de Segmento**: Use a função `normalizeSegment()` para resolver variantes sinônimas (ex: `advogado` resolve para `advocacia`, `psicologo` para `psicologia`).
  * **Linguagem Correta**: Todos os rótulos de interface gerados dinamicamente devem respeitar a ortografia culta da língua portuguesa, contendo acentos, cedilhas e plurais corretos.

## Revisão de Código e Crítica Fundamentada (Padrão Brooks-Lint / Lei de Ferro)

### 1. Formato de Feedback para Mudanças e Codificação
Críticas arquiteturais ou de codificação realizadas durante o processo de pair programming de IA ou revisões de código devem seguir o formato estruturado da **Lei de Ferro (Iron Law)** para garantir justificativa clara e ação corretiva baseada em boas práticas estabelecidas na literatura clássica de engenharia de software (Clean Code, Clean Architecture, Refactoring, The Pragmatic Programmer, Mythical Man-Month):

- **Sintoma (Symptom)**: Descrição objetiva do que o código atual faz e qual padrão incorreto ele apresenta.
- **Origem (Source)**: A fonte conceitual ou o clássico da literatura que condena ou aborda esse padrão de código (ex: *Refactoring, Capítulo 3 - Bad Smells*).
- **Consequência (Consequence)**: O risco técnico, vazamento de memória, acoplamento ou problema de manutenção futura decorrente de manter o sintoma.
- **Solução (Remedy)**: Proposta de refatoração passo a passo ou código revisado que resolve o problema.

## Integrações Fiscais e Emissão de Notas (Padrão SPED-NFe / SEFAZ)

### 1. Diretrizes de Arquitetura e Comunicação Fiscal
Ao integrar sistemas fiscais brasileiros (NF-e, NFC-e, NFS-e) no **ERP Controll** utilizando a biblioteca **SPED-NFe (NFePHP)** ou serviços equivalentes:

- **Desacoplamento e Filas Assíncronas**: A comunicação com os webservices da SEFAZ é inerentemente instável, lenta e sujeita a timeouts. Nunca efetue chamadas síncronas de transmissão de nota fiscal diretamente na thread de requisição do usuário. Utilize filas de processamento assíncrono (ex: RabbitMQ, Redis queues) para enfileirar e processar o lote de XMLs em segundo plano.
- **Segurança de Certificados Digitais**: Certificados digitais (A1/PFX) de clientes e emissores contêm dados altamente sensíveis de assinatura e procuração jurídica. Armazene-os de forma criptografada (ex: criptografia simétrica AES-256) no banco de dados e utilize variáveis de ambiente seguras (Key Vaults) para guarda das chaves de criptografia.
- **Armazenamento de XMLs Autorizados**: A guarda do XML autorizado pela SEFAZ por no mínimo 5 anos é uma obrigação legal fiscal (SPED). Salve o XML assinado e autorizado em serviços de Object Storage redundantes (S3, Cloudflare R2) e registre apenas o caminho/URI no banco de dados.
- **Monitoramento de Webservices e Validação Sandbox (Padrão TecnoSpeed)**: Em rotinas de depuração de rejeições ou erros de schemas na SEFAZ, utilize validadores de XML externos e painéis de status de terceiros (ex: TecnoSpeed Ferramentas) para verificar se o erro provém de incompatibilidade de layout (schemas XML desatualizados) ou instabilidades generalizadas no servidor autorizador da UF de destino, evitando alterações desnecessárias no parser interno de XML.


## Otimização de Ambientes de Desenvolvimento e Desempenho Local (Padrão optimizerDuck)

### 1. Preparação de Estações Windows para Desenvolvimento
- **Minimização de Overhead e Telemetria (Padrão optimizerDuck)**: Ao configurar sistemas locais de desenvolvimento executando Windows 10/11 que servirão para compilação e inferência local (Docker, bancos de dados relacionais, IA local/Ollama), desative serviços de telemetria desnecessários, tarefas agendadas em segundo plano de coleta de dados e bloatware corporativo pré-instalado. Isso maximiza os ciclos de CPU e a memória RAM disponíveis para as tarefas reais de desenvolvimento.
- **Ponto de Restauração Obrigatório**: Como regra de segurança absoluta antes de aplicar qualquer tweak profundo de registro ou script de otimização automatizado (ex: optimizerDuck, Sophia Script), crie um Ponto de Restauração do Sistema (`systempropertiesprotection`). Isso garante a reversibilidade total e imediata caso serviços essenciais de rede, segurança ou autenticação do Windows sejam afetados.
- **Auditoria de Tweaks**: As otimizações aplicadas devem ser reversíveis e bem-documentadas. Evite otimizadores opacos que aplicam scripts sem detalhar quais chaves de registro estão sendo alteradas.

### 2. Preservação de Hardware (SSDs) e Telemetria de IA
- **Objetivo**: Evitar escrita local desnecessária causada por níveis de diagnóstico excessivos em ferramentas de IA, sem remover dados necessários para suporte, segurança, auditoria ou recuperação de sessões.
- **Medir Antes de Intervir**: Tamanho absoluto de um arquivo não comprova desgaste anormal. Registre tamanho inicial, tamanho final e período de observação para identificar crescimento contínuo incompatível com o uso real. No Windows, use o exemplo abaixo com a ferramenta fechada ou em uso normal, sem alterar arquivos:
  ```powershell
  Get-ChildItem "$HOME\.codex", "$env:APPDATA\Cursor" -Recurse -File -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -match 'log|trace|sqlite|wal' } |
    Sort-Object Length -Descending |
    Select-Object -First 30 FullName, Length, LastWriteTime
  ```
- **Preferir Configuração Suportada**: Mantenha `trace` e `debug` desativados no uso cotidiano. No Codex CLI e app-server, `RUST_LOG` controla a verbosidade; use `error` ou `warn` e habilite níveis detalhados apenas durante diagnóstico com duração definida. No Cursor e em outras ferramentas, use primeiro as configurações documentadas de log, telemetria, retenção e limpeza da versão instalada.
  ```powershell
  $env:RUST_LOG = 'warn'
  codex
  ```
- **Retenção e Limpeza**: Feche completamente a aplicação antes de arquivar ou excluir logs. Preserve uma amostra recente quando houver erro em investigação e automatize limpeza apenas de formatos documentados como descartáveis. Nunca apague arquivos de sessão, credenciais, configuração ou bancos cujo papel não tenha sido confirmado.
- **Não Alterar Bancos Internos**: É proibido adicionar triggers, editar tabelas ou bloquear gravações diretamente em bancos SQLite internos do Codex, Cursor ou ferramentas equivalentes. Nomes como `logs_2.sqlite`, schemas e contratos de persistência são detalhes internos sujeitos a mudança; a alteração pode causar corrupção, perda de diagnóstico ou falha após atualização.
- **Escalonamento**: Se a escrita continuar excessiva com log em `warn`/`error`, atualize a ferramenta, reproduza o problema por período curto, guarde métricas de crescimento e versão e abra um relatório no canal oficial do fornecedor. Uma mitigação externa temporária deve ser reversível, documentada e testada em cópia antes de uso.
- **Quando Não Aplicar**: Não reduza logs obrigatórios de produção, trilhas de auditoria, eventos de segurança ou diagnósticos solicitados pelo suporte. A regra trata somente de telemetria local excessiva de ferramentas de desenvolvimento.
- **Referência Oficial do Codex**: Consulte [Environment variables](https://developers.openai.com/codex/environment-variables) para os níveis aceitos por `RUST_LOG` e o comportamento documentado dos diagnósticos locais.


## Modelos de Aplicativos e Identidade (App Models)

Para maximizar a consistência, a segurança e a portabilidade dos produtos sob a governança da JAMESYSTEM, o desenvolvimento de novos aplicativos deve seguir os modelos oficiais:

- **Desktop**: O padrão oficial é o **Tauri** (Rust + Web Stack da JAMESYSTEM). Ele elimina o overhead do Electron, oferecendo excelente performance, leveza e comunicação segura via IPC.
- **Celular (Mobile Nativo)**: O padrão oficial é o **React Native + Expo** (TypeScript). Ele viabiliza o compartilhamento de tipos e lógica com a stack web, além de acesso direto a chaves de criptografia e biometria do dispositivo.
- **Híbrido (PWA + Capacitor)**: O padrão oficial é o **Next.js PWA + Capacitor**. Recomendado para deploy multiplataforma imediato a partir de uma base web já existente.
- **A Base de Segurança**: Qualquer que seja o modelo escolhido, é mandatório seguir práticas estritas de criptografia local em repouso (SecureStore/Keychain), tráfego seguro (TLS Pinning) and mitigação de vulnerabilidades (CSP, higienização de inputs e tratamento de tokens JWT/OAuth).

Para obter as diretrizes detalhadas de arquitetura, implementação e comandos de inicialização (boilerplates), consulte o manual [app-models.md](references/app-models.md).


## Arquitetura Offline-First e SaaS Adaptativo (Padrões do ERP Controll)

Com base nas decisões estratégicas do projeto interno **ERP Controll**, os sistemas comerciais sob governança da JAMESYSTEM focados em pequenos e médios negócios devem seguir as seguintes diretrizes arquiteturais:

### 1. Sobrevivência Offline e Transição de Perfil
- **SQLite como Coração da Operação**: Em pontos de venda ou operação direta com o cliente, o banco de dados local (`SQLite` via Electron/Tauri) deve ser o motor principal. O sistema nunca pode travar ou bloquear uma venda por queda de internet.
- **Nuvem como Retaguarda Opcional**: O `Supabase` ou equivalente atua como camada de backup, espelhamento remoto (Cloud) e Dashboard administrativo web, recebendo sincronizações do banco local.
- **Crescimento Transparente (CPF -> CNPJ)**: Todo usuário deve ser provisionado tanto localmente quanto na nuvem (Auth) desde o dia zero, facilitando o upgrade de um profissional autônomo (CPF) para empresa (CNPJ) sem necessidade de migrações dolorosas.

### 2. Design de Sistema Adaptativo (Motor != Segmento)
- **Dicionário de Segmentos Reforçado**: A arquitetura do sistema não deve ser fragmentada por ramo de atividade. Em vez disso, constroem-se **Motores Operacionais Curingas** (ex: Arquitetura movida a Agenda, movida a Ordens de Serviço, movida a Varejo).
- O cliente, ao selecionar seu ramo (Advocacia, Borracharia, Barbearia), engatilha uma injeção de terminologias e regras visuais que mascaram o ERP. O "Motor de Serviço" vai exibir *Processos e Audiências* para o advogado, mas *Veículos e Orçamentos* para o mecânico. O sistema se molda a quem o cliente é.

### 3. Integração Agnóstica e Open Finance (Padrão Strategy)
- Nunca acople regras de negócio do núcleo a marcas ou bibliotecas específicas de hardware/APIs. Impressoras, leitores, WhatsApp e afins devem usar o padrão Strategy (provedores intercambiáveis).
- **Automação Financeira**: Prefira usar o **Open Finance regulado** (via integrações de webhooks na nuvem) como via principal e automatizada de conciliação bancária, deixando os antigos uploads de OFX/CNAB apenas como recursos manuais de contingência.
