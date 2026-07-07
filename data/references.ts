export interface Reference {
  id: string;
  name: string;
  url: string;
  category: string;
  section: string;
  description: string;
  tags: string[];
  keywords: string[];
  manual?: string;
  cost?: 'free' | 'paid' | 'freemium';
}

export const references: Reference[] = [
  // CORE
  {
    id: "cs249r",
    name: "Harvard CS249r",
    url: "https://github.com/harvard-edge/cs249r_book",
    category: "Arquitetura",
    section: "CORE",
    description: "Machine Learning Systems - MIT Press textbook e curriculo integrado",
    tags: ["arquitetura", "engenharia", "trade-offs", "sistemas", "ml"],
    keywords: ["harvard", "machine learning", "sistemas", "arquitetura de software", "engenharia", "trade-offs", "textbook", "livro", "curso", "educacao", "ml systems", "tinytorch", "edge", "embedded"]
  },
  {
    id: "filipe-deschamps",
    name: "Filipe Deschamps",
    url: "https://medium.com/@filipedeschamps",
    category: "Principios",
    section: "CORE",
    description: "Simplicidade, pragmatismo, evitar overengineering",
    tags: ["principios", "simplicidade", "comunicacao", "educacao"],
    keywords: ["filipe", "deschamps", "simplicidade", "pragmatismo", "overengineering", "principios", "comunicacao", "educacao", "conteudo", "youtube", "dev", "desenvolvimento", "boas praticas"]
  },
  {
    id: "cai",
    name: "CAI",
    url: "https://github.com/aliasrobotics/cai",
    category: "Governanca IA",
    section: "CORE",
    description: "Cybersecurity AI - framework para agents de seguranca",
    tags: ["governanca", "observabilidade", "seguranca", "agents", "ia"],
    keywords: ["cai", "cybersecurity", "seguranca", "ai security", "governanca", "observabilidade", "pentest", "hacking", "ctf", "vulnerabilidade", "automation", "autonomia", "alias robotics"]
  },
  {
    id: "seance",
    name: "Seance",
    url: "https://github.com/no1msd/seance",
    category: "Context Engineering",
    section: "CORE",
    description: "Contexto, memoria, recuperacao de conhecimento",
    tags: ["contexto", "memoria", "context-engineering"],
    keywords: ["seance", "contexto", "context engineering", "memoria", "recuperacao", "knowledge", "contexto antes de acao", "context before action", "memoria operacional"]
  },
  // ERP
  {
    id: "modernwms",
    name: "ModernWMS",
    url: "https://github.com/fjykTec/ModernWMS",
    category: "ERP",
    section: "ERP",
    description: "Sistema open source de gerenciamento de armazem (WMS)",
    tags: ["estoque", "operacoes", "logistica", "workflow", "erp"],
    keywords: ["modernwms", "wms", "warehouse", "armazem", "estoque", "logistica", "erp", "sistema empresarial", "gestao de estoque", "recebimento", "picking", "shipping", "inventario"]
  },
  {
    id: "isoflow",
    name: "Isoflow",
    url: "https://github.com/markmanx/isoflow",
    category: "ERP",
    section: "ERP",
    description: "Fluxos, BPM, processos",
    tags: ["fluxos", "bpm", "processos", "diagramas"],
    keywords: ["isoflow", "fluxos", "bpm", "processos", "diagramas", "mapeamento", "workflow", "operacional", "fluxograma", "business process"]
  },
  {
    id: "databasus",
    name: "Databasus",
    url: "https://github.com/databasus/databasus",
    category: "ERP",
    section: "ERP",
    description: "PostgreSQL backup tool com PITR e verificacao",
    tags: ["dados", "modelagem", "backup", "governanca", "postgresql"],
    keywords: ["databasus", "backup", "postgresql", "mysql", "mongodb", "banco de dados", "pit recovery", "verificacao", "restore", "dados", "modelagem", "governanca", "devops"]
  },
  {
    id: "firefly-iii",
    name: "Firefly III",
    url: "https://github.com/firefly-iii/firefly-iii",
    category: "ERP",
    section: "ERP",
    description: "Sistema de financas pessoais self-hosted — controle de contas, despesas e relatorios financeiros / DRE (🟢 Free)",
    tags: ["financeiro", "contabilidade", "fluxo-de-caixa", "auditoria", "dre"],
    keywords: ["firefly", "financas", "contabilidade", "dinheiro", "orcamento", "budget", "double entry", "auditoria", "pessoal", "self-hosted", "fluxo de caixa", "banco", "dre"]
  },
  {
    id: "mcp-toolbox",
    name: "MCP Toolbox",
    url: "https://github.com/googleapis/mcp-toolbox",
    category: "ERP",
    section: "ERP",
    description: "Tool Layer e integracoes IA",
    tags: ["tool-layer", "business-tools", "integracoes", "ia"],
    keywords: ["mcp", "toolbox", "tool layer", "ferramentas", "integracoes", "business tools", "api", "agents", "model context protocol", "google"]
  },
  // MEMORIA
  {
    id: "memoh",
    name: "Memoh",
    url: "https://github.com/memohai/Memoh",
    category: "Memoria",
    section: "MEMORIA",
    description: "Memoria organizacional",
    tags: ["memoria", "organizacional", "knowledge"],
    keywords: ["memoh", "memoria", "organizacional", "conhecimento", "knowledge management", "pkm", "memoria de trabalho", "notas"]
  },
  {
    id: "memanto",
    name: "Memanto",
    url: "https://github.com/moorcheh-ai/memanto",
    category: "Memoria",
    section: "MEMORIA",
    description: "Agent Memory e Long Term Memory",
    tags: ["agent-memory", "long-term-memory", "memoria"],
    keywords: ["memanto", "memoria", "agent memory", "long term", "persistencia", "sessoes", "contexto entre sessoes", "lembrar", "historico"]
  },
  {
    id: "kwipu",
    name: "Kwipu",
    url: "https://github.com/benmaster82/Kwipu",
    category: "Memoria",
    section: "MEMORIA",
    description: "Knowledge Graph e relacionamentos",
    tags: ["knowledge-graph", "relacionamentos", "analytics"],
    keywords: ["kwipu", "knowledge graph", "grafo", "relacionamentos", "entidades", "conexoes", "analytics", "dados", "exploracao"]
  },
  // UX
  {
    id: "ui-ux-pro-max",
    name: "UI UX Pro Max",
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    category: "UX",
    section: "UX",
    description: "UX Review e interface",
    tags: ["ux-review", "interface", "design"],
    keywords: ["ui ux", "pro max", "review", "avaliacao", "interface", "design", "usuario", "experiencia", "usabilidade", "skill"]
  },
  {
    id: "godot-2d",
    name: "Godot Make Professional 2D Games",
    url: "https://github.com/gdquest-demos/godot-make-pro-2d-games",
    category: "UX",
    section: "UX",
    description: "Polish, refinamento e qualidade",
    tags: ["polish", "refinamento", "qualidade", "games"],
    keywords: ["godot", "2d games", "games", "polish", "refinamento", "qualidade", "game dev", "jogos", "engine", "gdquest"]
  },
  // IA
  {
    id: "openclaw",
    name: "OpenClaw Skills",
    url: "https://github.com/LeoYeAI/openclaw-master-skills",
    category: "IA",
    section: "IA",
    description: "Skills reutilizaveis para agents",
    tags: ["skills", "agents", "reutilizavel"],
    keywords: ["openclaw", "skills", "agents", "reutilizavel", "capacidades", "ferramentas", "modular", "composicao", "master skills"]
  },
  {
    id: "application-skills",
    name: "Application Skills",
    url: "https://github.com/membranedev/application-skills",
    category: "IA",
    section: "IA",
    description: "Skills de aplicacao",
    tags: ["skills", "aplicacao", "agents"],
    keywords: ["application skills", "skills", "aplicacao", "dominio", "negocio", "business logic", "capacidades", "agents"]
  },
  {
    id: "ai-agents-beginners",
    name: "AI Agents for Beginners",
    url: "https://github.com/microsoft/ai-agents-for-beginners",
    category: "IA",
    section: "IA",
    description: "Curso Microsoft de AI Agents",
    tags: ["educacao", "agents", "fundamentos"],
    keywords: ["ai agents", "beginners", "iniciantes", "curso", "microsoft", "educacao", "fundamentos", "aprendizado", "tutorial", "basico"]
  },
  {
    id: "superclaude",
    name: "SuperClaude",
    url: "https://github.com/SuperClaude-Org/SuperClaude_Framework",
    category: "IA",
    section: "IA",
    description: "Framework para orquestracao de agents",
    tags: ["orquestracao", "agents", "framework"],
    keywords: ["superclaude", "orquestracao", "agents", "framework", "claude", "supervisor", "workflow", "multi-agent", "equipe"]
  },
  {
    id: "mini-swe-agent",
    name: "mini-swe-agent",
    url: "https://github.com/SWE-agent/mini-swe-agent",
    category: "IA",
    section: "IA",
    description: "Agent de engenharia de software minimalista",
    tags: ["engenharia", "automacao", "bug-fix"],
    keywords: ["mini swe", "software engineering", "agent", "engenharia", "bug", "issue", "patch", "manutencao", "codigo", "minimalista", "swe bench"]
  },
  {
    id: "awesome-evolving",
    name: "Awesome Self-Evolving Agents",
    url: "https://github.com/EvoAgentX/Awesome-Self-Evolving-Agents",
    category: "IA",
    section: "IA",
    description: "Radar de agents auto-evolutivos",
    tags: ["auto-evolucao", "radar", "agents"],
    keywords: ["awesome", "self-evolving", "auto-evolucao", "agents", "lista", "curadoria", "tendencias", "radar", "pesquisa"]
  },
  {
    id: "genesis-agi",
    name: "GENesis AGI",
    url: "https://github.com/WingedGuardian/GENesis-AGI",
    category: "IA",
    section: "IA",
    description: "Framework experimental AGI",
    tags: ["agi", "experimental", "autonomia"],
    keywords: ["genesis", "agi", "artificial general intelligence", "experimental", "autonomia", "auto-desenvolvimento", "evolucao"]
  },
  {
    id: "500-agents",
    name: "500 AI Agents Projects",
    url: "https://github.com/ashishpatel26/500-AI-Agents-Projects",
    category: "IA",
    section: "IA",
    description: "500 projetos de AI Agents",
    tags: ["projetos", "radar", "agents"],
    keywords: ["500", "ai agents", "projetos", "lista", "exemplos", "inspiracao", "radar", "coleta", "catalogo"]
  },
  // INFRA
  {
    id: "runtipi",
    name: "Runtipi",
    url: "https://github.com/runtipi/runtipi",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Homeserver orchestrator",
    tags: ["self-hosting", "orquestracao", "docker"],
    keywords: ["runtipi", "homeserver", "self-hosting", "orquestracao", "docker", "apps", "deploy", "facil", "infraestrutura", "pessoal"]
  },
  {
    id: "cactus",
    name: "Cactus",
    url: "https://github.com/cactus-compute/cactus",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Escalabilidade e recursos",
    tags: ["escalabilidade", "infraestrutura"],
    keywords: ["cactus", "escalabilidade", "recursos", "performance", "infraestrutura", "eficiencia", "computacao"]
  },
  {
    id: "traccar",
    name: "Traccar",
    url: "https://github.com/traccar/traccar",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "GPS Tracking System",
    tags: ["gps", "tracking", "iot"],
    keywords: ["traccar", "gps", "rastreamento", "tracking", "frotas", "veiculos", "iot", "localizacao", "telemetria"]
  },
  {
    id: "qualcomm-hub",
    name: "Qualcomm AI Hub",
    url: "https://github.com/qualcomm/ai-hub-models",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Modelos de AI para dispositivos moveis",
    tags: ["edge-ai", "mobile", "models"],
    keywords: ["qualcomm", "ai hub", "edge ai", "mobile", "dispositivos moveis", "modelos", "on-device", "iot", "local"]
  },
  {
    id: "prism-desktop",
    name: "Prism Desktop",
    url: "https://github.com/lasselian/prism-desktop",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Framework desktop cross-platform",
    tags: ["desktop", "cross-platform"],
    keywords: ["prism", "desktop", "cross platform", "aplicativo", "windows", "mac", "linux", "native", "framework"]
  },
  {
    id: "deadreckoning",
    name: "DeadReckoning",
    url: "https://github.com/nisargnp/DeadReckoning",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Offline First e resiliencia",
    tags: ["offline", "resiliencia", "mobile"],
    keywords: ["dead reckoning", "offline", "offline first", "resiliencia", "mobile", "sem internet", "fallback", "reconexao"]
  },
  {
    id: "flightgear",
    name: "FlightGear",
    url: "https://github.com/FlightGear/flightgear",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Open source flight simulator (25+ anos)",
    tags: ["simulacao", "longevidade", "open-source"],
    keywords: ["flightgear", "simulador", "voo", "flight", "simulator", "open source", "longevidade", "aviacao", "comunidade"]
  },
  // DADOS
  {
    id: "tablecruncher",
    name: "TableCruncher",
    url: "https://github.com/Tablecruncher/tablecruncher",
    category: "Dados",
    section: "DADOS",
    description: "Analise de dados tabulares",
    tags: ["dados", "tabular", "analise"],
    keywords: ["tablecruncher", "dados", "tabela", "tabular", "analise", "csv", "excel", "planilha", "processamento"]
  },
  {
    id: "ffn",
    name: "FFN",
    url: "https://github.com/pmorissette/ffn",
    category: "Dados",
    section: "DADOS",
    description: "KPIs, metricas e performance financeira",
    tags: ["kpi", "metricas", "performance", "financeiro"],
    keywords: ["ffn", "kpi", "metricas", "performance", "financeiro", "indicadores", "analise", "dados", "dashboard"]
  },
  {
    id: "stirrup",
    name: "Stirrup",
    url: "https://github.com/ArtificialAnalysis/Stirrup",
    category: "Dados",
    section: "DADOS",
    description: "Automacao de pipelines de dados",
    tags: ["automacao", "pipeline", "dados"],
    keywords: ["stirrup", "pipeline", "dados", "automacao", "etl", "processamento", "fluxo", "workflow", "devops"]
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    url: "https://github.com/tensorflow/tensorflow",
    category: "Dados",
    section: "DADOS",
    description: "Framework de Machine Learning",
    tags: ["ml", "ai", "framework", "dados"],
    keywords: ["tensorflow", "machine learning", "ml", "deep learning", "neural networks", "google", "modelos", "treinamento", "tensor"]
  },
  // SEGURANCA
  {
    id: "dirsearch",
    name: "Dirsearch",
    url: "https://github.com/maurosoria/dirsearch",
    category: "Seguranca",
    section: "SEGURANCA",
    description: "Surface review e recon",
    tags: ["seguranca", "recon", "pentest"],
    keywords: ["dirsearch", "diretorios", "recon", "reconnaissance", "pentest", "seguranca", "enumeracao", "web"]
  },
  {
    id: "proxybridge",
    name: "ProxyBridge",
    url: "https://github.com/InterceptSuite/ProxyBridge",
    category: "Seguranca",
    section: "SEGURANCA",
    description: "Gateways e proxies seguros",
    tags: ["proxy", "gateway", "seguranca"],
    keywords: ["proxybridge", "proxy", "gateway", "intercept", "seguranca", "interceptacao", "trafego", "networking"]
  },
  {
    id: "malicious-pdf",
    name: "Malicious PDF",
    url: "https://github.com/jonaslejon/malicious-pdf",
    category: "Seguranca",
    section: "SEGURANCA",
    description: "Threat modeling com PDFs",
    tags: ["threat-modeling", "pdf", "seguranca"],
    keywords: ["malicious", "pdf", "threat modeling", "ameacas", "seguranca", "analise", "documentos", "ataque"]
  },
  {
    id: "claude-legal",
    name: "Claude for Legal",
    url: "https://github.com/anthropics/claude-for-legal",
    category: "Seguranca",
    section: "SEGURANCA",
    description: "Analise juridica e compliance",
    tags: ["legal", "compliance", "juridico"],
    keywords: ["claude legal", "juridico", "compliance", "advogado", "lei", "regulatorio", "documentos juridicos", "anthropic"]
  },
  // SEO
  {
    id: "geo-seo",
    name: "Geo SEO Claude",
    url: "https://github.com/zubair-trabzada/geo-seo-claude",
    category: "SEO",
    section: "SEO",
    description: "SEO local e geolocalizacao",
    tags: ["seo", "local", "geolocalizacao"],
    keywords: ["geo seo", "seo", "local", "geolocalizacao", "maps", "google", "posicionamento", "busca", "marketing"]
  },
  {
    id: "show-me-money",
    name: "Show Me The Money",
    url: "https://github.com/iamzifei/show-me-the-money",
    category: "SEO",
    section: "SEO",
    description: "Monetizacao e modelos de receita",
    tags: ["monetizacao", "receita", "saas"],
    keywords: ["show me the money", "monetizacao", "receita", "dinheiro", "pagamento", "modelo de negocio", "saas", "preco"]
  },
  // MIDIA
  {
    id: "usesend",
    name: "UseSend",
    url: "https://github.com/usesend/useSend",
    category: "Midia",
    section: "MIDIA",
    description: "Notificacoes e comunicacao",
    tags: ["notificacoes", "comunicacao"],
    keywords: ["usesend", "notificacoes", "comunicacao", "alertas", "mensagens", "email", "push", "envio"]
  },
  {
    id: "ai-humanizer",
    name: "AI Text Humanizer",
    url: "https://github.com/DadaNanjesha/AI-Text-Humanizer-App",
    category: "Midia",
    section: "MIDIA",
    description: "Clareza textual e copywriting",
    tags: ["texto", "copywriting", "humanizer"],
    keywords: ["ai humanizer", "texto", "copywriting", "humanizar", "natural", "escrita", "conteudo", "marketing"]
  },
  {
    id: "generative-manim",
    name: "Generative Manim",
    url: "https://github.com/marcelo-earth/generative-manim",
    category: "Midia",
    section: "MIDIA",
    description: "Animacoes e conteudo educativo",
    tags: ["animacoes", "educacao", "manim"],
    keywords: ["generative manim", "animacoes", "educacao", "video", "matematica", "visualizacao", "conteudo", "youtube"]
  },
  // OPEN SOURCE
  {
    id: "invidious",
    name: "Invidious",
    url: "https://github.com/iv-org/invidious",
    category: "Open Source",
    section: "OPEN-SOURCE",
    description: "Front-end alternativo ao YouTube",
    tags: ["youtube", "soberania", "privacidade"],
    keywords: ["invidious", "youtube", "alternativo", "front-end", "privacidade", "soberania", "videos", "sem anuncios"]
  },
  // ESPECIALIZADOS
  {
    id: "opendronemap",
    name: "OpenDroneMap",
    url: "https://github.com/OpenDroneMap/ODM",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Mapeamento e fotogrametria com drones",
    tags: ["drones", "mapas", "gis", "fotogrametria"],
    keywords: ["opendronemap", "drone", "mapas", "gis", "fotogrametria", "imagens aereas", "cartografia", "3d", "terreno"]
  },
  {
    id: "medical-research",
    name: "Medical Research Skills",
    url: "https://github.com/aipoch/medical-research-skills",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Pesquisa medica",
    tags: ["saude", "pesquisa", "medico"],
    keywords: ["medical research", "pesquisa", "saude", "medico", "clinica", "ciencia", "biomedicina", "dados"]
  },
  {
    id: "go-ios",
    name: "Go-iOS",
    url: "https://github.com/danielpaulus/go-ios",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Ferramentas para iOS em Go",
    tags: ["ios", "mobile", "go"],
    keywords: ["go ios", "ios", "iphone", "apple", "ferramentas", "mobile", "go", "golang"]
  },
  {
    id: "kohaku",
    name: "KohakuTerrarium",
    url: "https://github.com/Kohaku-Lab/KohakuTerrarium",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Simulacao visual",
    tags: ["simulacao", "visual", "criativo"],
    keywords: ["kohaku", "terrarium", "simulacao", "visual", "art", "criativo", "arte", "ecossistema"]
  },
  {
    id: "clashmac",
    name: "ClashMac",
    url: "https://github.com/666OS/ClashMac",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Proxy e networking para Mac",
    tags: ["proxy", "networking", "mac"],
    keywords: ["clash", "mac", "proxy", "vpn", "networking", "macos", "apple", "conexao"]
  },
  {
    id: "espectre",
    name: "Espectre",
    url: "https://github.com/francescopace/espectre",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Performance e profiling",
    tags: ["performance", "profiling", "otimizacao"],
    keywords: ["espectre", "performance", "profiling", "otimizacao", "velocidade", "analise", "benchmark", "lento", "melhorar"]
  },
  {
    id: "dia2",
    name: "Dia2",
    url: "https://github.com/nari-labs/dia2",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Diagramas e documentacao visual",
    tags: ["diagramas", "documentacao"],
    keywords: ["dia2", "diagramas", "documentacao", "visual", "desenho", "fluxo", "esquema", "mapa"]
  },
  {
    id: "ai-cloner",
    name: "AI Website Cloner",
    url: "https://github.com/JCodesMore/ai-website-cloner-template",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Template para clonagem de sites com IA",
    tags: ["clonagem", "template", "benchmark"],
    keywords: ["ai cloner", "clonagem", "website", "site", "copiar", "replicar", "template", "benchmark", "comparar"]
  },
  // JAMESYSTEM
  {
    id: "jamesystem-site",
    name: "JAMESYSTEM",
    url: "https://jamesystem.vercel.app/",
    category: "Portfolio",
    section: "JAMESYSTEM",
    description: "Site oficial JAMESYSTEM - produtos, aplicativos e softwares",
    tags: ["portfolio", "produtos", "site oficial", "marca"],
    keywords: ["jamesystem", "portfolio", "produtos", "apps", "site"]
  },
  {
    id: "erp-controll",
    name: "ERP Controll",
    url: "https://jamesystem.vercel.app/",
    category: "ERP",
    section: "JAMESYSTEM",
    description: "Sistema ERP empresarial completo - gestao de estoque, financeiro, relatorios, DRE e emissao de NFSe (em desenvolvimento)",
    tags: ["erp", "empresarial", "gestao", "financeiro", "estoque", "nfse", "dre", "api"],
    keywords: ["erp controll", "controll", "erp", "sistema empresarial", "gestao", "empresa", "controle", "administracao", "nfse", "dre", "nota fiscal", "faturamento", "contabilidade", "api"]
  },
  {
    id: "ponto-facil",
    name: "Ponto Facill",
    url: "https://github.com/jamesismos/PontoFacill.Jamesystem",
    category: "RH",
    section: "JAMESYSTEM",
    description: "Sistema de ponto eletronico e gestao de jornada",
    tags: ["ponto", "rh", "jornada", "horas", "trabalhista"],
    keywords: ["ponto facill", "ponto eletronico", "batida de ponto", "jornada", "horas extras", "folha de ponto", "marcacao"]
  },
  {
    id: "skillsv",
    name: "SkillsV",
    url: "https://jamesystem.vercel.app/",
    category: "Educacao",
    section: "JAMESTECH",
    description: "Plataforma de skills e desenvolvimento profissional",
    tags: ["skills", "educacao", "cursos", "carreira", "aprendizado"],
    keywords: ["skillsv", "skills v", "habilidades", "competencias", "desenvolvimento", "capacitacao", "treinamento"]
  },
  {
    id: "onze-vidas",
    name: "Onze Vidas",
    url: "https://jamesystem.vercel.app/",
    category: "Social",
    section: "JAMESTECH",
    description: "Projeto social e comunitario Onze Vidas",
    tags: ["social", "comunidade", "impacto", "solidariedade"],
    keywords: ["onze vidas", "social", "comunitario", "projeto social", "solidariedade", "ajuda"]
  },
  {
    id: "jamesystem-vaicomigo",
    name: "VaiComigo",
    url: "https://github.com/jamesismos/VaiComigo-",
    category: "Mobilidade",
    section: "JAMESTECH",
    description: "APP de mobilidade urbana - compartilhamento de transporte",
    tags: ["mobilidade", "transporte", "urbano", "app"],
    keywords: ["vaicomigo", "vai comigo", "mobilidade", "transporte", "urbano", "carona", "compartilhamento"]
  },
  {
    id: "jamesystem-vigiadeposto",
    name: "Vigia de Posto",
    url: "https://github.com/jamesismos/vigiadeposto",
    category: "Utilidade",
    section: "JAMESTECH",
    description: "Monitoramento de precos de combustivel em postos",
    tags: ["combustivel", "posto", "monitoramento", "preco", "app"],
    keywords: ["vigia de posto", "combustivel", "gasolina", "etanol", "diesel", "preco", "posto de gasolina"]
  },
  {
    id: "jamesystem-ifidie",
    name: "IfIDie",
    url: "https://github.com/jamesismos/IfIdie..",
    category: "Utilidade",
    section: "JAMESTECH",
    description: "Plataforma de legado digital e ultimas vontades",
    tags: ["legado", "digital", "testamento", "vontade"],
    keywords: ["if i die", "se eu morrer", "legado", "digital", "testamento", "ultimas vontades", "heranca"]
  },
  // JAMESTECH
  {
    id: "jamestech-site",
    name: "JAMESTECH",
    url: "https://jamestechbr.vercel.app/",
    category: "Portfolio",
    section: "JAMESTECH",
    description: "JAMESTECH - empresa, servicos e consultoria de tecnologia",
    tags: ["portfolio", "servicos", "site oficial", "empresa"],
    keywords: ["jamestech", "portfolio", "empresa", "consultoria", "servicos", "negocios"]
  },
  {
    id: "jamestech-calcular-rescisao",
    name: "Calcular Minha Rescisao",
    url: "https://jamestechbr.vercel.app/",
    category: "Calculadora",
    section: "JAMESTECH",
    description: "Calculadora de rescisao trabalhista - CLT",
    tags: ["calculo", "rescisao", "trabalhista", "clt", "direitos"],
    keywords: ["calcular rescisao", "rescisao", "trabalhista", "clt", "demissao", "fgts", "ferias", "decimo terceiro", "calculo"]
  },
  {
    id: "jamestech-calcular-inss",
    name: "Calcular INSS",
    url: "https://jamestechbr.vercel.app/",
    category: "Calculadora",
    section: "JAMESTECH",
    description: "Calculadora de contribuicao INSS e aposentadoria",
    tags: ["calculo", "inss", "aposentadoria", "previdencia", "contribuicao"],
    keywords: ["calcular inss", "inss", "aposentadoria", "previdencia", "contribuicao", "beneficio", "salario"]
  },
  {
    id: "jamestech-juros-abusivos",
    name: "Tem Juros Abusivos?",
    url: "https://jamestechbr.vercel.app/",
    category: "Calculadora",
    section: "JAMESTECH",
    description: "Analise de juros abusivos em contratos e emprestimos",
    tags: ["calculo", "juros", "abusivo", "financeiro", "emprestimo"],
    keywords: ["juros abusivos", "juros", "abusivo", "emprestimo", "financiamento", "banco", "taxa", "analise"]
  },
  {
    id: "jamestech-imc",
    name: "Calculadora IMC",
    url: "https://github.com/jamesismos/calculadora-top-imc",
    category: "Calculadora",
    section: "JAMESTECH",
    description: "Calculadora de Indice de Massa Corporal (IMC)",
    tags: ["calculo", "imc", "saude", "peso", "altura"],
    keywords: ["calculadora imc", "imc", "indice de massa corporal", "peso", "altura", "saude", "obesidade"]
  },
  {
    id: "jamestech-agenciawase",
    name: "Agencia Wase",
    url: "https://github.com/jamesismos/agenciawase",
    category: "Landing Page",
    section: "JAMESTECH",
    description: "Landing page para agencia de design e marketing",
    tags: ["landing page", "agencia", "design", "marketing"],
    keywords: ["agencia wase", "agencia", "design", "marketing", "site", "landing page", "portfolio"]
  },
  {
    id: "deploy-your-own-saas",
    name: "Deploy Your Own SaaS",
    url: "https://github.com/Atarity/deploy-your-own-saas",
    category: "Infraestrutura / Catalogo",
    section: "JAMESTECH",
    description: "Lista curada de softwares open-source auto-hospedados (self-hosted) alternativos a produtos SaaS comerciais populares (🟢 Free)",
    tags: ["self-hosted", "saas", "infraestrutura", "deploy", "alternativa"],
    keywords: ["deploy your own saas", "self hosted", "open source saas", "alternativas", "cloud", "infra", "free"],
    manual: "### Deploy Your Own SaaS - Manual e Estratégia de Hospedagem\n\nEste repositório cataloga alternativas auto-hospedadas (self-hosted) e open-source para substituir licenças SaaS comerciais e cortar custos operacionais recorrentes em projetos ou clientes.\n\n#### 1. Principais Alternativas Recomendadas\n* **Nuvem Pessoal / Arquivos**: **Nextcloud** ou **Owncloud** (Alternativas ao Google Drive / Dropbox).\n* **Gestão de Senhas**: **Vaultwarden** (Versão lightweight em Rust do Bitwarden, excelente para rodar com pouca RAM).\n* **VPN / Acesso Remoto**: **WireGuard** ou **Tailscale / Headscale** (Segurança e velocidade de conexão).\n* **Analytics**: **Umami** ou **Plausible** (Alternativas limpas e focadas em privacidade ao Google Analytics).\n* **Chat / Comunicação**: **Matrix / Synapse** ou **Mattermost** (Alternativas ao Slack / Microsoft Teams).\n\n#### 2. Recomendações de Infraestrutura para Self-Hosting\n1. **VPS de Baixo Custo**: Contrate instâncias em provedores focados em custo-benefício (Hetzner, Contabo, DigitalOcean, Linode) rodando Linux (Debian ou Ubuntu LTS).\n2. **Docker & Docker-Compose**: Padronize todos os deploys em containers Docker com volumes externos persistentes montados para backups facilitados.\n3. **Reverse Proxy Automático**: Utilize **Nginx Proxy Manager**, **Caddy** ou **Traefik** para obter certificados SSL automáticos gratuitos via Let's Encrypt."
  },
  // NOVOS 2026
  {
    id: "trading-agents",
    name: "TradingAgents",
    url: "https://github.com/TauricResearch/TradingAgents",
    category: "IA / Financas",
    section: "IA",
    description: "Framework multi-agent para trading financeiro com LLMs",
    tags: ["trading", "financeiro", "multi-agent", "llm"],
    keywords: ["trading", "agentes", "bolsa", "acoes", "financeiro", "multi-agent", "langgraph"]
  },
  {
    id: "librechat",
    name: "LibreChat",
    url: "https://github.com/danny-avila/LibreChat",
    category: "IA / Infra",
    section: "IA",
    description: "Interface unificada para ChatGPT, Claude, Gemini e mais",
    tags: ["chat", "multi-modelo", "agents", "mcp", "skills"],
    keywords: ["librechat", "chatgpt", "claude", "gemini", "multi-modelo", "agentes", "skills"]
  },
  {
    id: "hyperframes",
    name: "HyperFrames",
    url: "https://github.com/heygen-com/hyperframes",
    category: "Midia / IA",
    section: "MIDIA",
    description: "Escreva HTML. Renderize video. Feito para agents.",
    tags: ["video", "html", "agentes", "render", "animacao"],
    keywords: ["hyperframes", "video", "html", "render", "mp4", "agentes", "heygen"]
  },
  {
    id: "fincept-terminal",
    name: "FinceptTerminal",
    url: "https://github.com/Fincept-Corporation/FinceptTerminal",
    category: "Financas / Desktop",
    section: "ESPECIALIZADOS",
    description: "Terminal financeiro open source (Bloomberg-like)",
    tags: ["financas", "desktop", "c++", "trading", "analytics"],
    keywords: ["fincept", "bloomberg", "terminal", "financeiro", "c++", "qt", "desktop", "acoes"]
  },
  {
    id: "money-printer",
    name: "MoneyPrinterTurbo",
    url: "https://github.com/harry0703/MoneyPrinterTurbo",
    category: "Midia / IA",
    section: "MIDIA",
    description: "Geracao de videos curtos com IA em um clique",
    tags: ["video", "automacao", "ia", "curtos", "tiktok"],
    keywords: ["money printer", "video", "automatico", "ia", "curto", "tiktok", "reels", "youtube"]
  },
  {
    id: "agentic-inbox",
    name: "Agentic Inbox",
    url: "https://github.com/cloudflare/agentic-inbox",
    category: "IA / Infra",
    section: "IA",
    description: "Email client com AI agent rodando em Cloudflare Workers",
    tags: ["email", "agentes", "cloudflare", "workers", "durable-objects"],
    keywords: ["agentic inbox", "email", "cloudflare", "workers", "ai", "agentes", "durable objects"]
  },
  {
    id: "voxcpm",
    name: "VoxCPM",
    url: "https://github.com/OpenBMB/VoxCPM",
    category: "IA / Audio",
    section: "IA",
    description: "TTS multilíngue com voice cloning (30 línguas, inclui PT-BR)",
    tags: ["tts", "voz", "clonagem", "audio", "multilingue"],
    keywords: ["voxcpm", "voz", "tts", "texto para voz", "clonagem", "audio", "portugues", "pt-br"]
  },
  {
    id: "flowsint",
    name: "Flowsint",
    url: "https://github.com/reconurge/flowsint",
    category: "Seguranca / Dados",
    section: "SEGURANCA",
    description: "Plataforma OSINT com investigacao visual em grafos",
    tags: ["osint", "seguranca", "grafo", "investigacao"],
    keywords: ["flowsint", "osint", "investigacao", "grafo", "recon", "inteligencia", "neo4j"]
  },
  {
    id: "agent-skills-addy",
    name: "agent-skills (Addy Osmani)",
    url: "https://github.com/addyosmani/agent-skills",
    category: "IA / Skills",
    section: "IA",
    description: "23 skills production-grade para AI coding agents",
    tags: ["skills", "agentes", "engenharia", "qualidade", "ciclo"],
    keywords: ["agent skills", "addy osmani", "skills", "engenharia", "spec", "plan", "build", "test", "review", "ship"]
  },
  {
    id: "nango",
    name: "Nango",
    url: "https://github.com/NangoHQ/nango",
    category: "Infra / Integracoes",
    section: "INFRAESTRUTURA",
    description: "Plataforma de integracao com 800+ APIs, auth e proxy unificados",
    tags: ["api", "integracao", "oauth", "proxy", "unificacao"],
    keywords: ["nango", "api", "integracoes", "oauth", "proxy", "800 apis", "unificacao"]
  },
  {
    id: "web-to-app",
    name: "WebToApp",
    url: "https://github.com/shiaho777/web-to-app",
    category: "Mobile / Android",
    section: "ESPECIALIZADOS",
    description: "Converte qualquer site em APK Android nativo no dispositivo",
    tags: ["android", "apk", "webview", "mobile", "pwa"],
    keywords: ["web to app", "android", "apk", "webview", "converter", "site para app", "mobile", "kotlin"]
  },
  {
    id: "caveman",
    name: "caveman",
    url: "https://github.com/JuliusBrussee/caveman",
    category: "IA / Skills",
    section: "IA",
    description: "Skill que corta 75% de tokens mantendo 100% de precisao",
    tags: ["skills", "tokens", "eficiencia", "agentes", "compressao"],
    keywords: ["caveman", "tokens", "economia", "eficiencia", "compressao", "skill", "conciso", "direto"]
  },
  {
    id: "github-store",
    name: "GitHub Store",
    url: "https://github.com/OpenHub-Store/GitHub-Store",
    category: "Mobile / Desktop",
    section: "ESPECIALIZADOS",
    description: "App store open source para GitHub releases (Android + Desktop)",
    tags: ["app-store", "github", "android", "desktop", "kotlin"],
    keywords: ["github store", "app store", "instalador", "apk", "exe", "dmg", "distribuicao", "releases"]
  },
  {
    id: "bookorbit",
    name: "BookOrbit",
    url: "https://github.com/bookorbit/bookorbit",
    category: "Biblioteca / Midia",
    section: "MIDIA",
    description: "Plataforma de biblioteca pessoal auto-hospedada para e-books, PDFs, audiolivros e mangás (🟢 Free)",
    tags: ["biblioteca", "self-hosted", "leitura", "kobo", "kindle", "metadata"],
    keywords: ["bookorbit", "biblioteca", "e-books", "pdf", "audiolivros", "mangas", "self-hosted", "koreader", "kobo", "kindle", "oidc", "metadados", "free"]
  },
  {
    id: "whatsapp-web-reveng",
    name: "whatsapp-web-reveng",
    url: "https://github.com/sigalor/whatsapp-web-reveng",
    category: "Seguranca / Protocolo",
    section: "SEGURANCA",
    description: "Engenharia reversa do protocolo cliente-servidor do WhatsApp Web via WebSockets (🟢 Free)",
    tags: ["whatsapp", "reveng", "websocket", "protocolo", "seguranca"],
    keywords: ["whatsapp", "whatsapp web", "reverse engineering", "engenharia reversa", "reveng", "websocket", "protocolo", "criptografia", "aes", "curve25519", "free"]
  },
  {
    id: "awesome-opencode",
    name: "awesome-opencode",
    url: "https://github.com/awesome-opencode/awesome-opencode",
    category: "IA / Codificacao",
    section: "IA",
    description: "Coleção de plugins, ferramentas e recursos open-source para desenvolvimento auxiliado por IA (🟢 Free)",
    tags: ["ia", "plugins", "desenvolvimento", "coding-agents", "ferramentas"],
    keywords: ["awesome opencode", "opencode", "ia", "plugins", "copilot", "coding agents", "desenvolvimento", "open source", "free"]
  },
  {
    id: "clone-wars",
    name: "Clone-Wars",
    url: "https://github.com/GorvGoyl/Clone-Wars",
    category: "Aprendizado / Arquitetura",
    section: "ESPECIALIZADOS",
    description: "Coleção com mais de 100 clones open source de apps e sites populares para fins educacionais (🟢 Free)",
    tags: ["clones", "aprendizado", "arquitetura", "full-stack", "curado"],
    keywords: ["clone wars", "clones", "apps populares", "netflix", "spotify", "instagram", "airbnb", "whatsapp", "educacao", "learning", "arquitetura", "free"]
  },
  {
    id: "llms-local",
    name: "LLMs-local",
    url: "https://github.com/0xSojalSec/LLMs-local",
    category: "IA / Local",
    section: "IA",
    description: "Guia completo e lista curada de ferramentas e plataformas para rodar LLMs localmente (🟢 Free)",
    tags: ["ia", "llm", "local", "offline", "inference"],
    keywords: ["llms local", "local llm", "ollama", "llama.cpp", "inference", "offline", "setup local", "privacidade", "ia", "free"]
  },
  {
    id: "jiruhub",
    name: "JiruHub",
    url: "https://github.com/jephersonRD/JiruHub",
    category: "Midia / Desktop",
    section: "MIDIA",
    description: "Aplicativo desktop open-source para anime, mangá e filmes com sistema extensível de scrapers JS (🟢 Free)",
    tags: ["anime", "manga", "desktop", "electron", "react", "plugins"],
    keywords: ["jiruhub", "miru", "anime", "manga", "desktop", "electron", "react", "scrapers", "extensions", "js plugins", "free"]
  },
  // APIs GRATUITAS
  {
    id: "openstreetmap",
    name: "OpenStreetMap (Nominatim)",
    url: "https://nominatim.openstreetmap.org",
    category: "API / Dados",
    section: "ESPECIALIZADOS",
    description: "Geocodificacao e dados geoespaciais abertos (ODbL)",
    tags: ["api", "mapas", "geocodificacao", "dados abertos", "gratuito"],
    keywords: ["openstreetmap", "nominatim", "mapas", "geocodificacao", "endereco", "gps", "lat long", "dados abertos"]
  },
  {
    id: "nasa-api",
    name: "NASA API",
    url: "https://api.nasa.gov",
    category: "API / Dados",
    section: "ESPECIALIZADOS",
    description: "Dados espaciais, imagens astronomicas (APOD), clima Marte",
    tags: ["api", "espaco", "imagens", "dados abertos", "educacao"],
    keywords: ["nasa", "api", "espaco", "astronomia", "apod", "imagens", "marte", "educacional"]
  },
  {
    id: "openweather",
    name: "OpenWeather API",
    url: "https://openweathermap.org/api",
    category: "API / Clima",
    section: "ESPECIALIZADOS",
    description: "Clima atual, previsao 5 dias, poluicao, UV. Free tier: 1000 calls/dia",
    tags: ["api", "clima", "previsao", "tempo", "meteorologia", "gratuito"],
    keywords: ["openweather", "clima", "tempo", "previsao", "meteorologia", "temperatura", "chuva", "gratuito"]
  },
  {
    id: "news-api",
    name: "News API",
    url: "https://newsapi.org",
    category: "API / Noticias",
    section: "ESPECIALIZADOS",
    description: "Noticias de 80+ fontes. Free tier: 100 requests/dia",
    tags: ["api", "noticias", "news", "agregador", "gratuito"],
    keywords: ["news api", "noticias", "jornal", "headlines", "fontes", "agregador", "gratuito"]
  },
  {
    id: "unsplash-api",
    name: "Unsplash API",
    url: "https://unsplash.com/developers",
    category: "API / Imagens",
    section: "ESPECIALIZADOS",
    description: "Imagens de alta qualidade. Free tier: 50 req/h. Uso comercial OK",
    tags: ["api", "imagens", "fotos", "stock", "gratuito", "comercial"],
    keywords: ["unsplash", "imagens", "fotos", "stock", "background", "thumbnail", "gratuito", "comercial"]
  },
  {
    id: "timezone-db",
    name: "TimeZoneDB",
    url: "https://timezonedb.com/api",
    category: "API / Utilitario",
    section: "ESPECIALIZADOS",
    description: "Conversao de fusos horarios e horario de verao",
    tags: ["api", "fuso horario", "time zone", "horario", "utilitario", "gratuito"],
    keywords: ["timezone", "fuso horario", "horario de verao", "dst", "conversao", "hora", "regiao", "gratuito"]
  },
  {
    id: "open-library",
    name: "Open Library API",
    url: "https://openlibrary.org/developers/api",
    category: "API / Dados",
    section: "ESPECIALIZADOS",
    description: "Dados de livros, ISBN, autores, capas. Dados abertos",
    tags: ["api", "livros", "biblioteca", "isbn", "educacao", "dados abertos"],
    keywords: ["open library", "livros", "biblioteca", "isbn", "autores", "educacao", "dados abertos", "leitura"]
  },
  {
    id: "dictionary-api",
    name: "Dictionary API",
    url: "https://dictionaryapi.dev",
    category: "API / NLP",
    section: "ESPECIALIZADOS",
    description: "Definicoes, pronuncias, etimologia, sinonimos. Gratuito, sem limites",
    tags: ["api", "dicionario", "nlp", "definicao", "educacao", "gratuito"],
    keywords: ["dictionary", "dicionario", "definicao", "significado", "sinonimo", "etimologia", "nlp", "educacao"]
  },
  {
    id: "hugging-face-inference",
    name: "Hugging Face Inference API",
    url: "https://huggingface.co/docs/api-inference",
    category: "API / IA",
    section: "IA",
    description: "Modelos de NLP/visao/audio via API. Free tier: 30k tokens/mes",
    tags: ["api", "ia", "nlp", "machine learning", "modelos", "open source", "gratuito"],
    keywords: ["hugging face", "inference", "nlp", "machine learning", "modelo", "classificacao", "sentimento", "gratuito"]
  },
  {
    id: "football-data",
    name: "Football-Data.org",
    url: "https://www.football-data.org",
    category: "API / Esportes",
    section: "ESPECIALIZADOS",
    description: "Jogos, classificacoes, estatisticas de futebol europeu",
    tags: ["api", "futebol", "esportes", "estatisticas", "dados", "gratuito"],
    keywords: ["football data", "futebol", "esportes", "jogos", "classificacao", "estatisticas", "campeonato", "gratuito"]
  },
  {
    id: "open-finance-brasil",
    name: "Open Finance Brasil (BCB)",
    url: "https://www.bcb.gov.br/estabilidadefinanceira/openfinance",
    category: "API / Financeira",
    section: "ESPECIALIZADOS",
    description: "APIs financeiras reguladas: contas, cartoes, credito, investimentos, seguros. Requer consentimento. OAuth 2.0 + FAPI",
    tags: ["api", "financeira", "brasil", "bcb", "open finance", "fintech", "regulado"],
    keywords: ["open finance", "bcb", "banco central", "brasil", "financeiro", "fintech", "banco", "extrato", "conta", "cartao", "investimento", "regulado", "consentimento"]
  },
  {
    id: "public-apis",
    name: "public-apis",
    url: "https://github.com/public-apis/public-apis",
    category: "Catalogo / APIs",
    section: "ESPECIALIZADOS",
    description: "Lista curada de 300k+ stars com APIs publicas gratuitas. Categorizado por dominio (🟢 Free)",
    tags: ["catalogo", "api", "lista", "github", "open source", "gratuito"],
    keywords: ["public apis", "catalogo", "lista de apis", "apis gratuitas", "descoberta", "github", "open source", "curado"]
  },
  {
    id: "free-apis",
    name: "Free APIs",
    url: "https://free-apis.github.io/",
    category: "Catalogo / APIs",
    section: "ESPECIALIZADOS",
    description: "Interface web para buscar APIs gratuitas com tags, docs e exemplos",
    tags: ["catalogo", "api", "web", "busca", "gratuito"],
    keywords: ["free apis", "catalogo", "busca", "api gratuita", "descoberta", "web", "interface", "prototipacao"]
  },
  // LOTE 2026 - JUNHO
  // IA & Self-hosted Search
  {
    id: "perplexica",
    name: "Perplexica",
    url: "https://github.com/ItzCrazyKns/Perplexica",
    category: "IA / Busca",
    section: "IA",
    description: "Alternativa open-source ao Perplexity — busca web com IA, RAG e LLM local (🟢 Free)",
    tags: ["busca", "rag", "perplexity", "ia", "self-hosted"],
    keywords: ["perplexica", "perplexity", "busca ia", "rag", "search ai", "self-hosted", "alternativa", "free"]
  },
  {
    id: "open-webui",
    name: "Open WebUI",
    url: "https://github.com/open-webui/open-webui",
    category: "IA / Interface",
    section: "IA",
    description: "Interface de chat self-hosted para Ollama, OpenAI e modelos locais (🟠 Paid: free self-hosted, cloud pago)",
    tags: ["chat", "ui", "ollama", "self-hosted", "ia"],
    keywords: ["open webui", "chat ui", "ollama", "interface", "self-hosted", "local", "modelo", "paid"]
  },
  {
    id: "jan",
    name: "Jan",
    url: "https://github.com/janhq/jan",
    category: "IA / Desktop",
    section: "IA",
    description: "ChatGPT offline e local — app desktop open-source para rodar LLMs sem internet (🟢 Free)",
    tags: ["ia", "local", "offline", "desktop", "llm"],
    keywords: ["jan", "chatgpt offline", "local llm", "desktop", "sem internet", "privacidade", "free"]
  },
  {
    id: "continue-dev",
    name: "Continue",
    url: "https://github.com/continuedev/continue",
    category: "IA / Codificacao",
    section: "IA",
    description: "Alternativa open-source ao GitHub Copilot — autocomplete e chat integrado em VS Code e JetBrains (🟢 Free)",
    tags: ["copilot", "autocomplete", "ia", "vscode", "coding"],
    keywords: ["continue", "copilot", "autocomplete", "vscode", "jetbrains", "ia", "coding", "assistente", "free"]
  },
  {
    id: "khoj",
    name: "Khoj",
    url: "https://github.com/khoj-ai/khoj",
    category: "IA / Conhecimento",
    section: "IA",
    description: "Segundo cérebro com IA — busca em arquivos, notas e web. Self-hosted ou cloud (🟠 Paid)",
    tags: ["pkm", "busca", "ia", "segundo-cerebro", "rag"],
    keywords: ["khoj", "segundo cerebro", "pkm", "busca", "notas", "rag", "ia", "knowledge", "paid"]
  },
  {
    id: "anythingllm",
    name: "AnythingLLM",
    url: "https://github.com/Mintplex-Labs/anything-llm",
    category: "IA / RAG",
    section: "IA",
    description: "Workspace RAG privado — chat com documentos usando qualquer LLM local ou cloud (🟢 Free)",
    tags: ["rag", "documentos", "ia", "privado", "workspace"],
    keywords: ["anything llm", "rag", "documentos", "chat", "privado", "local", "workspace", "llm", "free"]
  },
  {
    id: "whisper",
    name: "Whisper",
    url: "https://github.com/openai/whisper",
    category: "IA / Audio",
    section: "IA",
    description: "STT (Speech-to-Text) multilíngue open-source da OpenAI — alternativa ao Otter AI (🟢 Free)",
    tags: ["stt", "audio", "transcricao", "ia", "openai"],
    keywords: ["whisper", "speech to text", "stt", "transcricao", "audio", "openai", "multilingual", "free"]
  },
  {
    id: "podcastfy",
    name: "Podcastfy",
    url: "https://github.com/souzatharsis/podcastfy",
    category: "IA / Audio",
    section: "IA",
    description: "Converte artigos e documentos em podcasts com IA — alternativa ao NotebookLM Audio (🟢 Free)",
    tags: ["podcast", "audio", "ia", "conteudo", "tts"],
    keywords: ["podcastfy", "podcast", "audio", "notebooklm", "ia", "tts", "conteudo", "documentos", "free"]
  },
  {
    id: "comfyui",
    name: "ComfyUI",
    url: "https://github.com/comfyanonymous/ComfyUI",
    category: "IA / Imagens",
    section: "IA",
    description: "Interface de nodes para geração de imagens com Stable Diffusion — alternativa ao Midjourney (🟢 Free)",
    tags: ["imagens", "stable-diffusion", "ia", "nodes", "geracao"],
    keywords: ["comfyui", "stable diffusion", "imagens", "midjourney", "alternativa", "geracao", "ia", "nodes", "free"]
  },
  {
    id: "onyx-app",
    name: "Onyx",
    url: "https://github.com/onyx-dot-app/onyx",
    category: "IA / Busca Empresarial",
    section: "IA",
    description: "Alternativa open-source ao Perplexity/ChatGPT Enterprise — RAG, busca web e conectores (🟠 Paid: MIT core, SSO/RBAC pago)",
    tags: ["rag", "busca", "enterprise", "ia", "self-hosted"],
    keywords: ["onyx", "perplexity", "chatgpt enterprise", "rag", "busca", "conectores", "self-hosted", "paid"]
  },
  {
    id: "guppylm",
    name: "GuppyLM",
    url: "https://github.com/arman-bd/guppylm",
    category: "IA / Local",
    section: "IA",
    description: "Wrapper minimalista para rodar LLMs localmente com interface web leve (🟢 Free)",
    tags: ["llm", "local", "wrapper", "ia", "leve"],
    keywords: ["guppylm", "llm", "local", "wrapper", "interface", "leve", "free"]
  },
  {
    id: "codebase-memory-mcp",
    name: "Codebase Memory MCP",
    url: "https://github.com/DeusData/codebase-memory-mcp",
    category: "IA / MCP",
    section: "IA",
    description: "MCP server para memória persistente de codebases — contexto de código entre sessões de agentes (🟢 Free)",
    tags: ["mcp", "memoria", "codebase", "agentes", "contexto"],
    keywords: ["codebase memory", "mcp", "memoria", "codebase", "agentes", "contexto", "code", "free"]
  },
  {
    id: "chubbyskills",
    name: "ChubbySkills",
    url: "https://github.com/chubbyguan/chubbyskills",
    category: "IA / Skills",
    section: "IA",
    description: "Coleção de skills reutilizáveis para agentes de IA (🟢 Free)",
    tags: ["skills", "agentes", "ia", "reutilizavel"],
    keywords: ["chubbyskills", "skills", "agentes", "ia", "reutilizavel", "free"]
  },
  {
    id: "openalice",
    name: "OpenAlice",
    url: "https://github.com/TraderAlice/OpenAlice",
    category: "IA / Trading",
    section: "IA",
    description: "Framework open-source de trading algorítmico com agentes de IA (🟢 Free)",
    tags: ["trading", "ia", "agentes", "algoritmo", "financas"],
    keywords: ["openalice", "trading", "agentes", "algoritmo", "financas", "bolsa", "free"]
  },
  {
    id: "lux-tts",
    name: "LuxTTS",
    url: "https://github.com/ysharma3501/LuxTTS",
    category: "IA / Audio",
    section: "IA",
    description: "TTS open-source com clonagem de voz em 3s de audio, 48khz, roda em CPU e GPU (🟢 Free)",
    tags: ["tts", "voz", "clonagem", "audio", "local"],
    keywords: ["luxtts", "tts", "voz", "clonagem", "audio", "48khz", "local", "free"]
  },
  {
    id: "awesome-llm4cybersecurity",
    name: "Awesome-LLM4Cybersecurity",
    url: "https://github.com/tmylla/Awesome-LLM4Cybersecurity",
    category: "IA / Seguranca",
    section: "IA",
    description: "Lista curada de pesquisas e ferramentas de LLMs aplicados a cibersegurança (🟢 Free)",
    tags: ["ia", "seguranca", "llm", "ciberseguranca", "curado"],
    keywords: ["llm4cybersecurity", "ia", "ciberseguranca", "seguranca", "llm", "curado", "free"]
  },
  {
    id: "chatgpt-imagegen",
    name: "chatgpt-imagegen",
    url: "https://github.com/leeguooooo/chatgpt-imagegen",
    category: "IA / Imagens",
    section: "IA",
    description: "Tool para geração de imagens via ChatGPT com integração simplificada (🟢 Free)",
    tags: ["imagens", "chatgpt", "ia", "geracao"],
    keywords: ["chatgpt imagegen", "imagens", "chatgpt", "ia", "geracao", "free"]
  },
  {
    id: "codex-orange-book",
    name: "Codex Orange Book",
    url: "https://github.com/alchaincyf/codex-orange-book",
    category: "IA / Educacao",
    section: "IA",
    description: "Guia e curadoria de recursos para desenvolvimento com Codex e LLMs (🟢 Free)",
    tags: ["guia", "codex", "llm", "educacao", "curado"],
    keywords: ["codex orange book", "codex", "llm", "guia", "educacao", "curado", "free"]
  },
  {
    id: "claude-reflect-system",
    name: "Claude Reflect System",
    url: "https://github.com/haddock-development/claude-reflect-system",
    category: "IA / Memoria",
    section: "IA",
    description: "Sistema de auto-melhoria contínua e aprendizado de habilidades (skills) para Claude Code através de logs SQLite e correção semântica de erros (🟢 Free)",
    tags: ["ia", "memoria", "agent", "skills", "reflector"],
    keywords: ["claude reflect system", "skills", "claude code", "auto melhoria", "aprendizado", "sqlite", "free"],
    manual: "### Claude Reflect System - Manual de Uso e Conceitos\n\nO Claude Reflect System estabelece uma camada de metapensamento e memória persistente para agentes de IA (como Claude Code). Ele resolve o problema comum de agentes repetirem o mesmo erro múltiplas vezes na mesma sessão.\n\n#### 1. Arquitetura da Solução\n* **Detecção Semântica de Erros**: O sistema intercepta retornos de erro do terminal, falhas de linter ou correções explícitas do usuário.\n* **Banco de Dados SQLite**: Salva a assinatura do erro, o contexto do arquivo e a correção bem-sucedida aplicada.\n* **Reflexão antes de Codar**: Antes de propor alterações, o agente consulta o histórico de correções semânticas para verificar se um padrão similar de erro já foi corrigido.\n\n#### 2. Como Integrar no seu Fluxo de Agente\n1. **Configuração do SQLite local**:\n   Crie uma tabela simples no seu projeto para persistir o aprendizado:\n   ```sql\n   CREATE TABLE IF NOT EXISTS agent_reflections (\n     id INTEGER PRIMARY KEY AUTOINCREMENT,\n     error_pattern TEXT,\n     correct_solution TEXT,\n     tags TEXT,\n     timestamp DATETIME DEFAULT CURRENT_TIMESTAMP\n   );\n   ```\n2. **Ciclo de Correção**:\n   Quando o usuário fizer uma correção ou o compilador falhar:\n   * Documente o erro e a solução de forma curta e direta no banco.\n   * Nas próximas execuções, injete o contexto de reflexões relevantes no prompt de sistema do agente."
  },
  {
    id: "mindchain",
    name: "Mindchain",
    url: "https://huggingface.co/mindchain",
    category: "IA / Modelos",
    section: "IA",
    description: "Repositório Hugging Face com modelos de raciocínio, auto-encoders esparsos (SAEs) e pipelines para geração sintética de movimentos humanóides (🟢 Free)",
    tags: ["ia", "huggingface", "llm", "sparse-autoencoders", "motion"],
    keywords: ["mindchain", "hugging face", "sae", "motion data", "qwen", "raciocinio", "free"]
  },
  {
    id: "agent-reach",
    name: "Agent-Reach",
    url: "https://github.com/Panniantong/agent-reach",
    category: "IA / Conectividade",
    section: "IA",
    description: "Toolkit open-source para conceder acesso à internet a agentes de IA, permitindo ler e buscar conteúdos de plataformas (Twitter, Reddit, YouTube, GitHub, B站) sem chaves de API (🟢 Free)",
    tags: ["ia", "agente", "internet", "scraping", "connect"],
    keywords: ["agent reach", "agent reachability", "web access", "scrapless", "api free", "free"]
  },
  {
    id: "hive",
    name: "Hive",
    url: "https://github.com/tt-a1i/hive",
    category: "IA / Multi-Agent",
    section: "IA",
    description: "Orquestrador multi-agente local-first para colaboração simultânea de múltiplos agentes CLI (Claude Code, Cursor, Codex) via PTY (🟢 Free)",
    tags: ["ia", "agente", "multi-agent", "colaboracao", "orquestracao", "local-first"],
    keywords: ["hive", "multi-agent", "orquestrador", "claude code", "local-first", "colaborar", "equipe", "free"],
    manual: "### Hive (tt-a1i/hive) - Manual de Uso e Conceitos\n\nHive é uma ferramenta local-first que permite orquestrar múltiplos agentes CLI locais (como Claude Code, Cursor, Codex) para agirem de forma colaborativa e simultânea na máquina do desenvolvedor.\n\n#### 1. Como Instalar e Rodar\n1. **Requisitos**: Node.js v22+ e agentes CLI instalados e autenticados no `PATH`.\n2. **Instalação Global**:\n   ```bash\n   npm install -g @tt-a1i/hive\n   ```\n3. **Execução**:\n   ```bash\n   hive\n   ```\n   Isso inicia o painel do Hive e a interface do workbench.\n\n#### 2. Fluxo de Colaboração (Orquestrador e Workers)\n* **Orquestrador**: Um agente CLI centralizado assume a liderança do workbench. Ele faz a triagem das demandas do projeto, divide o escopo em subtarefas atômicas e escreve um arquivo compartilhado `tasks.md`.\n* **Workers**: Os outros agentes CLI iniciam processos pseudo-terminais (PTY) locais e assinam as subtarefas do `tasks.md` distribuídas pelo orquestrador.\n* **Coordenação Local**: A troca de mensagens e status é feita localmente ouvindo a porta `127.0.0.1`, mantendo a privacidade total sem depender de servidores em nuvem terceirizados para coordenação dos agentes."
  },
  {
    id: "brooks-lint",
    name: "Brooks-Lint",
    url: "https://github.com/hyhmrright/brooks-lint",
    category: "IA / Linter",
    section: "IA",
    description: "Revisor e linter de código por IA baseado em clássicos da literatura (Clean Code, Refactoring) que utiliza o formato da Lei de Ferro (Sintoma, Origem, Consequência, Solução) (🟢 Free)",
    tags: ["ia", "linter", "revisao", "standards", "claude-code"],
    keywords: ["brooks-lint", "linter ia", "revisor", "claude code", "clean code", "refactoring", "mythical man month", "free"],
    manual: "### Brooks-Lint - Manual de Uso e Lei de Ferro\n\nBrooks-Lint é um plugin de revisão de código baseado em inteligência artificial que avalia seu código fundamentando as críticas em livros clássicos da computação.\n\n#### 1. Instalação e Comandos (Claude Code / Gemini CLI)\nAdicione o plugin via marketplace:\n```bash\n/plugin marketplace add hyhmrright/brooks-lint\n```\nCommands disponíveis:\n* `/brooks-lint:brooks-review`: Executa revisão no arquivo atual ou diff git.\n* `/brooks-lint:brooks-health`: Avalia o estado de saúde técnica (0 a 100).\n\n#### 2. Estrutura de Feedback (A Lei de Ferro)\nToda issue identificada segue rigorosamente quatro partes para garantir objetividade técnica:\n1. **Symptom (Sintoma)**: O que o código atual faz ou demonstra.\n2. **Source (Origem)**: A referência literária precisa (Ex: *Clean Code, Capítulo 3*).\n3. **Consequence (Consequência)**: O risco técnico ou falha se o código for mantido assim.\n4. **Remedy (Solução)**: Um refactoring ou correção sugerida explícita."
  },
  // SEGURANCA
  {
    id: "web-check",
    name: "Web Check",
    url: "https://web-check.xyz/",
    category: "Seguranca / OSINT",
    section: "SEGURANCA",
    description: "Plataforma OSINT web — analise completa de qualquer dominio (DNS, headers, TLS, tecnologias, exposicao) (🟢 Free)",
    tags: ["osint", "seguranca", "dominio", "recon", "web"],
    keywords: ["web check", "osint", "dominio", "dns", "tls", "headers", "recon", "seguranca", "free"]
  },
  {
    id: "open-source-web-scanners",
    name: "Open Source Web Scanners",
    url: "https://github.com/psiinon/open-source-web-scanners",
    category: "Seguranca / Catalogo",
    section: "SEGURANCA",
    description: "Lista curada de scanners de segurança web open-source (🟢 Free)",
    tags: ["seguranca", "scanner", "web", "catalogo", "pentest"],
    keywords: ["web scanners", "scanner", "seguranca", "web", "pentest", "catalogo", "open source", "free"]
  },
  {
    id: "hacker-scoper",
    name: "Hacker-Scoper",
    url: "https://github.com/ItsIgnacioPortal/hacker-scoper",
    category: "Seguranca / Pentest",
    section: "SEGURANCA",
    description: "CLI para filtrar IPs e domínios dentro do escopo de bug bounty programs (🟢 Free)",
    tags: ["bug-bounty", "pentest", "escopo", "cli", "seguranca"],
    keywords: ["hacker scoper", "bug bounty", "pentest", "escopo", "scope", "cli", "seguranca", "free"]
  },
  {
    id: "pentest-ai",
    name: "pentest-ai",
    url: "https://github.com/0xSteph/pentest-ai",
    category: "Seguranca / IA",
    section: "SEGURANCA",
    description: "Agente de IA para auxilio em pentests — automatiza reconhecimento e exploração (🟢 Free)",
    tags: ["pentest", "ia", "agente", "seguranca", "automacao"],
    keywords: ["pentest ai", "pentest", "ia", "agente", "seguranca", "automacao", "free"]
  },
  {
    id: "caido",
    name: "Caido",
    url: "https://github.com/caido/caido",
    category: "Seguranca / Web",
    section: "SEGURANCA",
    description: "Proxy de auditoria web moderno (alternativa ao Burp Suite) — intercept, replay, fuzzing (🟠 Paid: community gratis, pro pago)",
    tags: ["proxy", "burp", "pentest", "web", "seguranca"],
    keywords: ["caido", "burp suite", "proxy", "intercept", "pentest", "web", "seguranca", "paid"]
  },
  {
    id: "obscura-sec",
    name: "Obscura",
    url: "https://github.com/h4ckf0r0day/obscura",
    category: "Seguranca / Privacidade",
    section: "SEGURANCA",
    description: "Ferramenta de obfuscação e privacidade digital (🟢 Free)",
    tags: ["seguranca", "privacidade", "obfuscacao", "anonimato"],
    keywords: ["obscura", "obfuscacao", "privacidade", "seguranca", "anonimato", "free"]
  },
  {
    id: "wiretapper",
    name: "WireTapper",
    url: "https://github.com/h9zdev/WireTapper",
    category: "Seguranca / OSINT",
    section: "SEGURANCA",
    description: "Wireless OSINT e inteligência de sinais — detecção passiva e correlação de sinais Wi-Fi, Bluetooth/BLE, câmeras e IoT integrando WiGle, OpenCellID e Shodan (🟢 Free)",
    tags: ["seguranca", "osint", "wireless", "recon", "sinais"],
    keywords: ["wiretapper", "signal intelligence", "wireless osint", "wifi", "bluetooth", "ble", "iot", "free"]
  },
  {
    id: "threat-actor-usernames",
    name: "Threat Actor Usernames",
    url: "https://threatactorusernames.com",
    category: "Seguranca / Threat Intel",
    section: "SEGURANCA",
    description: "Pesquisa em mais de 2 milhões de nomes de usuário de atores de ameaças para descobrir suas plataformas e locais de operação (🟢 Free)",
    tags: ["seguranca", "threat-intel", "osint", "username", "recon"],
    keywords: ["threat actor usernames", "threat intelligence", "threat actor", "username", "recon", "seguranca", "free"]
  },
  {
    id: "the-osint-vault-launcher",
    name: "The OSINT Vault Launcher",
    url: "https://theosintvault.io/multi-search-launcher.html",
    category: "Seguranca / OSINT",
    section: "SEGURANCA",
    description: "Lançador multi-busca OSINT browser-native que executa pesquisas de termos (IPs, domínios, emails, usernames) em 80+ plataformas com controle de taxa e modo stealth (🟢 Free)",
    tags: ["seguranca", "osint", "investigacao", "recon", "web"],
    keywords: ["the osint vault", "multi search launcher", "osint", "reconnaissance", "investigacao", "stealth mode", "free"],
    manual: "### The OSINT Vault - Multi-Search Launcher\n\nEste lançador é uma ferramenta browser-native e cliente-side focada em otimização de workflow de investigação OSINT.\n\n#### 1. Recursos Principais\n* **Multi-Search**: Digite um termo de pesquisa (Username, IP, E-mail, Domínio, Telefone) e lance simultaneamente consultas em mais de 80+ bases de dados públicas.\n* **Controle de Taxa (Stealth)**: Evita o bloqueio ou captcha das plataformas controlando o ritmo de abertura e ocultando os cabeçalhos de referência HTTP (Referrer Header).\n* **Local-First / Sem Log**: Por operar inteiramente no lado do cliente (Javascript no browser), as chaves de pesquisa nunca são registradas em servidores de terceiros."
  },
  {
    id: "pentest-search-engines",
    name: "Pentest Search Engines",
    url: "https://shodan.io",
    category: "Seguranca / OSINT",
    section: "SEGURANCA",
    description: "Compilação de motores de busca especializados para pentesting, auditoria de infraestrutura, threat intelligence, OSINT, análise de código e credenciais expostas (🟢 Free)",
    tags: ["seguranca", "pentest", "osint", "shodan", "censys", "recon"],
    keywords: ["pentest search engines", "shodan", "censys", "fofa", "greynoise", "leakix", "intelx", "urlscan", "wigle", "dorks", "free"],
    manual: "### Motores de Busca para Pentesting e OSINT - Guia Prático\n\nEstes motores de busca especializados permitem realizar reconhecimento passivo, mapeamento de ativos, análise de exposição e vazamento de credenciais.\n\n#### 1. Infraestrutura e Servidores (Recon & Mapping)\n* **Shodan** ([shodan.io](http://shodan.io)): Busca dispositivos conectados à internet (IoT, roteadores, servidores). Permite encontrar portas abertas, serviços ativos e vulnerabilidades exploráveis.\n* **Censys** ([censys.io](http://censys.io)): Fornece dados precisos sobre a superfície de ataque exposta na internet de hosts e certificados SSL/TLS.\n* **IVRE** ([ivre.rocks](http://ivre.rocks)): Framework open-source self-hosted para inteligência de redes, análise passiva e escaneamento ativo de redes.\n* **Onyphe** ([onyphe.io](http://onyphe.io)): Motor de busca para ciberinteligência e mapeamento de superfície de ataque organizacional.\n\n#### 2. Threat Intelligence & Alertas\n* **GreyNoise** ([viz.greynoise.io](http://viz.greynoise.io)): Analisa o \"ruído de fundo\" da internet para filtrar alertas falsos-positivos e identificar scanners de rede em massa.\n* **FOFA** ([fofa.info](http://fofa.info)): Motor de busca de ativos cibernéticos extremamente rápido e popular para mapeamento de infraestrutura.\n* **ZoomEye** ([zoomeye.org](http://zoomeye.org)): Motor de busca para o espaço cibernético que mapeia computadores, portas, protocolos e serviços.\n* **LeakIX** ([leakix.net](http://leakix.net)): Plataforma que detecta bancos de dados, serviços abertos e credenciais expostas publicamente sem intenção.\n* **SOCRadar** ([socradar.io](http://socradar.io)): Plataforma de threat intelligence para monitoramento de risco externo, vazamento de credenciais e menções na dark web.\n* **Pulsedive** ([pulsedive.com](http://pulsedive.com)): Feed de threat intelligence comunitário focado em enriquecer IOCs (Indicators of Compromise).\n\n#### 3. OSINT e Superfície de Ataque\n* **IntelX** ([intelx.io](http://intelx.io)): Motor de busca voltado para arquivos públicos, e-mails, domínios, dumps de credenciais e pastes.\n* **Netlas** ([app.netlas.io](http://app.netlas.io)): Mapeamento de superfície de ataque através de monitoramento detalhado de DNS, WHOIS e certificados.\n* **FullHunt** ([fullhunt.io](http://fullhunt.io)): API e motor de busca para descoberta contínua de subdomínios, ativos e vetores de ataque em empresas.\n\n#### 4. Análise de Código e Fontes Públicas\n* **Grep.app** ([grep.app](http://grep.app)): Permite buscar strings exatas e expressões regulares em milhões de repositórios do GitHub públicos.\n* **Searchcode** ([searchcode.com](http://searchcode.com)): Busca código-fonte em múltiplos provedores (GitHub, Bitbucket, GitLab) para vazamento de API keys e segredos.\n* **PublicWWW** ([publicwww.com](http://publicwww.com)): Motor de busca de código-fonte HTML/JS/CSS de páginas web ativas na internet. Útil para encontrar assinaturas ou trackers comuns.\n* **Urlscan.io** ([urlscan.io](http://urlscan.io)): Analisador de segurança de URLs que simula o acesso do usuário, exibindo as requests iniciadas, scripts carregados e DOM.\n\n#### 5. Especializados\n* **WiGle** ([wigle.net](http://wigle.net)): Mapa mundial e base de dados de redes Wi-Fi, antenas de celular e dispositivos bluetooth geolocalizados.\n* **crt.sh** ([crt.sh](http://crt.sh)): Certstream público que registra todos os certificados SSL/TLS emitidos. Excelente para descoberta de subdomínios internos.\n* **Vulners** ([vulners.com](http://vulners.com)): Base de dados unificada de vulnerabilidades, exploits e patches de segurança.\n* **Google Dorking**: Técnicas de busca avançada utilizando operadores nativos do Google (ex: `site:example.com filetype:sql`) para encontrar arquivos sensíveis expostos."
  },
  // INFRA & FERRAMENTAS
  {
    id: "olares",
    name: "Olares",
    url: "https://github.com/beclab/Olares",
    category: "Infraestrutura / Personal Cloud",
    section: "INFRAESTRUTURA",
    description: "Sistema operacional de nuvem pessoal self-hosted — apps, IA, armazenamento num único OS (🟢 Free)",
    tags: ["personal-cloud", "self-hosted", "os", "infraestrutura", "ia"],
    keywords: ["olares", "personal cloud", "self-hosted", "os", "infraestrutura", "ia", "armazenamento", "free"]
  },
  {
    id: "pulse-proxmox",
    name: "Pulse",
    url: "https://github.com/rcourtman/Pulse",
    category: "Infraestrutura / Monitoramento",
    section: "INFRAESTRUTURA",
    description: "Dashboard de monitoramento em tempo real para clusters Proxmox VE (🟢 Free)",
    tags: ["proxmox", "monitoramento", "dashboard", "infraestrutura", "homelab"],
    keywords: ["pulse", "proxmox", "monitoramento", "dashboard", "cluster", "homelab", "infraestrutura", "free"]
  },
  {
    id: "trafexia",
    name: "Trafexia",
    url: "https://github.com/danieldev23/trafexia",
    category: "Infraestrutura / Analytics",
    section: "INFRAESTRUTURA",
    description: "Analytics de tráfego web leve e self-hosted (🟢 Free)",
    tags: ["analytics", "trafego", "web", "self-hosted", "privacidade"],
    keywords: ["trafexia", "analytics", "trafego", "web", "self-hosted", "privacidade", "free"]
  },
  {
    id: "prefab",
    name: "Prefab",
    url: "https://github.com/PrefectHQ/prefab",
    category: "Infraestrutura / Workflows",
    section: "INFRAESTRUTURA",
    description: "Orquestrador de workflows e pipelines de dados da equipe Prefect (🟢 Free)",
    tags: ["workflow", "pipeline", "orquestrador", "dados", "automacao"],
    keywords: ["prefab", "prefect", "workflow", "pipeline", "orquestrador", "dados", "automacao", "free"]
  },
  // UX & DESIGN
  {
    id: "developer-icons",
    name: "Developer Icons",
    url: "https://github.com/xandemon/developer-icons",
    category: "UX / Assets",
    section: "UX",
    description: "Coleção de ícones SVG para tecnologias e ferramentas de desenvolvimento (🟢 Free)",
    tags: ["icones", "svg", "design", "assets", "tecnologia"],
    keywords: ["developer icons", "icones", "svg", "design", "assets", "tecnologia", "free"]
  },
  {
    id: "awesome-design-md",
    name: "Awesome Design MD",
    url: "https://github.com/VoltAgent/awesome-design-md",
    category: "UX / Catalogo",
    section: "UX",
    description: "Coleção curada de recursos, ferramentas e referências de design para desenvolvedores (🟢 Free)",
    tags: ["design", "catalogo", "ux", "recursos", "curado"],
    keywords: ["awesome design", "design", "catalogo", "ux", "recursos", "curado", "free"]
  },
  {
    id: "humanizer",
    name: "Humanizer",
    url: "https://github.com/blader/humanizer",
    category: "UX / Texto",
    section: "UX",
    description: "Biblioteca para humanizar dados — datas, tamanhos, durações em texto legível (🟢 Free)",
    tags: ["humanizar", "texto", "datas", "ux", "biblioteca"],
    keywords: ["humanizer", "humanizar", "texto", "datas", "tamanho", "duracao", "legivel", "biblioteca", "free"]
  },
  // MIDIA & CRIATIVO
  {
    id: "obsidian-mind",
    name: "Obsidian Mind",
    url: "https://github.com/breferrari/obsidian-mind",
    category: "Conhecimento / PKM",
    section: "MEMORIA",
    description: "Plugin para Obsidian que adiciona mapeamento mental visual de notas (🟢 Free)",
    tags: ["obsidian", "pkm", "mapa-mental", "notas", "plugin"],
    keywords: ["obsidian mind", "obsidian", "pkm", "mapa mental", "notas", "plugin", "free"]
  },
  {
    id: "yutu",
    name: "Yutu",
    url: "https://github.com/eat-pray-ai/yutu",
    category: "Midia / CLI",
    section: "MIDIA",
    description: "CLI completo para gerenciar e operar o YouTube via linha de comando (🟢 Free)",
    tags: ["youtube", "cli", "automacao", "midia", "videos"],
    keywords: ["yutu", "youtube", "cli", "automacao", "videos", "gerenciar", "free"]
  },
  {
    id: "pocketpaw",
    name: "PocketPaw",
    url: "https://github.com/pocketpaw/pocketpaw",
    category: "Especializado / Pets",
    section: "ESPECIALIZADOS",
    description: "App open-source de rastreamento e saúde para pets (🟢 Free)",
    tags: ["pets", "saude", "rastreamento", "app"],
    keywords: ["pocketpaw", "pets", "animais", "saude", "rastreamento", "app", "free"]
  },
  {
    id: "papra",
    name: "Papra",
    url: "https://github.com/papra-hq/papra",
    category: "Especializado / Documentos",
    section: "ESPECIALIZADOS",
    description: "Gerenciador de documentos self-hosted com OCR e organização inteligente (🟢 Free)",
    tags: ["documentos", "ocr", "self-hosted", "organizacao", "arquivo"],
    keywords: ["papra", "documentos", "ocr", "self-hosted", "organizacao", "arquivo", "free"]
  },
  {
    id: "ebook-treasure-chest",
    name: "Ebook Treasure Chest",
    url: "https://github.com/jbiaojerry/ebook-treasure-chest",
    category: "Catalogo / Livros",
    section: "ESPECIALIZADOS",
    description: "Coleção curada de e-books e livros técnicos gratuitos (🟢 Free)",
    tags: ["ebooks", "livros", "catalogo", "educacao", "gratuito"],
    keywords: ["ebook treasure chest", "ebooks", "livros", "catalogo", "educacao", "gratuito", "free"]
  },
  {
    id: "openclaw-medical",
    name: "OpenClaw Medical Skills",
    url: "https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills",
    category: "IA / Saude",
    section: "IA",
    description: "Skills medicas especializadas para agentes de IA — diagnostico, triagem e protocolos clinicos (🟢 Free)",
    tags: ["medico", "ia", "skills", "saude", "clinica"],
    keywords: ["openclaw medical", "medico", "ia", "skills", "saude", "clinica", "diagnostico", "free"]
  },
  // FERRAMENTAS WEB (OSINT & DEV)
  {
    id: "web-tools-osint",
    name: "17 Web Tools OSINT",
    url: "https://reveddit.com",
    category: "Seguranca / Web Tools",
    section: "SEGURANCA",
    description: "Colecao de ferramentas web gratuitas essenciais: reveddit, 12ft.io, archive.is, shodan.io, grep.app, urlscan.io, builtwith.com e mais (🟢 Free)",
    tags: ["osint", "web-tools", "seguranca", "investigacao", "recon"],
    keywords: ["reveddit", "12ft", "archive.is", "shodan", "builtwith", "grep.app", "urlscan", "viewdns", "spyonweb", "blacklight", "publicwww", "web tools", "osint", "free"]
  },
  // APRENDIZADO - CS FUNDAMENTALS
  {
    id: "ossu-cs",
    name: "OSSU Computer Science",
    url: "https://github.com/ossu/computer-science",
    category: "Educacao / CS",
    section: "CORE",
    description: "Curriculo completo de Ciência da Computação online e gratuito — equivalente a um bacharelado (🟢 Free)",
    tags: ["cs", "educacao", "curriculo", "fundamentos", "gratuito"],
    keywords: ["ossu", "computer science", "ciencia da computacao", "curriculo", "fundamentos", "educacao", "gratuito", "free"]
  },
  {
    id: "coding-interview-university",
    name: "Coding Interview University",
    url: "https://github.com/jwasham/coding-interview-university",
    category: "Educacao / Algoritmos",
    section: "CORE",
    description: "Plano de estudos completo para entrevistas de engenharia em grandes empresas de tech (🟢 Free)",
    tags: ["algoritmos", "estruturas-dados", "entrevista", "cs", "educacao"],
    keywords: ["coding interview university", "algoritmos", "estruturas de dados", "entrevista", "cs", "educacao", "free"]
  },
  {
    id: "system-design-primer",
    name: "System Design Primer",
    url: "https://github.com/donnemartin/system-design-primer",
    category: "Educacao / Arquitetura",
    section: "CORE",
    description: "Guia de referência para design de sistemas, escalabilidade e arquitetura de software (🟢 Free)",
    tags: ["arquitetura", "system-design", "escalabilidade", "fundamentos"],
    keywords: ["system design primer", "arquitetura", "escalabilidade", "system design", "trade-offs", "fundamentos", "free"]
  },
  {
    id: "odin-project",
    name: "The Odin Project",
    url: "https://github.com/TheOdinProject/curriculum",
    category: "Educacao / Web",
    section: "CORE",
    description: "Currículo completo e gratuito de desenvolvimento web full-stack (HTML, CSS, JS, Node, Ruby) (🟢 Free)",
    tags: ["web", "fullstack", "educacao", "curriculo", "gratuito"],
    keywords: ["odin project", "web development", "fullstack", "html", "css", "javascript", "node", "educacao", "free"]
  },
  {
    id: "developer-roadmap",
    name: "Developer Roadmap",
    url: "https://github.com/kamranahmedse/developer-roadmap",
    category: "Educacao / Carreira",
    section: "CORE",
    description: "Roadmaps interativos para frontend, backend, DevOps, cloud e outras carreiras em tech (🟢 Free)",
    tags: ["roadmap", "carreira", "frontend", "backend", "devops", "cloud"],
    keywords: ["developer roadmap", "roadmap", "carreira", "frontend", "backend", "devops", "cloud", "guia", "free"]
  },
  {
    id: "data-engineering-zoomcamp",
    name: "Data Engineering Zoomcamp",
    url: "https://github.com/DataTalksClub/data-engineering-zoomcamp",
    category: "Educacao / Dados",
    section: "DADOS",
    description: "Curso gratuito e prático de engenharia de dados com pipelines, dbt, Spark e cloud (🟢 Free)",
    tags: ["dados", "engenharia", "pipeline", "educacao", "gratuito"],
    keywords: ["data engineering zoomcamp", "engenharia de dados", "pipeline", "dbt", "spark", "cloud", "educacao", "free"]
  },
  {
    id: "ml-for-beginners",
    name: "ML For Beginners",
    url: "https://github.com/microsoft/ML-For-Beginners",
    category: "Educacao / IA",
    section: "IA",
    description: "Curso gratuito de Machine Learning da Microsoft — 12 semanas, 26 lições, projetos práticos (🟢 Free)",
    tags: ["ml", "machine-learning", "educacao", "microsoft", "iniciante"],
    keywords: ["ml for beginners", "machine learning", "microsoft", "educacao", "iniciante", "curso", "free"]
  },
  {
    id: "mlops-zoomcamp",
    name: "MLOps Zoomcamp",
    url: "https://github.com/DataTalksClub/mlops-zoomcamp",
    category: "Educacao / MLOps",
    section: "DADOS",
    description: "Curso gratuito de MLOps — deploy, monitoramento e ciclo de vida de modelos de ML em producao (🟢 Free)",
    tags: ["mlops", "ml", "deploy", "educacao", "producao"],
    keywords: ["mlops zoomcamp", "mlops", "machine learning", "deploy", "monitoramento", "producao", "educacao", "free"]
  },
  {
    id: "owasp-cheatsheet",
    name: "OWASP CheatSheet Series",
    url: "https://github.com/OWASP/CheatSheetSeries",
    category: "Seguranca / Referencia",
    section: "SEGURANCA",
    description: "Referência definitiva de segurança web da OWASP — checklists de vulnerabilidades, defesas e boas práticas (🟢 Free)",
    tags: ["owasp", "seguranca", "web", "vulnerabilidade", "referencia"],
    keywords: ["owasp", "cheatsheet", "seguranca", "web", "vulnerabilidade", "sql injection", "xss", "csrf", "referencia", "free"]
  },
  {
    id: "book-of-secret-knowledge",
    name: "Book of Secret Knowledge",
    url: "https://github.com/trimstray/the-book-of-secret-knowledge",
    category: "Educacao / Linux",
    section: "CORE",
    description: "Compendio de conhecimentos sobre Linux, redes, ferramentas CLI e sysadmin (🟢 Free)",
    tags: ["linux", "cli", "redes", "sysadmin", "referencia"],
    keywords: ["book of secret knowledge", "linux", "cli", "redes", "sysadmin", "ferramentas", "referencia", "free"]
  },
  {
    id: "free-programming-books",
    name: "Free Programming Books",
    url: "https://github.com/EbookFoundation/free-programming-books",
    category: "Educacao / Livros",
    section: "CORE",
    description: "Lista curada de livros gratuitos de programação em mais de 40 idiomas — a maior do GitHub (🟢 Free)",
    tags: ["livros", "programacao", "gratuito", "educacao", "catalogo"],
    keywords: ["free programming books", "livros", "programacao", "gratuito", "educacao", "catalogo", "free"]
  },
  // UX / DESIGN & DESENVOLVIMENTO VISUAL
  {
    id: "ui-ux-pro-max-skill",
    name: "UI/UX Pro Max Skill",
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    category: "Design / Portfolio",
    section: "UX",
    description: "Recursos avançados e templates de UI/UX focados em alta performance e interfaces profissionais (🟢 Free)",
    tags: ["ui", "ux", "design", "templates", "portfolio"],
    keywords: ["ui-ux-pro-max-skill", "ui", "ux", "design", "skills", "templates", "portfolio", "free"]
  },
  {
    id: "opencut",
    name: "OpenCut",
    url: "https://github.com/OpenCut-app/OpenCut",
    category: "Midia / Video",
    section: "MIDIA",
    description: "Editor de vídeo open-source leve voltado para criação rápida de conteúdo (🟢 Free)",
    tags: ["video", "editor", "midia", "corte", "open-source"],
    keywords: ["opencut", "video editor", "corte de video", "edicao", "open source", "free"]
  },
  {
    id: "folio",
    name: "Folio",
    url: "https://github.com/carlos7ags/folio",
    category: "Design / Portfolio",
    section: "UX",
    description: "Template de portfolio minimalista e limpo para desenvolvedores e designers (🟢 Free)",
    tags: ["portfolio", "template", "design", "minimalista"],
    keywords: ["folio", "portfolio", "template", "carlos7ags", "design", "html", "css", "free"]
  },
  {
    id: "ai-website-cloner-template",
    name: "AI Website Cloner Template",
    url: "https://github.com/JCodesMore/ai-website-cloner-template",
    category: "Utilidade / Web",
    section: "OPEN-SOURCE",
    description: "Template para clonagem de websites estruturado para rodar localmente com suporte a IA (🟢 Free)",
    tags: ["cloner", "website", "crawler", "ia", "scraping"],
    keywords: ["ai website cloner", "cloner", "website cloner", "crawler", "clone wars", "free"]
  },
  {
    id: "godot-make-pro-2d-games",
    name: "Godot Make Pro 2D Games",
    url: "https://github.com/gdquest-demos/godot-make-pro-2d-games",
    category: "Jogos / Educacao",
    section: "ESPECIALIZADOS",
    description: "Demos e tutoriais avançados para desenvolvimento de jogos 2D profissionais no motor Godot (🟢 Free)",
    tags: ["godot", "games", "2d", "tutoriais", "demos"],
    keywords: ["godot", "make pro 2d games", "games 2d", "gdquest", "desenvolvimento de jogos", "free"]
  },
  {
    id: "reclip",
    name: "Reclip",
    url: "https://github.com/averygan/reclip",
    category: "Midia / Utilidade",
    section: "MIDIA",
    description: "Ferramenta leve de gravação e compartilhamento rápido de clipes de tela (🟢 Free)",
    tags: ["screen-record", "gravação", "tela", "utilidade"],
    keywords: ["reclip", "screen record", "gravador de tela", "clipes", "free"]
  },
  {
    id: "kohaku-terrarium",
    name: "KohakuTerrarium",
    url: "https://github.com/Kohaku-Lab/KohakuTerrarium",
    category: "Utilidade / Desktop",
    section: "ESPECIALIZADOS",
    description: "Interface desktop para gerenciamento e monitoramento de ambientes de desenvolvimento locais (🟢 Free)",
    tags: ["desktop", "monitoramento", "ambientes", "dashboard"],
    keywords: ["kohakuterrarium", "terrarium", "desktop app", "monitoramento", "free"]
  },
  {
    id: "waza",
    name: "Waza",
    url: "https://github.com/tw93/Waza",
    category: "Design / CSS",
    section: "UX",
    description: "Biblioteca CSS utilitária focada em animações fluidas e micro-interações de interface (🟢 Free)",
    tags: ["css", "design", "animações", "micro-interações", "ui"],
    keywords: ["waza", "css utility", "animacoes", "micro-interacoes", "tw93", "free"]
  },
  {
    id: "markdown-viewer-skills",
    name: "Markdown Viewer Skills",
    url: "https://github.com/markdown-viewer/skills",
    category: "Utilidade / Docs",
    section: "UX",
    description: "Plugins e customizações de renderização rica para documentos Markdown em tempo real (🟢 Free)",
    tags: ["markdown", "viewer", "docs", "render"],
    keywords: ["markdown viewer skills", "skills", "markdown", "render", "viewer", "docs", "free"]
  },
  {
    id: "generative-manim",
    name: "Generative Manim",
    url: "https://github.com/marcelo-earth/generative-manim",
    category: "Midia / IA",
    section: "MIDIA",
    description: "Integração de LLMs com Manim para geração automática de animações matemáticas (🟢 Free)",
    tags: ["manim", "ia", "matemática", "animações", "render"],
    keywords: ["generative manim", "manim", "ia", "animacoes", "matematica", "free"]
  },
  {
    id: "ministack",
    name: "MiniStack",
    url: "https://github.com/ministackorg/ministack",
    category: "Infraestrutura / Cloud",
    section: "INFRAESTRUTURA",
    description: "Orquestrador local de containers extremamente leve (alternativa minimalista ao Kubernetes/Docker Compose) (🟢 Free)",
    tags: ["containers", "docker", "infra", "deploy", "orchestration"],
    keywords: ["ministack", "containers", "orchestration", "kubernetes", "docker", "self-hosted", "free"]
  },
  {
    id: "swingmx",
    name: "SwingMX",
    url: "https://swingmx.com/guide/introduction.html",
    category: "UX / Desktop",
    section: "UX",
    description: "Framework moderno de UI declarativa para Java Desktop (🟢 Free)",
    tags: ["ui", "java", "desktop", "swing", "declarativo"],
    keywords: ["swingmx", "swing", "java desktop", "ui framework", "declarative", "free"]
  },

  // DIRETORIOS E APIS GRATUITAS
  {
    id: "rapidapi-free-list",
    name: "RapidAPI Free Collection",
    url: "https://rapidapi.com/collection/list-of-free-apis",
    category: "Catalogo / APIs",
    section: "ESPECIALIZADOS",
    description: "Diretório unificado de APIs públicas e gratuitas hospedadas no hub RapidAPI (🟢 Free)",
    tags: ["apis", "catalogo", "rapidapi", "public-api"],
    keywords: ["rapidapi free collection", "rapidapi", "apis", "catalogo", "lista de apis", "free"]
  },
  {
    id: "vibecoding-waitlist",
    name: "VibeCoding Waitlist API",
    url: "https://www.reddit.com/r/vibecoding/comments/1r1k2yq/free_api_to_store_your_waitlist_signups_for_your/?tl=pt-br",
    category: "Servico / Marketing",
    section: "ESPECIALIZADOS",
    description: "Discussão e serviços gratuitos recomendados para coleta e armazenamento de e-mails de signups/waitlists (🟢 Free)",
    tags: ["waitlist", "signup", "emails", "lead-capture"],
    keywords: ["vibecoding waitlist", "waitlist", "signups", "lead capture", "marketing", "api", "free"]
  },
  {
    id: "dsacademy-realtime-apis",
    name: "DSAcademy Realtime APIs List",
    url: "https://blog.dsacademy.com.br/5-apis-gratuitas-para-extracao-de-dados-em-tempo-real/",
    category: "Catalogo / Dados",
    section: "DADOS",
    description: "Compilado de 5 APIs gratuitas voltadas para extração e consumo de dados em tempo real (🟢 Free)",
    tags: ["dados", "tempo-real", "extracao", "scraping", "api"],
    keywords: ["dsacademy realtime apis", "tempo real", "apis gratuitas", "extracao", "dados", "scraping", "free"]
  },
  {
    id: "weather-api",
    name: "Weather API",
    url: "https://www.weatherapi.com/",
    category: "Clima / API",
    section: "DADOS",
    description: "API global para clima em tempo real, previsões de até 14 dias, geolocalização e histórico de clima (🟢 Free)",
    tags: ["clima", "weather", "forecast", "previsao", "dados"],
    keywords: ["weather api", "clima", "previsao do tempo", "temperatura", "forecast", "api", "free"]
  },
  {
    id: "weatherbit-api",
    name: "Weatherbit API",
    url: "https://www.weatherbit.io/",
    category: "Clima / API",
    section: "DADOS",
    description: "API de clima de alta performance com dados históricos, tempo real e previsão via Machine Learning (🟢 Free)",
    tags: ["clima", "weather", "dados", "forecast"],
    keywords: ["weatherbit api", "weatherbit", "clima", "dados meteorologicos", "previsao", "machine learning", "free"]
  },
  {
    id: "gnews-api",
    name: "GNews API",
    url: "https://gnews.io/",
    category: "Noticias / API",
    section: "DADOS",
    description: "API simplificada para busca e extração de notícias globais do Google News in JSON (🟢 Free)",
    tags: ["noticias", "news", "rss", "feed"],
    keywords: ["gnews api", "gnews", "noticias", "google news", "news api", "free"]
  },
  {
    id: "current-news-api",
    name: "Currents API",
    url: "https://currentsapi.services/",
    category: "Noticias / API",
    section: "DADOS",
    description: "API de notícias mundiais atualizadas a cada minuto, com busca por região, idioma e tags (🟢 Free)",
    tags: ["noticias", "news", "feed", "global"],
    keywords: ["currents api", "current news", "noticias", "global news", "json news", "free"]
  },
  {
    id: "nyt-api",
    name: "New York Times API",
    url: "https://developer.nytimes.com/",
    category: "Noticias / API",
    section: "DADOS",
    description: "API oficial para acessar artigos, resenhas de livros, fotos e arquivos históricos do The New York Times (🟢 Free)",
    tags: ["noticias", "nyt", "arquivo", "livros"],
    keywords: ["new york times api", "nyt api", "artigos", "livros", "nytimes", "free"]
  },
  {
    id: "gemini-api",
    name: "Google Gemini API",
    url: "https://ai.google.dev/",
    category: "IA / API",
    section: "IA",
    description: "API oficial para desenvolvimento com os modelos multimodais de IA generativa Gemini do Google (🟢 Free)",
    tags: ["ia", "gemini", "multimodal", "google", "llm"],
    keywords: ["gemini api", "google gemini", "ia generativa", "llm", "multimodal", "free"]
  },
  {
    id: "claude-api",
    name: "Anthropic Claude API",
    url: "https://www.anthropic.com/api",
    category: "IA / API",
    section: "IA",
    description: "API para integração de modelos de IA generativa com raciocínio lógico avançado e foco ético Claude (🟢 Free)",
    tags: ["ia", "claude", "anthropic", "llm", "raciocinio"],
    keywords: ["claude api", "anthropic claude", "ia", "llm", "raciocinio", "free"]
  },
  {
    id: "grok-api",
    name: "xAI Grok API",
    url: "https://x.ai/api",
    category: "IA / API",
    section: "IA",
    description: "API de inferência para o Grok, o modelo de inteligência artificial de tempo real da xAI (🟢 Free)",
    tags: ["ia", "grok", "xai", "llm", "tempo-real"],
    keywords: ["grok api", "xai grok", "ia", "llm", "twitter", "tempo real", "free"]
  },
  {
    id: "football-data-org",
    name: "Football Data Org",
    url: "https://www.football-data.org/",
    category: "Esportes / API",
    section: "DADOS",
    description: "API pública de dados de futebol contendo partidas, tabelas de ligas mundiais, elencos e estatísticas (🟢 Free)",
    tags: ["futebol", "football", "esportes", "estatisticas"],
    keywords: ["football data org", "football-data", "futebol", "ligas", "esportes", "tabela", "free"]
  },
  {
    id: "nba-api",
    name: "NBA API",
    url: "https://github.com/swar/nba_api",
    category: "Esportes / API",
    section: "DADOS",
    description: "API cliente em Python para consumir estatísticas de jogadores, jogos e times diretamente do NBA.com (🟢 Free)",
    tags: ["nba", "basquete", "esportes", "estatisticas", "python"],
    keywords: ["nba api", "nba", "basquete", "esportes", "estatisticas", "swar", "free"]
  },
  {
    id: "espn-api",
    name: "ESPN API",
    url: "https://developer.espn.com/",
    category: "Esportes / API",
    section: "DADOS",
    description: "API oficial da ESPN para dados esportivos agregados, resultados ao vivo e grades de transmissão (🟢 Free)",
    tags: ["espn", "esportes", "resultados", "transmissao"],
    keywords: ["espn api", "espn", "esportes", "resultados ao vivo", "score", "free"]
  },
  {
    id: "nfse-api-federal",
    name: "NFSe API Federal",
    url: "https://www.gov.br/nfse/pt-br/biblioteca/documentacao-tecnica/apis-prod-restrita-e-producao",
    category: "Fiscal / APIs",
    section: "ESPECIALIZADOS",
    description: "Documentação técnica oficial do governo brasileiro para integração e emissão de NFS-e (Nota Fiscal de Serviço Eletrônica) (🟢 Free)",
    tags: ["fiscal", "nfse", "faturamento", "governo", "api"],
    keywords: ["nfse api federal", "nfse", "emissao de nota", "nota fiscal", "governo", "producao restrita", "api", "free"]
  },
  {
    id: "sped-nfe",
    name: "SPED-NFe (NFePHP)",
    url: "https://github.com/nfephp-org/sped-nfe",
    category: "Fiscal / PHP",
    section: "ESPECIALIZADOS",
    description: "Biblioteca PHP robusta para geração, assinatura digital (A1/A3) e envio de Notas Fiscais Eletrônicas (NF-e/NFC-e) para as SEFAZ autorizadoras do Brasil (🟢 Free)",
    tags: ["fiscal", "nfe", "nfce", "sefaz", "assinatura-digital", "php"],
    keywords: ["sped-nfe", "nfephp", "nota fiscal", "sefaz", "assinatura digital", "certificado a1", "certificado a3", "nfe", "nfce", "free"],
    manual: "### SPED-NFe (NFePHP) - Manual de Integração e Uso\n\nA biblioteca sped-nfe é a principal referência open-source em PHP para comunicação direta com a SEFAZ de todos os estados brasileiros, cobrindo geração de XML, assinatura com certificado digital e consulta de protocolos.\n\n#### 1. Instalação via Composer\n```bash\ncomposer require nfephp-org/sped-nfe\n```\n\n#### 2. Assinatura de XML com Certificado Digital (Exemplo Básico)\n```php\nuse NFePHP\\NFe\\Tools;\nuse NFePHP\\Common\\Certificate;\n\n// Carrega o certificado digital PFX (A1)\n$pfxContent = file_get_contents('caminho/para/certificado.pfx');\n$password = 'senha-do-certificado';\n$certificate = Certificate::readPfx($pfxContent, $password);\n\n// Carrega as configurações do emitente (ambiente, tipo de emissão, etc.)\n$configJson = json_encode([\n    \"atualizacao\" => \"2026-01-01 00:00:00\",\n    \"tpAmb\" => 2, // 1 - Produção, 2 - Homologação\n    \"razaosocial\" => \"Minha Empresa LTDA\",\n    \"cnpj\" => \"00000000000000\",\n    \"siglaUF\" => \"SP\",\n    \"schemes\" => \"PL_009_V4\",\n    \"versao\" => \"4.00\"\n]);\n\n$tools = new Tools($configJson, $certificate);\n```\n\n#### 3. Emissão de Notas Fiscais no CONTROLL\nAo projetar a infraestrutura de faturamento do **ERP Controll**, isole a biblioteca fiscal em um microsserviço ou worker desacoplado. A comunicação com a SEFAZ é síncrona e lenta; utilize filas assíncronas (ex: RabbitMQ, Redis queues) para processar o lote de notas sem bloquear o fluxo principal da aplicação."
  },
  {
    id: "tecnospeed-ferramentas",
    name: "TecnoSpeed Ferramentas Gratuitas",
    url: "https://www.tecnospeed.com.br/ferramentas-gratuitas",
    category: "Fiscal / Utilitarios",
    section: "ESPECIALIZADOS",
    description: "Coleção de ferramentas gratuitas para desenvolvedores fiscais — Monitor SEFAZ, Validador XML, Visualizador DANFE/DACTE e Conversor de Certificados (🟢 Free)",
    tags: ["fiscal", "danfe", "xml", "certificado-digital", "sefaz", "utilitarios"],
    keywords: ["tecnospeed", "ferramentas gratuitas", "status sefaz", "validador xml", "visualizador danfe", "conversor certificado", "free"],
    manual: "### TecnoSpeed Ferramentas Gratuitas - Manual de Uso\n\nA suíte de ferramentas gratuitas da TecnoSpeed auxilia desenvolvedores de ERPs e sistemas fiscais no Brasil a validar arquivos XML, monitorar a SEFAZ e converter certificados.\n\n#### 1. Monitor SEFAZ\n* Acompanha o status e a disponibilidade de comunicação das SEFAZ autorizadoras de todas as UFs brasileiras.\n* Útil para validar se falhas de emissão são causadas por indisponibilidade do webservice do governo.\n\n#### 2. Validador de XML e Visualizador DANFE\n* Valida a estrutura de arquivos XML da NF-e ou NFC-e contra os schemas da Nota Técnica correspondente.\n* Renderiza representações visuais em PDF do DANFE (Documento Auxiliar da Nota Fiscal Eletrônica) a partir do XML.\n\n#### 3. Conversor de Certificado Digital\n* Conversão rápida e segura de certificados digitais para formatos específicos necessários no ecossistema de infraestrutura de faturamento (ex: converter `.pfx` para pares de chaves `.key` e `.crt`)."
  },
  {
    id: "free-for-dev",
    name: "Free-For.Dev",
    url: "https://github.com/ripienaar/free-for-dev",
    category: "Infraestrutura / Catalogo",
    section: "ESPECIALIZADOS",
    description: "Índice massivo e colaborativo de serviços de nuvem, bancos de dados, APIs e infraestruturas com tiers gratuitos para desenvolvedores (🟢 Free)",
    tags: ["infraestrutura", "saas", "paas", "iaas", "banco-de-dados", "catalogo"],
    keywords: ["free-for-dev", "free for dev", "servicos gratis", "cloud gratis", "banco de dados gratis", "hosting gratis", "apis gratis", "free"],
    manual: "### Free-For.Dev - Manual de Referência e Redução de Custos\n\nO free-for.dev é a principal coletânea open-source da internet mapeando serviços de nuvem gratuitos para desenvolvedores e startups. Ele atua como base para desenhar arquiteturas de baixo ou custo zero.\n\n#### 1. Principais Categorias e Serviços Recomendados\n* **Hospedagem & PaaS**:\n  * **Vercel**: Hospedagem gratuita para frontends estáticos e Serverless.\n  * **Netlify**: Alternativa robusta para deploys Jamstack.\n  * **Render / Railway**: Hospedagem leve para pequenas APIs e containers com tiers free limitados.\n* **Bancos de Dados**:\n  * **Supabase**: PostgreSQL gratuito (2 projetos com 500MB de espaço).\n  * **MongoDB Atlas**: Cluster compartilhado gratuito com 512MB de armazenamento.\n  * **Neon**: Serverless PostgreSQL gratuito.\n* **APIs / CDNs / Email**:\n  * **Resend**: Envio de até 3.000 emails gratuitos por mês com DX moderna.\n  * **Cloudflare**: DNS, CDN global, DDoS protection e Workers gratuitos.\n\n#### 2. Regra de Arquitetura JAMESYSTEM para Custo Zero\nAo conceber novos aplicativos, priorize a combinação de serviços com tiers gratuitos generosos para manter o custo operacional de novos MVPs estritamente em R$ 0. Exemplo: Frontend na Vercel + Banco de dados no Supabase + Envio de e-mail com Resend + Cache/CDN na Cloudflare."
  },




  // PESQUISA E ACADEMICO (SCI-HUB & SCI-BOT)
  {
    id: "sci-bot",
    name: "Sci-Bot",
    url: "https://sci-bot.ru/",
    category: "Pesquisa / Academico",
    section: "ESPECIALIZADOS",
    description: "Interface e bot reverso para busca automatizada de artigos científicos e teses de acesso restrito (🟢 Free)",
    tags: ["pesquisa", "academico", "artigos", "papers", "bot"],
    keywords: ["sci-bot", "sci bot", "pesquisa academica", "artigos cientificos", "papers", "free"]
  },
  {
    id: "sci-hub",
    name: "Sci-Hub",
    url: "https://sci-hub.su/",
    category: "Pesquisa / Academico",
    section: "ESPECIALIZADOS",
    description: "Repositório mundial e mirror ativo de acesso livre a milhões de artigos e pesquisas científicas (🟢 Free)",
    tags: ["pesquisa", "academico", "papers", "ciência"],
    keywords: ["sci-hub", "sci hub", "papers", "artigos cientificos", "ciencia", "free"]
  },
  {
    id: "brasilapi",
    name: "BrasilAPI",
    url: "https://brasilapi.com.br",
    category: "Dados / APIs",
    section: "ESPECIALIZADOS",
    description: "API gratuita para acesso a dados públicos do Brasil (CEP, bancos, feriados, taxas, etc.) sem autenticação (🟢 Free)",
    tags: ["api", "brasil", "cep", "feriados", "ibge", "pix", "ncm", "registrobr"],
    keywords: ["brasilapi", "brasil api", "cep", "bancos", "feriados", "taxas", "ddd", "pix", "registrobr", "ncm", "ibge", "gratuito", "free"],
    manual: "### BrasilAPI - Manual de Integração e Uso\n\nBrasilAPI é uma API RESTful gratuita para obter informações de interesse público do Brasil, dispensando qualquer chave de acesso ou autenticação.\n\n#### 1. Como Usar (Exemplo JavaScript / Fetch)\n```javascript\n// Buscar dados de um CEP\nfetch('https://brasilapi.com.br/api/cep/v2/01001000')\n  .then(res => res.json())\n  .then(data => console.log(data));\n```\n\n#### 2. Instalação (Pacote Comunitário Node.js)\n```bash\nnpm install brasilapi\n```\nExemplo de uso:\n```javascript\nconst { cep } = require('brasilapi');\ncep('01001000').then(console.log);\n```\n\n#### 3. Endpoints Principais\n* **CEP (v1 & v2)**: `https://brasilapi.com.br/api/cep/v2/{cep}` - Busca de endereço por CEP (com dados geográficos integrados na v2).\n* **Feriados Nacionais**: `https://brasilapi.com.br/api/feriados/v1/{ano}` - Lista feriados nacionais do ano informado.\n* **Taxas**: `https://brasilapi.com.br/api/taxas/v1` - Retorna taxas de juros e índices oficiais do Brasil (Selic, CDI, etc.).\n* **Bancos**: `https://brasilapi.com.br/api/banks/v1` - Retorna lista de instituições financeiras registradas no Brasil.\n* **DDD**: `https://brasilapi.com.br/api/ddd/v1/{ddd}` - Retorna os municípios correspondentes ao código de área DDD informado.\n* **PIX (Participantes)**: `https://brasilapi.com.br/api/pix/v1/participants` - Retorna informações de todos os participantes do PIX.\n* **Registro.br (WHOIS)**: `https://brasilapi.com.br/api/registrobr/v1/{dominio}` - Consulta a disponibilidade e informações de domínios `.br`.\n* **NCM**: `https://brasilapi.com.br/api/ncm/v1` - Retorna códigos e descrições da Nomenclatura Comum do Mercosul.\n* **IBGE**: `https://brasilapi.com.br/api/ibge/uf/v1` - Lista unidades federativas (Estados) e dados geográficos oficiais do IBGE."
  },
  {
    id: "knowledge-catalog-okf",
    name: "Open Knowledge Format (OKF)",
    url: "https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md",
    category: "IA / Formato",
    section: "IA",
    description: "Especificação do Google Cloud para representação de conhecimento (Knowledge Bundles) consumível por agentes de IA e editável por humanos (🟢 Free)",
    tags: ["ia", "conhecimento", "documentacao", "formato", "markdown"],
    keywords: ["open knowledge format", "okf", "google cloud platform", "knowledge-catalog", "knowledge bundle", "agentes", "yaml frontmatter", "free"],
    manual: "### Open Knowledge Format (OKF) - Manual de Estruturação de Conhecimento\n\nO OKF (Open Knowledge Format) é um formato minimalista proposto pela Google Cloud para empacotamento de conhecimento autodocumentado, estruturado para ser legível por humanos e facilmente processado por agentes autônomos de IA.\n\n#### 1. Estrutura de Diretórios de um Bundle\nUm Bundle é um diretório simples contendo arquivos Markdown que representam conceitos e subdiretórios que formam a hierarquia do conhecimento:\n```\ncaminho/para/meu-bundle/\n├── index.md                      # Opcional. Índice geral do bundle.\n├── log.md                        # Opcional. Histórico de alterações.\n├── conceito-raiz.md              # Um conceito no nível do bundle.\n└── subcategoria/\n    ├── index.md                  # Índice da subcategoria.\n    └── conceito-detalhado.md     # Um conceito agrupado.\n```\n\n#### 2. Anatomia de um Documento de Conceito\nCada arquivo de conceito deve ser codificado em UTF-8 e possuir duas partes: Frontmatter YAML delimitado por `---` e o Corpo em Markdown livre.\n\n```yaml\n---\ntype: Skill                        # OBRIGATÓRIO (Tipo do conceito)\ntitle: \"Minha Nova Skill\"\ndescription: \"Uma skill de exemplo\"\nresource: \"file:///caminho/para/o/recurso\"\ntags: [\"exemplo\", \"skill\"]\ntimestamp: 2026-06-14T20:00:00Z\n---\n# Título do Conceito\nCorpo em Markdown livre contendo explicações estruturadas, tabelas ou códigos.\n```\n\n#### 3. Regra de Uso JAMESYSTEM\nAo estruturar memórias organizacionais, Playbooks de desenvolvimento ou Manuais em novos projetos, utilize a estrutura OKF baseada em diretórios Markdown com YAML frontmatter. Isso permite que qualquer agente IA que analise a base de conhecimento compreenda instantaneamente o tipo de recurso, escopo e descrição de cada conceito sem depender de parsers customizados."
  },
  {
    id: "optimizer-duck",
    name: "optimizerDuck",
    url: "https://github.com/itsfatduck/optimizerDuck",
    category: "Seguranca / Utilitarios",
    section: "SEGURANCA",
    description: "Utilitário portátil de código aberto para otimização de performance, controle de privacidade e remoção de telemetria no Windows (🟢 Free)",
    tags: ["seguranca", "otimizacao", "windows", "utilitarios", "privacidade"],
    keywords: ["optimizerduck", "itsfatduck", "otimizacao windows", "telemetria windows", "performance", "privacidade", "bloatware", "free"],
    manual: "### optimizerDuck - Manual de Otimização e Privacidade no Windows\n\nO optimizerDuck é uma ferramenta portátil e open-source em C# (.NET) para ajustar configurações profundas do sistema operacional Windows, reduzindo processos redundantes e desativando recursos invasivos de coleta de dados.\n\n#### 1. Precaução Absoluta\n> [!CAUTION]\n> Antes de aplicar qualquer otimização ou alteração via utilitários do sistema, é obrigatório criar um **Ponto de Restauração do Sistema**:\n> 1. Pressione `Win + R`, digite `systempropertiesprotection` e tecle Enter.\n> 2. Clique no botão **Criar** na guia 'Proteção do Sistema'.\n> 3. Dê um nome ao ponto de restauração e clique em Criar.\n\n#### 2. Principais Tweaks Recomendados\n* **Privacidade**: Desativar telemetria do Windows, ID de anúncio, telemetria do Office e Cortana.\n* **Performance**: Ajustar tempos de resposta de teclado, habilitar prioridade de processo para hosts de serviços de rede, e desabilitar limites de largura de banda reservados.\n* **Limpeza de Bloatware**: Desinstalação limpa de pacotes e aplicações pré-instaladas redundantes (Xbox, OneDrive, widgets do Windows) que geram consumo fantasma de RAM/CPU.\n\n#### 3. Regra de Estação de Trabalho JAMESYSTEM\nEsta ferramenta é sugerida para preparar computadores Windows locais que servirão como ambientes de desenvolvimento dedicados ao ecossistema JAMESYSTEM. Reduzir o overhead do Windows garante maior largura de banda de CPU e memória RAM para executar clusters locais do Docker, bancos PostgreSQL ou inferências locais de LLMs."
  },
  {
    id: "ponytail",
    name: "Ponytail",
    url: "https://github.com/DietrichGebert/ponytail",
    category: "IA / Agentes",
    section: "IA",
    description: "Habilidade de minimalismo técnico para agentes de IA que reduz drasticamente a geração de código superdimensionado (over-engineering) (🟢 Free)",
    tags: ["ia", "agentes", "code-generation", "simplicidade", "minimalismo"],
    keywords: ["ponytail", "dietrichgebert", "lazy senior developer", "yagni", "minimalismo", "revisao de codigo", "claude code", "free"],
    manual: "### Ponytail - Manual de Escrita de Código Minimalista com IA\n\nO Ponytail é uma ferramenta e filosofia que atua como um 'desenvolvedor sênior sutil e preguiçoso' no contexto de agentes de IA de codificação. Ele instrui o LLM a parar e pensar antes de escrever qualquer código redundante ou instalar dependências desnecessárias.\n\n#### 1. A Escada de Decisão Ponytail\nAntes de gerar qualquer bloco de código, o agente avalia as seguintes etapas na ordem estabelecida:\n1. **Necessidade (YAGNI)**: A funcionalidade é realmente necessária agora? Se não for, descarte-a.\n2. **Biblioteca Padrão**: A linguagem nativa já resolve isso (ex: `Array.prototype` no JS)? Use as funções nativas.\n3. **Plataforma Nativa**: O browser/OS já possui isso nativo (ex: `<input type=\"date\">` no HTML5 ou `URLSearchParams`)? Priorize o recurso da plataforma.\n4. **Dependências Existentes**: Já existe uma biblioteca instalada no projeto que faz isso? Reutilize-a.\n5. **Uma Linha**: Dá para resolver com uma única linha funcional? Escreva a linha única.\n6. **Código Mínimo**: Se as anteriores falharem, escreva o mínimo de linhas de código necessárias.\n\n#### 2. Comentários de Upgrade Path\nSempre que o agente adotar um atalho de simplicidade (como usar uma tag HTML nativa em vez de um datepicker complexo), ele insere um comentário específico indicando a escolha:\n```html\n<!-- ponytail: o navegador já possui esta função -->\n<input type=\"date\">\n```\n\n#### 3. Regra de Codificação JAMESYSTEM\nAo pair programar com agentes de IA (como Antigravity, Cursor, etc.), instancie os princípios do Ponytail para evitar que o agente 'super-entregue' soluções volumosas ou adicione dependências ao `package.json` sem justificativa prévia. Use a escada de decisão como instrução de restrição ativa."
  },
  {
    id: "gourmet-codegen",
    name: "Gourmet Codegen",
    url: "file:///d:/ProjetosCode/jamesystem-development-standards/skills/gourmet-codegen.md",
    category: "IA / Agentes",
    section: "IA",
    description: "Método de aceleração de backends profissionais (Clean Architecture, JWT, Migrations, Testes) orientando a IA de forma incremental (🟢 Free)",
    tags: ["ia", "agentes", "code-generation", "clean-architecture", "backend"],
    keywords: ["gourmet codegen", "pastelaria gourmet", "clean architecture", "jwt", "migrations", "testes unitarios", "cursor pro", "claude", "backend", "aceleracao", "free"],
    manual: "### Gourmet Codegen - Manual de Aceleração de Backends com IA\n\nO Gourmet Codegen é um método e conjunto de diretrizes para desenvolver backends profissionais rapidamente usando IAs generativas de código (como Cursor Pro e Claude), garantindo conformidade arquitetural imediata e segurança sem cair em códigos frágeis.\n\n#### 1. Princípios da Geração Gourmet\n* **Clean Architecture**: Isolar lógica de domínio das tecnologias externas (ORMs, Express, Fastify).\n* **Segurança Robusta**: Proteção de rotas baseada em Bearer Token e validação JWT.\n* **Migrations**: Controle de alterações de banco de dados por arquivos declarativos rastreáveis.\n* **Testes Unitários**: Garantir a estabilidade da lógica de negócios cobrindo os Use Cases.\n\n#### 2. Fluxo Sequencial de Prompts (Playbook)\n1. **Passo 1 (Domínio)**: Gerar entidades puras e desvinculadas de banco de dados ou ORM.\n2. **Passo 2 (Aplicação/Contratos)**: Definir Use Cases e interfaces (contratos) de repositórios.\n3. **Passo 3 (Infraestrutura)**: Configurar ORM, migrations, criptografia e JWT de autenticação.\n4. **Passo 4 (Presentation)**: Criar controllers HTTP, middlewares de autenticação e rotas.\n5. **Passo 5 (Testes)**: Implementar testes unitários para os Use Cases usando mocks de infraestrutura.\n\n#### 3. Checklist de Validação Humana\n* **Sanidade de Dependências**: Garantir que as camadas de Domínio e Aplicação não tenham dependências de infraestrutura física.\n* **Segredos**: Chaves e credenciais devem estar estritamente no `.env`.\n* **Tratamento de Erros**: Respostas HTTP limpas e sem vazamento de stack traces em produção."
  },
  {
    id: "testing-jest",
    name: "Jest Testing (Next.js)",
    url: "file:///d:/ProjetosCode/jamesystem-development-standards/skills/testing-jest.md",
    category: "IA / Agentes",
    section: "IA",
    description: "Padrão de testes unitários Jest para Next.js no ecossistema JAMESYSTEM (🟢 Free)",
    tags: ["ia", "testes", "jest", "nextjs", "frontend", "backend"],
    keywords: ["jest testing", "testes unitarios", "nextjs jest", "regras de negocio", "testing library", "erp controll", "free"],
    manual: "### Jest Testing (Next.js) - Manual de Testes de Regras de Negócio\n\nEste manual define o padrão de testes unitários com Jest para projetos Next.js no ecossistema JAMESYSTEM.\n\n#### 1. Arquivos de Configuração Básica\n* **jest.config.ts**: Configura o Jest com o compilador do Next.js via `next/jest`.\n* **jest.setup.ts**: Importa `@testing-library/jest-dom` para estender asserções de teste.\n* **package.json**: Define scripts de execução: `test` (executa tudo), `test:watch` (monitora alterações) e `test:coverage` (cobertura de código).\n\n#### 2. Regras Críticas de Negócio a Testar\n* **Navegação Dinâmica**: Garantir restrição de acesso por segmento (ex: ADVOCACIA não vê PDV/Estoque; VAREJO não vê Agenda/Agendamento).\n* **Termos e Labels**: Termos financeiros mudam por segmento (ex: Honorários na advocacia; Vendas no varejo; Consultas na saúde).\n* **Precificação/Planos**: Garantir isolamento de planos por tipo de documento (CPF não vê planos corporativos CNPJ e vice-versa).\n* **Mapeamento de Alias**: Rota de agenda deve apontar internamente para appointments.\n\n#### 3. Práticas Recomendadas\n* **Não começar por testes visuais**: Focar em testar lógica pura das regras de negócio (funções utilitárias, hooks e controllers).\n* **Preservar produção**: Não alterar banco de dados, rotas ou a lógica principal além do necessário para tornar as funções testáveis (como transformá-las em funções puras)."
  },
  {
    id: "proteus",
    name: "Proteus",
    url: "https://github.com/rafabd1/Proteus",
    category: "Segurança / Agentes",
    section: "SEGURANCA",
    description: "Plugin para Claude Code/Codex e runtime local de pesquisa estruturada de vulnerabilidade contínua (🟢 Free)",
    tags: ["seguranca", "agentes", "vulnerabilidades", "pentest", "claude-code"],
    keywords: ["proteus", "rafabd1", "seguranca de codigo", "vulnerabilidades", "off-sec", "offensive research", "claude code", "codex", "plugin", "free"],
    manual: "### Proteus - Manual de Pesquisa de Vulnerabilidades com IA\n\nProteus é um plugin de IA e CLI voltado para análise estruturada de vulnerabilidades de segurança e modelagem de ameaças locais.\n\n#### 1. Casos de Uso e Recursos\n* **Modelagem de Ameaças**: Auxilia o agente de IA a modelar caminhos de ataque como um invasor local.\n* **Persistência Local**: Usa o banco de dados leve nativo `node:sqlite` (exige Node.js 24+) para rastrear o histórico de descobertas e evitar o reprocessamento de brechas já analisadas.\n* **Varredura e Auditoria Contínua**: Permite mapear portas, rotas expostas e avaliar conformidade de código sem enviar dados confidenciais para fora da rede local.\n\n#### 2. Instalação e Ativação\n* Adicione o plugin no Claude Code usando o comando:\n  `/plugin marketplace add rafabd1/Proteus`\n* A persistência de dados será mantida no arquivo `.proteus.db` gerado na raiz do projeto."
  },
  {
    id: "callmebot",
    name: "CallMeBot",
    url: "https://callmebot.com/blog/free-api-whatsapp-messages/",
    category: "Dados / APIs",
    section: "ESPECIALIZADOS",
    description: "API de alta velocidade e gratuita para envio de notificações WhatsApp pessoal para o seu próprio telefone (🟢 Free)",
    tags: ["api", "notificacoes", "whatsapp", "alertas", "comunicacao"],
    keywords: ["callmebot", "whatsapp api", "notificacoes gratis", "alertas", "devops alerts", "mensagens", "free"],
    manual: "### CallMeBot - Manual de Alertas e Notificações Rápidas\n\nCallMeBot é um serviço gratuito simplificado de mensageria pessoal via WhatsApp, ideal para monitorar fluxos de infraestrutura e deploys.\n\n#### 1. Registro do Bot (2 minutos)\n- Adicione o contato oficial do bot no celular: **`+34 694 242 562`**.\n- Envie a mensagem de autorização: `I allow callmebot to send me messages`.\n- O bot responderá imediatamente com sua **API Key**.\n\n#### 2. Integração por Requisição HTTP GET\nEnvie alertas usando chamadas urlencoded com suporte a formatações (negrito com `*`, itálico com `_`):\n```bash\ncurl -X GET \"https://api.callmebot.com/whatsapp.php?phone=[numero_com_ddi_ddd]&text=*JAMESYSTEM*:+Deploy+Fase+1+concluido.&apikey=[sua_api_key]\"\n```"
  },
  {
    id: "socraticode",
    name: "SocratiCode",
    url: "https://github.com/giancarloerra/SocratiCode",
    category: "IA / Agentes",
    section: "IA",
    description: "Servidor MCP local e open source para compreensão profunda de codebase com pesquisa semântica híbrida e grafos de dependências (🟢 Free)",
    tags: ["ia", "agentes", "codebase", "mcp", "semantic-search"],
    keywords: ["socraticode", "mcp server", "giancarloerra", "pesquisa semantica", "codebase understanding", "grafos de dependencias", "analise de impacto", "local", "privado", "free"],
    manual: "### SocratiCode - Manual de Compreensão Profunda de Código\n\nSocratiCode fornece análise local estruturada de bases de código baseada em grafos AST, rodando no Docker local com Ollama e Qdrant.\n\n#### 1. Diferenciais Técnicos\n* **AST-Aware Chunking**: Divide os arquivos de código respeitando a lógica sintática de classes, métodos e funções antes de gerar embeddings locais.\n* **Reciprocal Rank Fusion (RRF)**: Combina a precisão da busca tradicional por palavras-chave com a flexibilidade da busca semântica vetorial.\n* **Blast Radius**: Rastreia de forma interativa a propagação e impactos de mudanças em nível de símbolo (ex: 'se eu alterar a função X, o que quebra no controller Y?').\n\n#### 2. Como Inicializar no Docker\n- Inicie a stack local:\n  `docker compose up -d`\n- Registre o servidor MCP no seu ambiente do Claude Code informando o path do container Docker com montagem de volume local (`-v .:/workspace`)."
  },
  {
    id: "open-mock",
    name: "Open Mock",
    url: "https://open-mock.vercel.app",
    category: "UX / Visual Mockups",
    section: "ESPECIALIZADOS",
    description: "Serviço e catálogo contendo 49 mockups visuais realistas de chats e notificações para apps populares (Slack, WhatsApp, etc.) (🟢 Free)",
    tags: ["design", "mockup", "ux", "slack", "whatsapp", "email"],
    keywords: ["open mock", "mockup", "visual interface", "slack mockup", "whatsapp mockup", "screenshot generator", "design tools", "free"],
    manual: "### Open Mock - Manual de Geração de Mockups Visuais\n\nOpen Mock destina-se à criação de capturas de tela e mockups gráficos de mensagens simuladas em 49 canais diferentes (Slack, e-mail, WhatsApp, Twitter/X, Discord, etc.) para fins de apresentação e documentação de UX.\n\n#### 1. Casos de Uso\n* **Apresentações Comerciais**: Criar mockups realistas de alertas de sistema enviados por canais JAMESYSTEM sem violar termos de privacidade de clientes reais.\n* **Documentação de Processos**: Alimentar manuais de projetos com imagens representativas e nítidas geradas a partir de parâmetros textuais.\n* **Prototipação de Fluxos**: Validar visões com clientes antes de implementar os canais de mensageria finais de e-commerce ou ERP."
  },
  {
    id: "understand-anything",
    name: "Understand Anything",
    url: "https://github.com/Egonex-AI/Understand-Anything",
    category: "IA / Agentes",
    section: "IA",
    description: "Ferramenta CLI e plugin que converte codebases complexos em grafos de conhecimento interativos, clicáveis e questionáveis (🟢 Free)",
    tags: ["ia", "codebase", "knowledge-graph", "claude-code", "cursor"],
    keywords: ["understand anything", "egonex-ai", "grafo de conhecimento", "visualizacao de codigo", "dependencias de funcao", "claude code plugin", "cursor plugin", "free"],
    manual: "### Understand Anything - Manual de Visualização de Codebase\n\nUnderstand Anything é um gerador de grafos de conhecimento estruturais de código para acelerar o onboarding e mapeamento de dependências.\n\n#### 1. Principais Comandos da Ferramenta\n* **/understand**: Executa o indexador multi-agente e gera o grafo de dependências. Suporta `--language pt` para documentação da UI traduzida em Português.\n* **/understand-knowledge --wiki <caminho>**: Lê e converte wikis do padrão Karpathy (index.md) em grafos conceituais interconectados com clusters de comunidades no navegador.\n* **/understand-diff**: Mapeia ripple effects e pontos de quebra analisando a árvore de símbolos local antes do push.\n\n#### 2. Instalação Rápida (Windows/PowerShell)\nExecute o instalador oficial que clona o repositório em `~/.understand-anything/repo` e cria os symlinks para a sua IDE/CLI:\n`iwr -useb https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/install.ps1 | iex`"
  },
  {
    id: "claude-skills-collection",
    name: "Claude Skills Collection",
    url: "https://github.com/abubakarsiddik31/claude-skills-collection",
    category: "IA / Agentes",
    section: "IA",
    description: "Coleção aberta de skills, instruções e prompts avançados otimizados para Claude e Claude Code (🟢 Free)",
    tags: ["ia", "prompts", "skills", "claude-code", "claude"],
    keywords: ["claude skills collection", "abubakarsiddik31", "prompts claude", "claude code skills", "instrucoes de agentes", "vibecoding", "free"],
    manual: "### Claude Skills Collection - Guia de Prompts e Ativação de Skills\n\nCatálogo contendo 204 skills estruturadas divididas em 13 categorias, facilitando a adoção de workflows avançados baseados em agentes no Claude Code.\n\n#### 1. Casos de Uso e Skills Comuns\n* **engineering/tdd**: Estrutura um loop disciplinado de TDD com fatiamento vertical e testes unitários prioritários.\n* **productivity/grill-me**: Um guia de entrevista socrática para alinhar as premissas e identificar inconsistências em planos de desenvolvimento antes de iniciar o código.\n* **productivity/caveman**: Reduz drasticamente as respostas da IA a termos curtos e técnicos, resultando em economia de até 60% de tokens de saída.\n* **productivity/handoff**: Consolida o contexto operacional da sessão em um bloco denso de leitura para agentes que continuarão a tarefa.\n\n#### 2. Como Ativar\nCopie a estrutura do arquivo `.md` de uma skill desejada para `.agents/skills/[nome-da-skill]/SKILL.md` na raiz do projeto para o Claude importá-la como instrução local automática."
  },
  {
    id: "architecture-manual",
    name: "Manual de Arquitetura Intermediária",
    url: "file:///d:/ProjetosCode/jamesystem-development-standards/references/architecture.md",
    category: "Arquitetura / Padrões",
    section: "CORE",
    description: "Manual bruto de decisões estruturais e pre-mades (Cache, Resiliência, Modelagem) projetados para o Inverno dos Tokens (🟢 Free)",
    tags: ["arquitetura", "cache", "resiliência", "banco de dados", "inverno-dos-tokens"],
    keywords: ["architecture", "cache", "redis", "cassandra", "mongodb", "circuit breaker", "resilience", "data modeling", "1m registros", "free"],
    manual: "### Manual Bruto de Arquitetura Intermediária\n\nEste manual compila as decisões arquiteturais pre-mades da JAMESYSTEM para garantir velocidade e baixo custo de manutenção com modelos LLM.\n\n#### 1. Cache Layer\n- **Onde usar**: Em dados lidos 10x mais que escritos (Eventual Consistency).\n- **Evicção**: Sempre use TTL (Time To Live). Padrão mínimo de 5 minutos, máximo de 24h.\n\n#### 2. Resilience Patterns\n- **Circuit Breaker**: Protege o sistema contra falhas em cascata ao 'abrir' o circuito de chamadas para APIs externas instáveis.\n- **Retries + Jitter**: Nunca faça retry imediato ou fixo. Use backoff exponencial com ruído aleatório para evitar ataques de manada (Thundering Herd).\n\n#### 3. Data Modeling\n- **Cassandra**: Masterless, escalabilidade linear, perfeito para alta taxa de gravação sem JOINs (ex: Telemetria, Logs).\n- **MongoDB**: Ideal para estruturas hierárquicas mutáveis e catálogo de produtos.\n- **Ingestão Massiva (1M+)**: Use Batching, Bulk Loading nativo (`COPY`) ou Mensageria (Kafka/RabbitMQ). Nunca insira linha a linha."
  },
  {
    id: "yt-dlp",
    name: "yt-dlp",
    url: "https://github.com/yt-dlp/yt-dlp",
    category: "Utilitários / Mídia",
    section: "OPEN-SOURCE",
    description: "Downloader CLI avançado de mídia para baixar vídeos e áudios em alta qualidade de mais de 1.700 sites (🟢 Free)",
    tags: ["mídia", "download", "cli", "vídeo", "áudio"],
    keywords: ["yt-dlp", "youtube-dl", "downloader", "video downloader", "ffmpeg", "arquivamento", "offline", "free"],
    manual: "### yt-dlp - Manual de Download de Mídia\n\nFerramenta de linha de comando baseada em Python para download de mídia de centenas de plataformas com manipulação avançada de formatos.\n\n#### 1. Como Instalar\nRequer Python 3.10+ e FFmpeg (para mesclar áudio e vídeo).\n```bash\npython3 -m pip install -U yt-dlp\n```\n\n#### 2. Casos de Uso Comuns\n- **Download em Máxima Qualidade**: Baixar o melhor vídeo e o melhor áudio disponíveis e combiná-los automaticamente (requer ffmpeg).\n  ```bash\n  yt-dlp -f \"bv+ba\" \"https://youtube.com/watch?v=EXEMPLO\"\n  ```\n- **Extração Apenas de Áudio**: Útil para arquivar podcasts ou músicas.\n  ```bash\n  yt-dlp -x --audio-format mp3 \"URL\"\n  ```"
  },
  {
    id: "stirling-pdf",
    name: "Stirling-PDF",
    url: "https://github.com/Stirling-Tools/Stirling-PDF",
    category: "Utilitários / Documentos",
    section: "OPEN-SOURCE",
    description: "Plataforma self-hosted avançada para manipulação offline de PDFs (OCR, merge, edição, conversão) sem vazar dados sensíveis (🟢 Free)",
    tags: ["pdf", "ferramentas", "self-hosted", "documentos", "segurança"],
    keywords: ["stirling", "pdf", "acrobat", "ilovepdf", "ocr", "tesseract", "merge", "split", "assinatura", "free"],
    manual: "### Stirling-PDF - Manual de Manipulação de PDF Self-Hosted\n\nUma alternativa local e segura a ferramentas de PDF na nuvem, garantindo que documentos com dados sensíveis nunca saiam da sua rede.\n\n#### 1. Instalação via Docker\nA maneira mais segura e rápida de rodar localmente:\n```bash\ndocker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf\n```\n\n#### 2. Casos de Uso Práticos\n- **Pipelines Jurídicos e Contábeis**: Utilizado para assinar digitalmente, unir dezenas de comprovantes em um único dossiê e aplicar redação (tarja preta) em dados de clientes antes de enviar para terceiros.\n- **Digitalização Pesquisável**: Aplica OCR em lote usando o Tesseract em PDFs antigos escaneados como imagem, permitindo seleção de texto."
  },
  {
    id: "homepage",
    name: "Homepage",
    url: "https://github.com/gethomepage/homepage",
    category: "Infraestrutura / Dashboard",
    section: "INFRAESTRUTURA",
    description: "Dashboard estático hiper-responsivo e altamente personalizável para agregar o status de servidores e serviços homelab (🟢 Free)",
    tags: ["dashboard", "homelab", "self-hosted", "monitoramento"],
    keywords: ["homepage", "gethomepage", "dashboard", "homelab", "servidor", "status", "docker discovery", "free"],
    manual: "### Homepage - Manual de Dashboard Unificado\n\nPainel frontal para agregar status em tempo real (CPU, RAM, Discos, APIs) de todos os serviços da sua infraestrutura.\n\n#### 1. Configuração e Auto-Discovery\nInstalação via Docker. O Homepage possui integração com a API do Docker, permitindo *auto-discovery* via labels nos seus containers, evitando configuração manual pesada.\n\n#### 2. Casos de Uso\n- **Painel Corporativo de Operações**: Agrega atalhos e status de saúde do ERP, painel de monitoramento do Grafana, interface de bancos de dados e Proxies em uma única tela inicial leve.\n- **Homelab Privado**: Central de mídia mostrando requisições do Pi-Hole, streams ativos no Plex e relatórios de downloads."
  },
  {
    id: "localsend",
    name: "LocalSend",
    url: "https://github.com/localsend/localsend",
    category: "Utilitários / Rede",
    section: "OPEN-SOURCE",
    description: "Aplicativo cross-platform para transferência offline, segura e veloz de arquivos na mesma rede local (alternativa multiplataforma ao AirDrop) (🟢 Free)",
    tags: ["transferência", "arquivos", "rede-local", "p2p", "offline"],
    keywords: ["localsend", "airdrop", "compartilhamento", "lan", "wi-fi", "offline", "zero-config", "segurança", "free"],
    manual: "### LocalSend - Manual de Transferência LAN P2P\n\nFerramenta para enviar arquivos entre Windows, Mac, Linux, iOS e Android instantaneamente na mesma rede WiFi, sem necessidade de internet ou servidores.\n\n#### 1. Como Funciona\n- Utiliza **mDNS/Bonjour** para descobrir outros dispositivos na rede local com o app aberto automaticamente (Zero-config).\n- Transfere dados via protocolo HTTPS REST com criptografia ponta a ponta (TLS 1.2+).\n\n#### 2. Casos de Uso na JAMESYSTEM\n- **Ambiente de Escritório Isolado**: Transferência de bases de dados massivas, dumps SQL ou compilações de aplicativos pesados entre notebooks de desenvolvedores sem gargalar a internet externa do escritório."
  },
  {
    id: "appflowy",
    name: "AppFlowy",
    url: "https://github.com/AppFlowy-IO/AppFlowy",
    category: "Produtividade / Workspace",
    section: "OPEN-SOURCE",
    description: "Workspace colaborativo focado em soberania de dados, integrando IA local e bancos de dados — a principal alternativa open source ao Notion (🟢 Free)",
    tags: ["workspace", "notas", "projetos", "self-hosted", "ia"],
    keywords: ["appflowy", "notion", "workspace", "base de conhecimento", "wiki", "offline-first", "ollama", "free"],
    manual: "### AppFlowy - Manual de Workspace Soberano\n\nPlataforma de anotações e bancos de dados rica em blocos, desenhada primariamente para funcionar *offline-first* e proteger a privacidade das ideias e documentos.\n\n#### 1. Arquitetura e IA Local\n- Construído com Rust (alta performance) e Flutter.\n- Pode ser conectado a LLMs rodando na própria máquina (via Ollama) para resumos e brainstorming dentro dos documentos sem enviar propriedades intelectuais para a nuvem.\n\n#### 2. Casos de Uso Corporativo\n- **Wiki de Arquitetura Interna**: Hospedar manuais de desenvolvimento, guias de onboard, schemas de banco de dados e playbooks de resposta a incidentes na intranet local da empresa usando o AppFlowy Cloud self-hosted via Docker."
  },
  {
    id: "immich",
    name: "immich",
    url: "https://github.com/immich-app/immich",
    category: "Mídia / IA",
    section: "INFRAESTRUTURA",
    description: "Plataforma completa de backup e gestão de fotos self-hosted com recursos de IA avançados de busca semântica, OCR e reconhecimento facial (🟢 Free)",
    tags: ["fotos", "backup", "self-hosted", "ia", "machine-learning"],
    keywords: ["immich", "google photos", "galeria", "nas", "reconhecimento facial", "busca semantica", "ocr", "free"],
    manual: "### immich - Manual de Backup de Mídia Inteligente\n\nSolução de galeria em infraestrutura própria, que roda modelos de Machine Learning locais para indexar o seu acervo pessoal ou empresarial de imagens.\n\n#### 1. Capacidades de IA Integradas\n- **CLIP (Busca Semântica)**: Permite pesquisar em linguagem natural (ex: \"documentos em cima da mesa azul\").\n- **Facial Recognition**: Clusterização e agrupamento de indivíduos.\n\n#### 2. Aviso de Produção\n> [!WARNING]\n> O Immich está sob desenvolvimento extremamente rápido. Nunca o utilize como *única* fonte de backup. Implemente sempre a regra 3-2-1 (3 cópias, 2 mídias diferentes, 1 cópia off-site)."
  },
  {
    id: "reactive-resume",
    name: "Reactive-Resume",
    url: "https://github.com/AmruthPillai/Reactive-Resume",
    category: "Produtividade / Carreira",
    section: "OPEN-SOURCE",
    description: "Construtor de currículos gratuito e self-hostável com preview em tempo real e integração com IAs para assistência na escrita (🟢 Free)",
    tags: ["currículo", "carreira", "construtor", "pdf", "ia"],
    keywords: ["reactive-resume", "resume builder", "curriculo", "ats friendly", "pdf", "vagas", "free"],
    manual: "### Reactive-Resume - Manual de Gestão de Perfis\n\nUma ferramenta baseada em React/Vite capaz de renderizar PDFs perfeitos no lado do cliente sem depender de infraestruturas pesadas.\n\n#### 1. IA Bring Your Own Key (BYOK)\nPermite integrar sua própria chave da OpenAI, Gemini ou Anthropic para que o sistema gere sugestões e melhore as frases do currículo diretamente no editor.\n\n#### 2. Casos de Uso JAMESYSTEM\n- Pode ser encapsulado/oferecido em módulos de RH para gerar fichas padronizadas de colaboradores em exportações PDF consistentes para apresentação de alocação (bodyshop) a clientes corporativos."
  },
  {
    id: "whisper",
    name: "Whisper",
    url: "https://github.com/openai/whisper",
    category: "IA / Modelos",
    section: "IA",
    description: "Modelo robusto de reconhecimento automático de fala (ASR) e tradução da OpenAI para transcrição offline em 99 idiomas (🟢 Free)",
    tags: ["ia", "transcrição", "áudio", "machine-learning", "asr"],
    keywords: ["whisper", "openai", "transcrição", "reconhecimento de voz", "legenda", "srt", "audio para texto", "offline", "free"],
    manual: "### Whisper (OpenAI) - Manual de Transcrição Local\n\nModelo open-source Transformer de ponta a ponta, insensível a sotaques e ruídos de fundo, executável na própria máquina.\n\n#### 1. Instalação de Requisitos\nExige FFmpeg para decodificar o áudio, e Python + PyTorch.\n```bash\npip install -U openai-whisper\n```\n\n#### 2. Hierarquia de Modelos (Tokens vs Precisão)\nModelos pequenos (`tiny`, `base`) exigem pouca VRAM (~1GB) e rodam rápido em CPU, mas com menor precisão. O modelo `large-v3` atinge nível humano em transcrições, mas consome 10GB+ de VRAM.\n\n#### 3. Casos de Uso\n- Transcrever dezenas de horas de reuniões técnicas antigas para gerar documentação automatizada, sem pagar taxas de transição de nuvem por minuto."
  },
  {
    id: "n8n",
    name: "n8n",
    url: "https://github.com/n8n-io/n8n",
    category: "Operações / Automação",
    section: "OPERACAO",
    description: "Plataforma visual robusta de automação de workflows baseada em nós para integrar centenas de APIs e criar Agentes de IA (🟢 Free)",
    tags: ["automação", "workflows", "no-code", "low-code", "integração"],
    keywords: ["n8n", "zapier", "make", "workflows", "automacao", "langchain", "ia agents", "processos", "free"],
    manual: "### n8n - Manual de Orquestração e Automação de Fluxos\n\nAlternativa self-hostável e *fair-code* ao Zapier, desenhada para cenários complexos onde código (JS/Python) precisa coexistir com nós visuais.\n\n#### 1. Casos de Uso Avançados\n- **Criação Rápida de Agentes IA**: Utiliza nós nativos baseados no LangChain para construir agentes autônomos equipados com *tools* (ex: acessar banco, buscar no Google) injetados diretamente no fluxo visual.\n- **Sincronização ERP**: Conectar Webhooks de plataformas de e-commerce ao banco PostgreSQL próprio para atualizar estoques instantaneamente sem depender de crons pesados.\n\n#### 2. Deploy em Produção\nUse a imagem Docker `docker.n8n.io/n8nio/n8n`. Para cargas altas de execução assíncrona, configure o *Queue-mode* utilizando workers distribuídos orquestrados via Redis/BullMQ."
  },
  {
    id: "firecrawl",
    name: "Firecrawl",
    url: "https://github.com/mendableai/firecrawl",
    category: "IA / Dados",
    section: "DADOS",
    description: "API e crawler open-source que converte URLs inteiras em Markdown ou JSON estruturado impecável para alimentar modelos de IA e RAGs (🟢 Free)",
    tags: ["scraping", "crawler", "ia", "rag", "markdown"],
    keywords: ["firecrawl", "mendable", "web scraping", "llm crawler", "markdown", "extracao de dados", "zod schema", "free"],
    manual: "### Firecrawl - Manual de Ingestão de Dados para IA\n\nFerramenta especializada em resolver o problema do \"lixo de HTML\" ao ingerir páginas da web para o contexto de um LLM.\n\n#### 1. Capacidades\n- Converte DOM massivo em puro Markdown focado no conteúdo, eliminando menus, pop-ups e headers invisíveis.\n- Permite extração estruturada: você fornece um Zod Schema via código e a ferramenta devolve a página preenchida em um JSON tipado.\n- Integra via servidor MCP (Model Context Protocol) diretamente com ferramentas locais de desenvolvimento assistido.\n\n#### 2. Casos de Uso Práticos\n- **Monitoramento Competitivo**: Scrapeia automaticamente landing pages de concorrentes na web, converte em JSON estruturado com preços e atualiza o banco de dados interno diariamente."
  },
  {
    id: "trellis",
    name: "Trellis",
    url: "https://github.com/mindfold-ai/trellis",
    category: "IA / Agentes",
    section: "IA",
    description: "Harness de agentes open source de contexto persistente para Claude Code que elimina a amnésia de sessões (🟢 Free)",
    tags: ["ia", "agentes", "persistência", "contexto", "claude-code"],
    keywords: ["trellis", "mindfold-ai", "contexto persistente", "amnesia", "claude code", "harness", "framework", "desenvolvimento", "free"],
    manual: "### Trellis - Manual de Contexto Persistente para Claude Code\n\nO Trellis é um harness de agentes open source que cria uma estrutura `.trellis/` no seu repositório local para armazenar demandas, normas, progresso e logs, evitando que o Claude Code reinicie o contexto do zero em cada nova sessão.\n\n#### 1. Estrutura do Diretório `.trellis` e Ciclos\n- **Fluxo Geral**: Planejar -> Implementar -> Validar -> Persistir a experiência de volta no projeto.\n- **Persistência**: Ao encerrar o ciclo, os aprendizados e o estado atual são documentados dentro do diretório, servindo de bootstrap automático na próxima execução.\n\n#### 2. Como Utilizar\n1. Instale o trellis no seu ambiente CLI do Claude Code.\n2. Inicialize o projeto executando:\n   ```bash\n   trellis init\n   ```\n3. Siga o fluxo estruturado para documentar as demandas e a especificação atual de trabalho antes de iniciar o desenvolvimento."
  },
  {
    id: "app-models",
    name: "Modelos de Aplicativo (Tauri, Expo, Capacitor)",
    url: "https://github.com/jamesismos/jamesystem-development-standards/blob/main/references/app-models.md",
    category: "Arquitetura",
    section: "CORE",
    description: "Manual bruto de identidade arquitetural e padrões de segurança para apps Desktop (Tauri), Celular (Expo) e Híbridos (Capacitor) (🟢 Free)",
    tags: ["arquitetura", "desktop", "mobile", "hibrido", "seguranca", "tauri", "expo", "capacitor"],
    keywords: ["app-models", "tauri", "expo", "capacitor", "react native", "next.js", "seguranca", "pwa", "jwt", "tls pinning", "securestore", "keychain", "keystore", "csp", "ipc", "boilerplates"],
    manual: "### Modelos de Aplicativo - Manual de Identidade e Segurança\n\nEste manual define a identidade de engenharia e os padrões mandatórios para aplicações desktop, celulares e híbridas da JAMESYSTEM.\n\n#### 1. Stacks Oficiais\n- **Desktop**: Tauri (Rust + Web Stack padrão Next.js/React/Tailwind).\n- **Celular (Mobile Nativo)**: React Native + Expo (TypeScript e Expo Router).\n- **Híbrido (PWA + Capacitor)**: Next.js PWA + Capacitor (Build Estático SSG).\n\n#### 2. Base de Segurança\n- **Criptografia em Repouso**: Utilização de chaves nativas do sistema (expo-secure-store no mobile, Keychain/Keyring no desktop).\n- **Criptografia em Trânsito**: TLS Pinning em canais financeiros ou sensíveis.\n- **Isolamento de IPC**: Bloqueio de APIs shell e scripts arbitrários no frontend do Tauri, executando operações por comandos em Rust.\n- **CSP (Content Security Policy)**: Diretiva rígida bloqueando unsafe-inline e delimitando conexões permitidas."
  },
  {
    id: "librepods",
    name: "LibrePods",
    url: "https://github.com/kavishdevar/librepods",
    category: "Engenharia Reversa",
    section: "OPEN-SOURCE",
    description: "Implementação de código aberto do protocolo proprietário dos AirPods da Apple, permitindo recursos nativos (controle de ruído, bateria, gestos) em Linux e Android (🟢 Free)",
    tags: ["bluetooth", "airpods", "apple", "linux", "android", "reverse-engineering", "hardware"],
    keywords: ["librepods", "airpods", "apple", "linux", "android", "bluetooth", "noise cancellation", "ear detection"],
    manual: "### LibrePods - Manual de Suporte a Hardware Apple\n\nLibrePods permite utilizar funcionalidades restritas do ecossistema Apple em plataformas abertas como Linux e Android.\n\n#### 1. Capacidades Principais\n- **Controle Total**: Alternância de modos de ruído, detecção de ouvido, status preciso de bateria.\n- **Recursos Avançados**: Head gestures e conversational awareness funcionais em Android e Linux.\n\n#### 2. Casos de Uso Práticos\n- **Ambientes Híbridos**: Desenvolvedores que utilizam estações de trabalho Linux mas possuem periféricos Apple (AirPods) podem obter a mesma experiência (ou superior) de integração de hardware que teriam no macOS."
  },
  {
    id: "pixelrag",
    name: "PixelRAG",
    url: "https://github.com/StarTrail-org/PixelRAG",
    category: "IA / RAG Visual",
    section: "IA",
    description: "Motor de busca visual e RAG que converte documentos e páginas web em screenshots (preservando tabelas e layouts) para indexação multimodal, com suporte nativo ao Claude Code (🟢 Free)",
    tags: ["rag", "ia", "multimodal", "claude-code", "scraping", "visao"],
    keywords: ["pixelrag", "rag", "screenshot", "claude code", "plugin", "pixelbrowse", "visual search", "web scraping", "multimodal", "vision"],
    manual: "### PixelRAG - Manual de RAG Visual\n\nAo invés de sofrer com o parsing de HTML que quebra tabelas e layouts, o PixelRAG tira \"fotos\" das páginas (screenshots) e usa LLMs multimodais para ler os dados diretamente da imagem.\n\n#### 1. Principais Recursos\n- **RAG Visual**: Extrai informações preservando estruturas que o texto puro joga fora (gráficos, tabelas densas, infográficos).\n- **Plugin para Claude Code**: O skill `pixelbrowse` ensina o Claude a \"olhar\" para páginas web convertidas em screenshots via CLI (`pixelshot`), permitindo ao modelo raciocinar sobre a interface.\n\n#### 2. Como usar com Agentes\n- Instale a CLI (`uv tool install pixelrag`) e adicione o plugin do marketplace: `claude plugin marketplace add StarTrail-org/PixelRAG` -> `claude plugin install pixelbrowse@pixelrag-plugins`.\n- O agente passa a entender a semântica visual do que está renderizado na tela."
  },
  {
    id: "adobe-downloader",
    name: "Adobe-Downloader",
    url: "https://github.com/X1a0He/Adobe-Downloader",
    category: "Ferramentas / Utilitários",
    section: "OPEN-SOURCE",
    description: "Ferramenta para macOS (Swift) voltada ao download e instalação independente de pacotes oficiais de aplicativos da Adobe.",
    tags: ["macos", "adobe", "swift", "downloader", "ferramentas"],
    keywords: ["adobe", "mac", "download", "install", "creative cloud bypass"],
    manual: "### Adobe-Downloader\n\nUtilitário prático para usuários de macOS que precisam baixar versões específicas dos produtos da Adobe ou encontram problemas de instalação no gerenciador oficial (Creative Cloud)."
  },
  {
    id: "arcdlp",
    name: "arcdlp",
    url: "https://github.com/archisvaze/arcdlp",
    category: "Ferramentas / Mídia",
    section: "OPEN-SOURCE",
    description: "GUI multiplataforma em Electron focada em privacidade, utilizando yt-dlp para downloads de áudio e vídeo em alta qualidade.",
    tags: ["yt-dlp", "electron", "video", "youtube", "privacidade"],
    keywords: ["arcdlp", "yt-dlp", "gui", "download", "youtube", "vimeo", "soundcloud"],
    manual: "### arcdlp\n\nAplicativo local para baixar vídeos com foco em privacidade. Por rodar localmente (sem telemetria via nuvem) e utilizar a engine do `yt-dlp`, garante velocidade, seleção nativa de formato e proteção contra os anúncios de sites conversores de terceiros."
  },
  {
    id: "clean-architecture-dotnet",
    name: "CleanArchitecture (Jason Taylor)",
    url: "https://github.com/jasontaylordev/CleanArchitecture",
    category: "Arquitetura",
    section: "CORE",
    description: "Template / Boilerplate para desenvolvimento robusto e escalável em .NET (C#) aplicando os princípios da Clean Architecture.",
    tags: ["c#", ".net", "clean-architecture", "asp.net-core", "entity-framework"],
    keywords: ["clean architecture", "dotnet", "csharp", "template", "backend", "api"],
    manual: "### Clean Architecture Template (.NET)\n\nTemplate inicial ideal para grandes sistemas corporativos. Facilita o setup do projeto garantindo a separação rígida de camadas (Domain, Application, Infrastructure, WebUI) e integração nativa com injeção de dependências e Entity Framework Core."
  },
  {
    id: "profile-readme-generator",
    name: "Profile Readme Generator",
    url: "https://github.com/maurodesouza/profile-readme-generator",
    category: "Ferramentas / Web",
    section: "OPEN-SOURCE",
    description: "Gerador visual para construir arquivos README.md atrativos para perfis do GitHub, incluindo ícones e estatísticas.",
    tags: ["github", "readme", "generator", "typescript", "portfolio"],
    keywords: ["readme", "github profile", "stats", "skills", "gerador"],
    manual: "### Profile Readme Generator\n\nFerramenta web (feita em TypeScript) para desenvolvedores criarem READMEs altamente visuais sem precisar decorar sintaxes difíceis de shields.io ou formatações Markdown complexas."
  },
  {
    id: "joypad-os",
    name: "Joypad OS (USBRetro)",
    url: "https://github.com/joypad-ai/joypad-os",
    category: "Hardware / Retrogaming",
    section: "OPEN-SOURCE",
    description: "Firmware universal (C/C++) para adaptadores microcontrolados que conectam gamepads modernos a consoles retrô e vice-versa.",
    tags: ["hardware", "firmware", "retro", "gamepad", "rp2040", "esp32"],
    keywords: ["joypad", "usb", "retro", "adaptador", "controle", "bluetooth"],
    manual: "### Joypad OS\n\nIdeal para o cenário *maker* e entusiastas. Permite que hardwares de baixo custo (RP2040, ESP32) atuem como adaptadores universais (ex: utilizar um controle de PS4 num Nintendo 64) via manipulação de sinais de timing (PIO) muito precisos."
  },
  {
    id: "pytube-downloader",
    name: "pytube-downloader",
    url: "https://github.com/thisal-d/pytube-downloader",
    category: "Ferramentas / Mídia",
    section: "OPEN-SOURCE",
    description: "Aplicativo desktop em Python (GUI amigável) para download de vídeos isolados ou playlists inteiras do YouTube.",
    tags: ["python", "youtube", "pytube", "downloader", "gui"],
    keywords: ["pytube", "youtube", "download", "playlist", "python gui"],
    manual: "### pytube-downloader\n\nVoltado à conveniência e usabilidade. Perfeito para casos de uso como estudantes que precisam salvar em lote playlists inteiras de cursos do YouTube para assistir offline sem precisar lidar com o terminal."
  },
  {
    id: "design-md",
    name: "design.md (Google Labs)",
    url: "https://github.com/google-labs-code/design.md",
    category: "IA / Design",
    section: "IA",
    description: "Especificação oficial para ensinar sistemas de design visual (tokens, regras, contrastes) a ferramentas e agentes de IA.",
    tags: ["ia", "design", "design-system", "claude-code", "cursor", "yaml", "markdown"],
    keywords: ["design.md", "google labs", "tokens", "wcag", "agentes ia", "ui", "ux"],
    manual: "### design.md\n\nUm formato revolucionário criado pela Google Labs que serve como \"contrato universal\" entre equipes de Design e IAs. Ele combina YAML (hex, fontes) e Markdown (o motivo e onde aplicar), garantindo que agentes como Cursor ou Claude Code gerem código visual 100% aderente ao guia da marca e com acessibilidade (WCAG AA)."
  },
  {
    id: "gmail-infinity",
    name: "Gmail-infinity (ShadowHackrs)",
    url: "https://github.com/ShadowHackrs/gmail-account-creator",
    category: "Automação / Testes",
    section: "OPEN-SOURCE",
    description: "Ferramenta em Python e Playwright focada na criação automatizada e furtiva de contas do Gmail com suporte a bypass antibot.",
    tags: ["python", "playwright", "automacao", "bot", "scraping", "gmail"],
    keywords: ["gmail", "account creator", "bot", "cloakbrowser", "proxy", "captcha bypass"],
    manual: "### Gmail-infinity\n\n*(Também conhecido como gmail-account-creator)*. Ferramenta de automação agressiva com CloakBrowser e APIs para resolver CAPTCHA e SMS. Útil para equipes de infraestrutura/QA (Red Teaming) que necessitam simular geração de tráfego, cadastros em massa ou testes de stress em larga escala."
  },
  {
    id: "spotiflac",
    name: "SpotiFLAC",
    url: "https://github.com/spotbye/SpotiFLAC",
    category: "Ferramentas / Mídia",
    section: "OPEN-SOURCE",
    description: "Ferramenta para download de arquivos de áudio em altíssima qualidade (Lossless/FLAC) baseada em links de playlists do Spotify.",
    tags: ["spotify", "flac", "audio", "lossless", "downloader", "musica"],
    keywords: ["spotiflac", "spotify", "flac", "download", "lossless", "alta fidelidade"],
    manual: "### SpotiFLAC\n\nFerramenta ponte voltada para audiófilos: embora utilize a organização do usuário através das URLs do Spotify, obtém silenciosamente as faixas nativas sem compressão de outras fontes de streaming compatíveis, fornecendo arquivos ideais para hardwares de alta fidelidade de som."
  },
  {
    id: "whatsapp-api",
    name: "whatsapp-api (Felipe Douglas)",
    url: "https://github.com/felipeDS91/whatsapp-api",
    category: "Mensageria / Automação",
    section: "OPEN-SOURCE",
    description: "API REST em Node.js (TypeScript) para envio automatizado de mensagens via WhatsApp utilizando whatsapp-web.js e arquitetura de filas.",
    tags: ["whatsapp", "api", "node.js", "typescript", "express", "typeorm"],
    keywords: ["whatsapp api", "bot", "whatsapp-web.js", "mensageria", "fila", "felipe douglas"],
    manual: "### whatsapp-api\n\nUma implementação de back-end completa e educacional que expõe o envio de mensagens do WhatsApp via API REST. O projeto destaca-se por separar o processo de recebimento de requisições web do worker que despacha as mensagens na fila, garantindo maior estabilidade.\n\n*Nota de Segurança: O uso de bibliotecas de injeção no WhatsApp Web (como o `whatsapp-web.js`) viola os Termos de Serviço da plataforma. É estritamente recomendado apenas para estudos arquiteturais ou projetos experimentais internos devido ao alto risco de banimento permanente do número.*"
  },
  {
    id: "altstore",
    name: "AltStore",
    url: "https://github.com/altstoreio/AltStore",
    category: "Sistemas / iOS",
    section: "OPEN-SOURCE",
    description: "Uma App Store alternativa para dispositivos iOS não desbloqueados (non-jailbroken) que permite o sideloading de aplicativos (.ipa).",
    tags: ["ios", "app-store", "sideloading", "swift", "apple"],
    keywords: ["altstore", "ios", "ipa", "sideload", "jailbreak", "altserver"],
    manual: "### AltStore\n\nUma solução engenhosa para instalar aplicativos (como emuladores) no iPhone/iPad sem precisar de jailbreak. O AltStore assina os arquivos `.ipa` usando o seu próprio Apple ID gratuito e se comunica com um servidor desktop (AltServer) via Wi-Fi para instalar e renovar automaticamente os certificados dos aplicativos em segundo plano, evitando que eles expirem após 7 dias."
  },
  {
    id: "face-recognition-sdk",
    name: "Open-Source-Face-Recognition-SDK",
    url: "https://github.com/Faceplugin-ltd/Open-Source-Face-Recognition-SDK",
    category: "Inteligência Artificial / Biometria",
    section: "OPEN-SOURCE",
    description: "SDK open-source para reconhecimento facial e processamento on-premise (C/C++, Python) para Windows e Linux.",
    tags: ["biometria", "reconhecimento facial", "ai", "sdk", "c++", "python"],
    keywords: ["face recognition", "biometria", "landmarks", "offline", "deep learning", "on-premise"],
    manual: "### Open-Source Face Recognition SDK\n\nSDK voltado para reconhecimento de imagens sem dependência de nuvem. Permite que empresas construam soluções como catracas de acesso ou registro de ponto rodando de forma 100% offline via 'template matching', extraindo características faciais sem comprometer a privacidade enviando os dados para fora do servidor interno."
  },
  {
    id: "sparkle",
    name: "Sparkle",
    url: "https://github.com/thedogecraft/sparkle",
    category: "Ferramentas / Utilitários",
    section: "OPEN-SOURCE",
    description: "Utilitário de otimização (debloating) e gerenciamento de rede (DNS) via interface gráfica nativa no Windows.",
    tags: ["windows", "otimizacao", "dns", "debloat", "gui"],
    keywords: ["sparkle", "limpeza", "dns", "debloat", "windows optimization"],
    manual: "### Sparkle\n\nAplicativo focado no usuário final do Windows. Traz os clássicos comandos do terminal (sfc, chkdsk, cleanmgr) para uma interface amigável e centralizada. Um grande destaque é o gerenciador visual de DNS, facilitando a troca entre Cloudflare, Google e OpenDNS sem navegar por menus obscuros do Windows."
  },
  {
    id: "claude-bug-bounty",
    name: "claude-bug-bounty",
    url: "https://github.com/shuvonsec/claude-bug-bounty",
    category: "Segurança / Hacking",
    section: "OPEN-SOURCE",
    description: "Conjunto de automações baseadas no 'Claude Code' voltadas para a descoberta de vulnerabilidades (Bug Bounty).",
    tags: ["bug bounty", "seguranca", "claude code", "ai", "red team", "linux"],
    keywords: ["bug bounty", "claude code", "hacking", "vulnerabilidades", "recon", "red team"],
    manual: "### claude-bug-bounty\n\nTransforma o Claude Code em um assistente autônomo para segurança ofensiva. Ele utiliza habilidades customizadas (skills) e prompts treinados em centenas de relatórios reais (HackerOne) para automatizar fluxos de reconhecimento e descoberta de falhas lógicas através do terminal."
  },
  {
    id: "skillkit",
    name: "skillkit",
    url: "https://github.com/rohitg00/skillkit",
    category: "Ferramentas / IA",
    section: "OPEN-SOURCE",
    description: "Middleware (Node.js) que atua como um sistema de skills portátil, padronizando ferramentas customizadas para dezenas de IAs diferentes.",
    tags: ["skillkit", "ai", "agents", "middleware", "node.js"],
    keywords: ["skillkit", "claude", "cursor", "copilot", "skills", "portabilidade"],
    manual: "### skillkit\n\nExcelente solução para padronização de equipes (Node.js). Permite escrever scripts/habilidades que são traduzidos e funcionam instantaneamente em mais de 30 IA Agents (como Cursor, Copilot ou ferramentas CLI), resolvendo o problema de fragmentação de ferramentas entre desenvolvedores."
  },
  {
    id: "go-whatsapp-web-multidevice",
    name: "go-whatsapp-web-multidevice",
    url: "https://github.com/aldinokemal/go-whatsapp-web-multidevice",
    category: "Mensageria / Automação",
    section: "OPEN-SOURCE",
    description: "API RESTful leve em Golang para interação com o WhatsApp (arquitetura Multidispositivo).",
    tags: ["whatsapp", "golang", "api", "bot", "docker"],
    keywords: ["whatsapp", "go", "multidevice", "api rest", "stickers", "webhooks"],
    manual: "### go-whatsapp-web-multidevice\n\nAlternativa aos projetos em Node.js. Essa API feita em Golang tem a vantagem de consumir muito pouca memória (RAM). Inclui suporte a webhooks assíncronos e até ferramentas embutidas de conversão de imagens para figurinhas (stickers) nativamente."
  },
  {
    id: "scrcpy-gui",
    name: "scrcpy-gui (Tauri)",
    url: "https://github.com/kil0bit-kb/scrcpy-gui",
    category: "Ferramentas / Utilitários",
    section: "OPEN-SOURCE",
    description: "GUI profissional em Tauri/React para o scrcpy, facilitando o espelhamento avançado de telas Android.",
    tags: ["scrcpy", "tauri", "react", "android", "gui"],
    keywords: ["scrcpy-gui", "espelhamento", "android", "tauri", "camera", "webcam"],
    manual: "### scrcpy-gui\n\nSubstitui a linha de comando pura da excelente ferramenta `scrcpy` por uma interface de altíssima qualidade (Tauri v2 + React 19). Permite operar de forma visual ajustes finos de bitrate, resolução, rotação, temas e transformar o dispositivo em webcam, atualizando também o motor scrcpy internamente."
  },
  {
    id: "fast-alpr",
    name: "fast-alpr",
    url: "https://github.com/ankandrew/fast-alpr",
    category: "Inteligência Artificial / Visão",
    section: "OPEN-SOURCE",
    description: "Framework open-source super-rápido para o reconhecimento automático de placas veiculares (ALPR/ANPR).",
    tags: ["alpr", "anpr", "placas", "visao computacional", "ai"],
    keywords: ["fast-alpr", "reconhecimento", "placa", "deep learning", "edge computing", "onnx"],
    manual: "### fast-alpr\n\nFramework extremamente versátil para aplicações de visão computacional (deep learning) que precisam detectar e ler placas de veículos em variados formatos (Latino, Asiático). Projetado para alta performance em CPUs, GPUs ou processamento na ponta (Edge Computing / Raspberry Pi)."
  },
  {
    id: "exercises-dataset",
    name: "Exercises Dataset",
    url: "https://github.com/hasaneyldrm/exercises-dataset",
    category: "Inteligência Artificial / Mídia",
    section: "OPEN-SOURCE",
    description: "Dataset abrangente com 1.324 exercícios físicos contendo animações (GIFs), thumbnails, grupos musculares e instruções multilíngues.",
    tags: ["fitness", "dataset", "academia", "gym", "json", "json-dataset"],
    keywords: ["exercises-dataset", "fitness", "academia", "personal trainer", "exercicios", "gif"],
    manual: "### Exercises Dataset\n\nDataset extremamente rico contendo 1.324 exercícios físicos estruturados em JSON, cobrindo grupo muscular, equipamentos necessários, thumbnails e GIFs animados do movimento, além de instruções de execução traduzidas para diversos idiomas (incluindo Espanhol e Italiano).\n\n*Aviso de Licença e Uso Comercial:* O repositório é licenciado apenas para fins **educacionais e de pesquisa não-comerciais**. Os direitos de imagem pertencem ao ExerciseDB (AscendAPI). Caso decida criar um aplicativo comercial no futuro (por exemplo, um app pago de dose única para Personal Trainers), você precisará substituir as mídias proprietárias/imagens ou adquirir uma licença comercial oficial direto com a detentora dos dados (AscendAPI)."
  },
  {
    id: "restudy",
    name: "Restudy",
    url: "https://restudy.com.br/",
    category: "Ferramentas / Produtividade",
    section: "OPEN-SOURCE",
    description: "Plataforma web de estudos que combina Inteligência Artificial para gerar Quizzes e Flashcards de repetição espaçada, além de Pomodoro e gamificação.",
    tags: ["estudos", "ia", "flashcards", "pomodoro", "quiz", "gamificacao"],
    keywords: ["restudy", "estudos", "enem", "vestibular", "flashcards ia", "quiz pdf", "pomodoro"],
    manual: "### Restudy\n\nUma plataforma de estudos brasileira baseada em inteligência artificial. Permite converter materiais em PDF ou texto em quizzes interativos e flashcards com sistema de repetição espaçada (SRS). Também inclui relógio Pomodoro integrado, gerenciamento de calendário de estudos, acompanhamento de progresso e elementos de gamificação para manter o foco acadêmico."
  },
  {
    id: "seanime",
    name: "Seanime",
    url: "https://github.com/5rahim/seanime",
    category: "Sistemas / Streaming",
    section: "OPEN-SOURCE",
    description: "Media server e aplicativo desktop multiplataforma para gerenciar bibliotecas locais de animes, streaming e leitura de mangás com integração com AniList.",
    tags: ["media-server", "anime", "manga", "desktop", "tauri", "torrent"],
    keywords: ["seanime", "anilist", "streaming", "manga reader", "torrent integration", "anime4k", "qbittorrent"],
    manual: "### Seanime\n\nUm poderoso media server e client desktop cross-platform (Windows, Linux, macOS) para entusiastas de animes e mangás. Integra-se nativamente com a API do AniList para gerenciar listas pessoais de progresso. Possui player de vídeo embutido de altíssima qualidade (com suporte a legendas avançadas SSA/ASS, upscaling via Anime4K e tradução automática) e sistema de busca e download de torrents integrado (qBittorrent, Real-Debrid, Torbox)."
  },
  {
    id: "erpnext",
    name: "ERPNext (Frappe)",
    url: "https://github.com/frappe/erpnext",
    category: "Sistemas / ERP",
    section: "OPEN-SOURCE",
    description: "ERP completo e 100% open-source voltado para finanças, manufatura, inventário e gestão de projetos.",
    tags: ["erp", "open-source", "python", "javascript", "frappe", "vue"],
    keywords: ["erpnext", "frappe", "accounting", "inventory", "manufacturing", "erp-completo"],
    manual: "### ERPNext\n\nUma das referências mais consolidadas do mercado mundial em termos de ERP open-source. Construído em cima do Frappe Framework (Python/JS) e utilizando o Frappe UI (baseado em Vue.js), ele oferece módulos robustos de Contabilidade, Gestão de Estoque, Manufatura (incluindo controle de capacidade e subcontratação), Ativos e Projetos. É uma excelente referência de engenharia e modelagem de negócios para o desenvolvimento do nosso próprio CONTROLL ERP."
  },
  {
    id: "mineru",
    name: "MinerU",
    url: "https://github.com/opendatalab/MinerU",
    category: "Inteligência Artificial / Documentação",
    section: "OPEN-SOURCE",
    description: "Ferramenta de alta precisão para converter PDF, DOCX, PPTX e imagens em Markdown e JSON estruturados, otimizada para RAG.",
    tags: ["pdf-parser", "markdown", "rag", "ocr", "layout-analysis", "python"],
    keywords: ["mineru", "pdf converter", "ocr", "rag", "formula latex", "markdown extractor"],
    manual: "### MinerU\n\nUm motor de parsing de documentos extremamente poderoso. Converte arquivos complexos (PDFs com múltiplas colunas, imagens escaneadas, tabelas e fórmulas matemáticas) em Markdown e LaTeX limpos e estruturados, ideais para alimentar pipelines de RAG (Retrieval-Augmented Generation) e LLMs. Roda em CPU e GPU offline."
  },
  {
    id: "voicebox",
    name: "Voicebox",
    url: "https://github.com/jamiepine/voicebox",
    category: "Inteligência Artificial / Mídia",
    section: "OPEN-SOURCE",
    description: "Estúdio de voz baseado em IA local-first para clonagem de voz (TTS) e ditado global (STT) alternativo ao ElevenLabs.",
    tags: ["tts", "voice-cloning", "stt", "whisper", "audio-studio", "tauri"],
    keywords: ["voicebox", "elevenlabs alternative", "voice cloning", "speech generator", "whisper dictation", "mcp server"],
    manual: "### Voicebox\n\nUm estúdio de voz local-first completo. Permite clonar qualquer voz a partir de segundos de áudio de referência e gerar fala em 23 idiomas (usando motores leves como Kokoro e Qwen3-TTS), além de possuir ditado global com Whisper e um servidor MCP integrado que permite que agentes (como o Claude Code ou Cursor) falem de volta com você usando a voz clonada."
  },
  {
    id: "ai-website-cloner-template",
    name: "ai-website-cloner-template",
    url: "https://github.com/JCodesMore/ai-website-cloner-template",
    category: "Inteligência Artificial / Web",
    section: "OPEN-SOURCE",
    description: "Template de automação de engenharia reversa para clonar qualquer site em código limpo usando Claude Code e Chrome MCP.",
    tags: ["website-cloner", "claude-code", "chrome-mcp", "ai-agents", "reverse-engineering"],
    keywords: ["ai website cloner", "clone website", "reverse engineering", "claude code template", "chrome mcp"],
    manual: "### ai-website-cloner-template\n\nTemplate focado em engenharia reversa visual de interfaces. Acoplado ao Claude Code e ao Chrome MCP, o agente navega de forma automatizada no site alvo, extrai cores, espaçamentos, tipografia e assets, e reconstrói o frontend inteiro em um clone idêntico e componentizado de forma autônoma."
  },
  {
    id: "anthropic-cybersecurity-skills",
    name: "Anthropic-Cybersecurity-Skills",
    url: "https://github.com/mukul975/Anthropic-Cybersecurity-Skills",
    category: "Inteligência Artificial / Segurança",
    section: "OPEN-SOURCE",
    description: "A maior biblioteca aberta de habilidades de cibersegurança para agentes de IA, mapeada para frameworks como MITRE ATT&CK e F3.",
    tags: ["cybersecurity", "ai-skills", "mitre-attack", "mitre-f3", "pentest", "red-team"],
    keywords: ["anthropic cybersecurity skills", "mcp skills", "ciberseguranca", "mitre attack", "fight fraud", "dfir", "hacking ai"],
    manual: "### Anthropic-Cybersecurity-Skills\n\nBiblioteca aberta contendo 817 habilidades estruturadas (no padrão agentskills.io) voltadas para cibersegurança e Red Teaming. Mapeia automações de auditoria, análise forense e engenharia reversa para o Claude Code ou Cursor, alinhando as ações da IA a frameworks internacionais (MITRE ATT&CK, NIST, e o recente MITRE F3 de combate a fraudes financeiras)."
  },
  {
    id: "agent-native",
    name: "agent-native",
    url: "https://github.com/BuilderIO/agent-native",
    category: "Inteligência Artificial / Framework",
    section: "OPEN-SOURCE",
    description: "Framework open-source para construir aplicações SaaS nativas para agentes de IA, integrando ações, banco SQL e UI dinâmica.",
    tags: ["framework", "ai-agents", "mcp", "drizzle", "saas-template", "vue-react"],
    keywords: ["agent-native", "builder.io", "agent framework", "saas", "visual plan", "visual-recap"],
  },
  {
    id: "astryx",
    name: "Astryx (Meta)",
    url: "https://astryx.atmeta.com/",
    category: "Design System / Web",
    section: "OPEN-SOURCE",
    description: "Design system open-source da Meta estruturado para ser legível e utilizável por agentes de IA e humanos (agent-ready).",
    tags: ["design-system", "meta", "stylex", "react", "agent-ready", "ui"],
    keywords: ["astryx", "meta design system", "stylex", "agentic ui", "componentes react"],
    manual: "### Astryx\n\nDesign system open-source desenvolvido pela Meta. É planejado para que agentes de IA (como Claude Code ou Cursor) consigam interpretar os componentes de UI sem ambiguidade. Utiliza React e StyleX, oferecendo componentes acessíveis, suporte nativo a temas e comando 'swizzle' para extrair código de componentes diretamente para o projeto."
  },
  {
    id: "agentic-inbox",
    name: "agentic-inbox (Cloudflare)",
    url: "https://github.com/cloudflare/agentic-inbox",
    category: "Mensageria / IA",
    section: "OPEN-SOURCE",
    description: "Cliente de e-mail auto-hospedado nativo em IA executado inteiramente na infraestrutura de borda (edge) da Cloudflare.",
    tags: ["cloudflare", "email", "ai-agents", "mcp", "sqlite", "durable-objects"],
    keywords: ["agentic-inbox", "cloudflare email routing", "workers ai", "email agent", "sqlite edge"],
    manual: "### Cloudflare Agentic Inbox\n\nAplicativo modelo de cliente de e-mail integrado a agentes de IA, executado na borda. Utiliza Cloudflare Email Routing, Durable Objects para banco de dados SQLite isolado por caixa de correio, e Workers AI. Suporta o protocolo MCP para conectar assistentes externos e automatizar fluxos como triagem de suporte e rascunhos de respostas inteligentes."
  },
  {
    id: "obsidian-smart2brain",
    name: "obsidian-Smart2Brain",
    url: "https://github.com/your-papa/obsidian-Smart2Brain",
    category: "Produtividade / IA",
    section: "OPEN-SOURCE",
    description: "Plugin local-first para o Obsidian que conecta assistentes de IA diretamente às notas locais com foco em privacidade.",
    tags: ["obsidian", "plugin", "rag", "ollama", "local-first", "ia"],
    keywords: ["obsidian-smart2brain", "smart2brain", "ollama obsidian", "rag local", "segundo cerebro"],
    manual: "### obsidian-Smart2Brain\n\nPlugin local-first focado em privacidade para Obsidian. Conecta notas locais a modelos de IA (usando Ollama local ou APIs na nuvem como OpenAI) através de RAG, permitindo conversar com a base de conhecimento e extrair insights citando links das notas originais sem enviar dados para a nuvem."
  },
  {
    id: "applier-in",
    name: "applier-in (Gabriel Greco)",
    url: "https://github.com/gabrielgreco1/applier-in",
    category: "Ferramentas / Automação",
    section: "OPEN-SOURCE",
    description: "Ferramenta de automação local para candidatura de vagas em massa no LinkedIn usando web scraping.",
    tags: ["linkedin", "automacao", "scraping", "python", "selenium", "easy-apply"],
    keywords: ["applier-in", "linkedin auto apply", "candidatura automatica", "linkedin python"],
    manual: "### applier-in\n\nScript em Python para automação local de candidaturas a vagas de emprego no LinkedIn. Utilizando bibliotecas de automação de navegadores (como Selenium/Playwright), navega de forma autônoma pela seção de vagas e preenche formulários repetitivos de candidatura rápida ('Easy Apply').\n\n*Nota de Uso: Ferramentas de automação agressivas violam os termos de uso do LinkedIn e podem resultar em suspensão temporária ou permanente de perfil. Recomenda-se cautela extrema e uso apenas para fins de estudo.*"
  },
  {
    id: "flipoff",
    name: "FlipOff",
    url: "https://github.com/magnum6actual/flipoff",
    category: "Ferramentas / Web",
    section: "OPEN-SOURCE",
    description: "Emulador web minimalista de painéis mecânicos retrô do tipo split-flap com efeitos sonoros realistas.",
    tags: ["split-flap", "retro", "javascript", "audio", "display"],
    keywords: ["flipoff", "split flap board", "painel mecanico", "retro display"],
    manual: "### FlipOff\n\nEmulador web leve e minimalista em JavaScript puro e sem dependências externas para recriar painéis mecânicos estilo split-flap (antigos displays de aeroportos). Possui efeitos sonoros de 'clack' realistas e design responsivo, ideal para usar displays antigos como displays decorativos em tempo real."
  },
  {
    id: "wififorge",
    name: "WifiForge",
    url: "https://github.com/blackhillsinfosec/WifiForge",
    category: "Segurança / Wi-Fi",
    section: "OPEN-SOURCE",
    description: "Ambiente virtualizado em Docker para simulação e ensino de ataques e defesas em redes Wi-Fi sem hardware físico.",
    tags: ["wifi", "docker", "seguranca", "emulador", "mininet-wifi", "pentest"],
    keywords: ["wififorge", "wifi pentest lab", "mininet wifi docker", "wpa3 simulation"],
    manual: "### WifiForge\n\nAmbiente emulado empacotado em Docker voltado ao ensino e testes éticos de segurança em redes sem fio. Utilizando Mininet-WiFi e simulação de drivers no kernel Linux, cria cenários complexos com estações e access points virtuais para simular vulnerabilidades (WEP, WPA, WPA2 Enterprise, WPA3 e WPS) de maneira legal e controlada, dispensando placas Wi-Fi externas."
  },
  {
    id: "traceix",
    name: "Traceix",
    url: "https://traceix.com/",
    category: "Segurança / Auditoria IA",
    section: "OPEN-SOURCE",
    description: "Plataforma de auditoria de segurança e triagem de malwares para agentes de IA de desenvolvimento.",
    tags: ["seguranca", "ia", "auditoria", "mcp", "ipfs", "malware"],
    keywords: ["traceix", "traceix mesh", "auditoria ia", "malware scan mcp", "file hash check"],
    manual: "### Traceix\n\nPlataforma de triagem de segurança integrada por MCP (Traceix Mesh). Permite que agentes de IA como Cursor ou Cline consultem a base de dados de hashes descentralizada (IPFS) para verificar a integridade e segurança de arquivos e binários baixados localmente antes de sua execução, protegendo a estação de desenvolvimento."
  },
  {
    id: "awesome-cv",
    name: "Awesome CV",
    url: "https://github.com/posquit0/Awesome-CV",
    category: "Documentos / LaTeX",
    section: "OPEN-SOURCE",
    description: "Template de LaTeX moderno, limpo e profissional para elaboração de currículos e cartas de apresentação.",
    tags: ["latex", "cv", "resume", "design", "template"],
    keywords: ["awesome-cv", "cv latex", "resume template latex", "fancy cv"],
    manual: "### Awesome CV\n\nUm dos templates de LaTeX para currículos mais populares no GitHub. Inspirado no estilo 'Fancy CV', possui layout moderno, seções bem estruturadas, parametrização simples de cores/fontes e total compatibilidade com XeTeX/LuaTeX para exportação em PDF de alta qualidade."
  },
  {
    id: "alexandria-audiobook",
    name: "Alexandria Audiobook",
    url: "https://github.com/Finrandojin/alexandria-audiobook",
    category: "Inteligência Artificial / Áudio",
    section: "OPEN-SOURCE",
    description: "Ferramenta local (Python/Docker) para conversão avançada de textos em audiolivros com múltiplas vozes por IA.",
    tags: ["audiobook", "tts", "vozes-ia", "qwen3-tts", "audio-generation", "docker"],
    keywords: ["alexandria", "audiobook generator", "tts multi voice", "text to speech book", "pinokio tts"],
    manual: "### Alexandria Audiobook\n\nFerramenta avançada executada localmente para converter livros ou roteiros em audiolivros de alta definição. Utilizando Qwen3-TTS e processamento local por GPU, a ferramenta consegue analisar o texto, categorizar diálogos por personagens, gerar sons não-verbais (como suspiros e risadas) e clonar vozes de forma offline, exportando o resultado final em M4B com suporte a capítulos."
  },
  {
    id: "invio",
    name: "Invio",
    url: "https://github.com/kittendevv/Invio",
    category: "Financeiro / Faturamento",
    section: "OPEN-SOURCE",
    description: "Sistema minimalista auto-hospedado (SvelteKit) para faturamento e gestão de cobranças com foco em privacidade.",
    tags: ["sveltekit", "invoice", "financeiro", "self-hosted", "faturamento", "pdf"],
    keywords: ["invio", "invoice generator", "self hosted invoicing", "freelancer billing"],
    manual: "### Invio\n\nSoftware de emissão e gestão de faturas (invoicing) de código aberto e auto-hospedado (SvelteKit + Docker). Focado em privacidade e minimalismo, oferece links públicos sem senha para envio de faturas, auditoria de mudanças, geração eficiente de relatórios em PDF via WeasyPrint, e suporte a 2FA (TOTP)."
  },
  {
    id: "t3mp3st",
    name: "T3MP3ST",
    url: "https://github.com/elder-plinius/T3MP3ST",
    category: "Segurança / Auditoria IA",
    section: "OPEN-SOURCE",
    description: "Estudo e framework conceitual de automação multiagente focado em simulação e auditoria de segurança (Red Teaming).",
    tags: ["cybersecurity", "red-team", "ai-agents", "security-framework"],
    keywords: ["t3mp3st", "elder-plinius", "offensive security framework", "red teaming ai"],
    manual: "### T3MP3ST\n\nFramework conceitual de orquestração multiagente focado em simulação de segurança defensiva e ofensiva (Red Teaming). O projeto ilustra como integrar múltiplos assistentes de IA (como Claude Code ou Cursor) para automatizar a descoberta de vulnerabilidades lógicas e validar a postura defensiva de aplicações em ambientes de homologação.\n\n*Nota de Uso: Ferramentas e frameworks desta categoria devem ser executados estritamente em ambientes simulados, controlados e sobre sistemas sob autorização formal por escrito, respeitando as leis de privacidade e segurança da informação aplicáveis.*"
  }
];

export const sections = [
  "CORE", "ERP", "MEMORIA", "UX", "IA", "INFRAESTRUTURA", "DADOS", "SEGURANCA", "SEO", "MIDIA", "OPEN-SOURCE", "ESPECIALIZADOS", "JAMESYSTEM", "JAMESTECH"
];
