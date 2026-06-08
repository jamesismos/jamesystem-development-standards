export interface Reference {
  id: string;
  name: string;
  url: string;
  category: string;
  section: string;
  description: string;
  tags: string[];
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
    tags: ["arquitetura", "engenharia", "trade-offs", "sistemas", "ml"]
  },
  {
    id: "filipe-deschamps",
    name: "Filipe Deschamps",
    url: "https://medium.com/@filipedeschamps",
    category: "Principios",
    section: "CORE",
    description: "Simplicidade, pragmatismo, evitar overengineering",
    tags: ["principios", "simplicidade", "comunicacao", "educacao"]
  },
  {
    id: "cai",
    name: "CAI",
    url: "https://github.com/aliasrobotics/cai",
    category: "Governanca IA",
    section: "CORE",
    description: "Cybersecurity AI - framework para agents de seguranca",
    tags: ["governanca", "observabilidade", "seguranca", "agents", "ia"]
  },
  {
    id: "seance",
    name: "Seance",
    url: "https://github.com/no1msd/seance",
    category: "Context Engineering",
    section: "CORE",
    description: "Contexto, memoria, recuperacao de conhecimento",
    tags: ["contexto", "memoria", "context-engineering"]
  },
  // ERP
  {
    id: "modernwms",
    name: "ModernWMS",
    url: "https://github.com/fjykTec/ModernWMS",
    category: "ERP",
    section: "ERP",
    description: "Sistema open source de gerenciamento de armazem (WMS)",
    tags: ["estoque", "operacoes", "logistica", "workflow", "erp"]
  },
  {
    id: "isoflow",
    name: "Isoflow",
    url: "https://github.com/markmanx/isoflow",
    category: "ERP",
    section: "ERP",
    description: "Fluxos, BPM, processos",
    tags: ["fluxos", "bpm", "processos", "diagramas"]
  },
  {
    id: "databasus",
    name: "Databasus",
    url: "https://github.com/databasus/databasus",
    category: "ERP",
    section: "ERP",
    description: "PostgreSQL backup tool com PITR e verificacao",
    tags: ["dados", "modelagem", "backup", "governanca", "postgresql"]
  },
  {
    id: "firefly-iii",
    name: "Firefly III",
    url: "https://github.com/firefly-iii/firefly-iii",
    category: "ERP",
    section: "ERP",
    description: "Sistema de financas pessoais self-hosted",
    tags: ["financeiro", "contabilidade", "fluxo-de-caixa", "auditoria"]
  },
  {
    id: "mcp-toolbox",
    name: "MCP Toolbox",
    url: "https://github.com/googleapis/mcp-toolbox",
    category: "ERP",
    section: "ERP",
    description: "Tool Layer e integracoes IA",
    tags: ["tool-layer", "business-tools", "integracoes", "ia"]
  },
  // MEMORIA
  {
    id: "memoh",
    name: "Memoh",
    url: "https://github.com/memohai/Memoh",
    category: "Memoria",
    section: "MEMORIA",
    description: "Memoria organizacional",
    tags: ["memoria", "organizacional", "knowledge"]
  },
  {
    id: "memanto",
    name: "Memanto",
    url: "https://github.com/moorcheh-ai/memanto",
    category: "Memoria",
    section: "MEMORIA",
    description: "Agent Memory e Long Term Memory",
    tags: ["agent-memory", "long-term-memory", "memoria"]
  },
  {
    id: "kwipu",
    name: "Kwipu",
    url: "https://github.com/benmaster82/Kwipu",
    category: "Memoria",
    section: "MEMORIA",
    description: "Knowledge Graph e relacionamentos",
    tags: ["knowledge-graph", "relacionamentos", "analytics"]
  },
  {
    id: "reclip",
    name: "Reclip",
    url: "https://github.com/averygan/reclip",
    category: "Memoria",
    section: "MEMORIA",
    description: "PKM e organizacao de conhecimento",
    tags: ["pkm", "conhecimento", "organizacao"]
  },
  // UX
  {
    id: "opencut",
    name: "OpenCut",
    url: "https://github.com/OpenCut-app/OpenCut",
    category: "UX",
    section: "UX",
    description: "Experiencia de usuario e interface",
    tags: ["ux", "experiencia", "interface"]
  },
  {
    id: "folio",
    name: "Folio",
    url: "https://github.com/carlos7ags/folio",
    category: "UX",
    section: "UX",
    description: "Portfolio, showcase e storytelling",
    tags: ["portfolio", "showcase", "storytelling", "design"]
  },
  {
    id: "ui-ux-pro-max",
    name: "UI UX Pro Max",
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    category: "UX",
    section: "UX",
    description: "UX Review e interface",
    tags: ["ux-review", "interface", "design"]
  },
  {
    id: "godot-2d",
    name: "Godot Make Professional 2D Games",
    url: "https://github.com/gdquest-demos/godot-make-pro-2d-games",
    category: "UX",
    section: "UX",
    description: "Polish, refinamento e qualidade",
    tags: ["polish", "refinamento", "qualidade", "games"]
  },
  // IA
  {
    id: "openclaw",
    name: "OpenClaw Skills",
    url: "https://github.com/LeoYeAI/openclaw-master-skills",
    category: "IA",
    section: "IA",
    description: "Skills reutilizaveis para agents",
    tags: ["skills", "agents", "reutilizavel"]
  },
  {
    id: "application-skills",
    name: "Application Skills",
    url: "https://github.com/membranedev/application-skills",
    category: "IA",
    section: "IA",
    description: "Skills de aplicacao",
    tags: ["skills", "aplicacao", "agents"]
  },
  {
    id: "ai-agents-beginners",
    name: "AI Agents for Beginners",
    url: "https://github.com/microsoft/ai-agents-for-beginners",
    category: "IA",
    section: "IA",
    description: "Curso Microsoft de AI Agents",
    tags: ["educacao", "agents", "fundamentos"]
  },
  {
    id: "superclaude",
    name: "SuperClaude",
    url: "https://github.com/SuperClaude-Org/SuperClaude_Framework",
    category: "IA",
    section: "IA",
    description: "Framework para orquestracao de agents",
    tags: ["orquestracao", "agents", "framework"]
  },
  {
    id: "mini-swe-agent",
    name: "mini-swe-agent",
    url: "https://github.com/SWE-agent/mini-swe-agent",
    category: "IA",
    section: "IA",
    description: "Agent de engenharia de software minimalista",
    tags: ["engenharia", "automacao", "bug-fix"]
  },
  {
    id: "awesome-evolving",
    name: "Awesome Self-Evolving Agents",
    url: "https://github.com/EvoAgentX/Awesome-Self-Evolving-Agents",
    category: "IA",
    section: "IA",
    description: "Radar de agents auto-evolutivos",
    tags: [ "auto-evolucao", "radar", "agents"]
  },
  {
    id: "genesis-agi",
    name: "GENesis AGI",
    url: "https://github.com/WingedGuardian/GENesis-AGI",
    category: "IA",
    section: "IA",
    description: "Framework experimental AGI",
    tags: ["agi", "experimental", "autonomia"]
  },
  {
    id: "500-agents",
    name: "500 AI Agents Projects",
    url: "https://github.com/ashishpatel26/500-AI-Agents-Projects",
    category: "IA",
    section: "IA",
    description: "500 projetos de AI Agents",
    tags: [ "projetos", "radar", "agents"]
  },
  // INFRA
  {
    id: "runtipi",
    name: "Runtipi",
    url: "https://github.com/runtipi/runtipi",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Homeserver orchestrator",
    tags: [ "self-hosting", "orquestracao", "docker"]
  },
  {
    id: "cactus",
    name: "Cactus",
    url: "https://github.com/cactus-compute/cactus",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Escalabilidade e recursos",
    tags: [ "escalabilidade", "infraestrutura"]
  },
  {
    id: "traccar",
    name: "Traccar",
    url: "https://github.com/traccar/traccar",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "GPS Tracking System",
    tags: [ "gps", "tracking", "iot"]
  },
  {
    id: "qualcomm-hub",
    name: "Qualcomm AI Hub",
    url: "https://github.com/qualcomm/ai-hub-models",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Modelos de AI para dispositivos moveis",
    tags: [ "edge-ai", "mobile", "models"]
  },
  {
    id: "prism-desktop",
    name: "Prism Desktop",
    url: "https://github.com/lasselian/prism-desktop",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Framework desktop cross-platform",
    tags: [ "desktop", "cross-platform"]
  },
  {
    id: "deadreckoning",
    name: "DeadReckoning",
    url: "https://github.com/nisargnp/DeadReckoning",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Offline First e resiliencia",
    tags: [ "offline", "resiliencia", "mobile"]
  },
  {
    id: "flightgear",
    name: "FlightGear",
    url: "https://github.com/FlightGear/flightgear",
    category: "Infraestrutura",
    section: "INFRAESTRUTURA",
    description: "Open source flight simulator (25+ anos)",
    tags: [ "simulacao", "longevidade", "open-source"]
  },
  // DADOS
  {
    id: "tablecruncher",
    name: "TableCruncher",
    url: "https://github.com/Tablecruncher/tablecruncher",
    category: "Dados",
    section: "DADOS",
    description: "Analise de dados tabulares",
    tags: [ "dados", "tabular", "analise"]
  },
  {
    id: "ffn",
    name: "FFN",
    url: "https://github.com/pmorissette/ffn",
    category: "Dados",
    section: "DADOS",
    description: "KPIs, metricas e performance financeira",
    tags: [ "kpi", "metricas", "performance", "financeiro"]
  },
  {
    id: "stirrup",
    name: "Stirrup",
    url: "https://github.com/ArtificialAnalysis/Stirrup",
    category: "Dados",
    section: "DADOS",
    description: "Automacao de pipelines de dados",
    tags: [ "automacao", "pipeline", "dados"]
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    url: "https://github.com/tensorflow/tensorflow",
    category: "Dados",
    section: "DADOS",
    description: "Framework de Machine Learning",
    tags: [ "ml", "ai", "framework", "dados"]
  },
  // SEGURANCA
  {
    id: "dirsearch",
    name: "Dirsearch",
    url: "https://github.com/maurosoria/dirsearch",
    category: "Seguranca",
    section: "SEGURANCA",
    description: "Surface review e recon",
    tags: [ "seguranca", "recon", "pentest"]
  },
  {
    id: "proxybridge",
    name: "ProxyBridge",
    url: "https://github.com/InterceptSuite/ProxyBridge",
    category: "Seguranca",
    section: "SEGURANCA",
    description: "Gateways e proxies seguros",
    tags: [ "proxy", "gateway", "seguranca"]
  },
  {
    id: "malicious-pdf",
    name: "Malicious PDF",
    url: "https://github.com/jonaslejon/malicious-pdf",
    category: "Seguranca",
    section: "SEGURANCA",
    description: "Threat modeling com PDFs",
    tags: [ "threat-modeling", "pdf", "seguranca"]
  },
  {
    id: "claude-legal",
    name: "Claude for Legal",
    url: "https://github.com/anthropics/claude-for-legal",
    category: "Seguranca",
    section: "SEGURANCA",
    description: "Analise juridica e compliance",
    tags: [ "legal", "compliance", "juridico"]
  },
  // SEO
  {
    id: "geo-seo",
    name: "Geo SEO Claude",
    url: "https://github.com/zubair-trabzada/geo-seo-claude",
    category: "SEO",
    section: "SEO",
    description: "SEO local e geolocalizacao",
    tags: [ "seo", "local", "geolocalizacao"]
  },
  {
    id: "show-me-money",
    name: "Show Me The Money",
    url: "https://github.com/iamzifei/show-me-the-money",
    category: "SEO",
    section: "SEO",
    description: "Monetizacao e modelos de receita",
    tags: [ "monetizacao", "receita", "saas"]
  },
  // MIDIA
  {
    id: "usesend",
    name: "UseSend",
    url: "https://github.com/usesend/useSend",
    category: "Midia",
    section: "MIDIA",
    description: "Notificacoes e comunicacao",
    tags: [ "notificacoes", "comunicacao"]
  },
  {
    id: "ai-humanizer",
    name: "AI Text Humanizer",
    url: "https://github.com/DadaNanjesha/AI-Text-Humanizer-App",
    category: "Midia",
    section: "MIDIA",
    description: "Clareza textual e copywriting",
    tags: [ "texto", "copywriting", "humanizer"]
  },
  {
    id: "generative-manim",
    name: "Generative Manim",
    url: "https://github.com/marcelo-earth/generative-manim",
    category: "Midia",
    section: "MIDIA",
    description: "Animacoes e conteudo educativo",
    tags: [ "animacoes", "educacao", "manim"]
  },
  // OPEN SOURCE
  {
    id: "invidious",
    name: "Invidious",
    url: "https://github.com/iv-org/invidious",
    category: "Open Source",
    section: "OPEN-SOURCE",
    description: "Front-end alternativo ao YouTube",
    tags: [ "youtube", "soberania", "privacidade"]
  },
  {
    id: "ministack",
    name: "MiniStack",
    url: "https://github.com/ministackorg/ministack",
    category: "Open Source",
    section: "OPEN-SOURCE",
    description: "Arquitetura simples para MVPs",
    tags: [ "mvp", "arquitetura", "stack"]
  },
  // ESPECIALIZADOS
  {
    id: "opendronemap",
    name: "OpenDroneMap",
    url: "https://github.com/OpenDroneMap/ODM",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Mapeamento e fotogrametria com drones",
    tags: [ "drones", "mapas", "gis", "fotogrametria"]
  },
  {
    id: "medical-research",
    name: "Medical Research Skills",
    url: "https://github.com/aipoch/medical-research-skills",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Pesquisa medica",
    tags: [ "saude", "pesquisa", "medico"]
  },
  {
    id: "go-ios",
    name: "Go-iOS",
    url: "https://github.com/danielpaulus/go-ios",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Ferramentas para iOS em Go",
    tags: [ "ios", "mobile", "go"]
  },
  {
    id: "waza",
    name: "Waza",
    url: "https://github.com/tw93/Waza",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Automacao e workflows",
    tags: [ "automacao", "workflow"]
  },
  {
    id: "kohaku",
    name: "KohakuTerrarium",
    url: "https://github.com/Kohaku-Lab/KohakuTerrarium",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Simulacao visual",
    tags: [ "simulacao", "visual", "criativo"]
  },
  {
    id: "clashmac",
    name: "ClashMac",
    url: "https://github.com/666OS/ClashMac",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Proxy e networking para Mac",
    tags: [ "proxy", "networking", "mac"]
  },
  {
    id: "espectre",
    name: "Espectre",
    url: "https://github.com/francescopace/espectre",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Performance e profiling",
    tags: [ "performance", "profiling", "otimizacao"]
  },
  {
    id: "dia2",
    name: "Dia2",
    url: "https://github.com/nari-labs/dia2",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Diagramas e documentacao visual",
    tags: [ "diagramas", "documentacao"]
  },
  {
    id: "ai-cloner",
    name: "AI Website Cloner",
    url: "https://github.com/JCodesMore/ai-website-cloner-template",
    category: "Especializado",
    section: "ESPECIALIZADOS",
    description: "Template para clonagem de sites com IA",
    tags: [ "clonagem", "template", "benchmark"]
  }
];

export const sections = [
  "CORE", "ERP", "MEMORIA", "UX", "IA", "INFRAESTRUTURA", "DADOS", "SEGURANCA", "SEO", "MIDIA", "OPEN-SOURCE", "ESPECIALIZADOS"
];
