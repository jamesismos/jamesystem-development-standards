import { useState, useMemo, useEffect } from 'react';
import Head from 'next/head';
import { Reference, references, sections } from '../data/references';

const POPULAR_TAGS = [
  { label: 'API', value: 'api' },
  { label: 'NFSe', value: 'nfse' },
  { label: 'DRE', value: 'dre' },
  { label: 'IA & Agentes', value: 'agentes' },
  { label: 'Segurança', value: 'seguranca' },
  { label: 'ERP', value: 'erp' },
  { label: 'Financeiro', value: 'financeiro' },
  { label: 'Self-Hosted', value: 'self-hosted' },
  { label: 'Automação', value: 'automacao' },
  { label: 'Vídeo & Mídia', value: 'video' },
  { label: 'Clones', value: 'clones' },
  { label: 'MCP', value: 'mcp' }
];

function getManual(ref: Reference) {
  if (ref.manual) return ref.manual;
  return `### Manual de Uso - ${ref.name}\n\nComo utilizar este recurso em seus projetos da JAMESYSTEM:\n\n#### 1. Visão Geral\nEste repositório/ferramenta está sob a categoria **${ref.category}** (Seção **${ref.section}**). Ele é recomendado para guiar decisões arquiteturais, de design ou acelerar o desenvolvimento de MVPs.\n\n#### 2. Instruções de Integração\n1. Clique no botão **Acessar Repositório** abaixo para visitar o site oficial ou código fonte.\n2. Analise os exemplos práticos e a documentação principal do projeto.\n3. Alinhe a implementação com as regras e diretrizes descritas em [PROJECT_STANDARDS.md](https://github.com/jamesismos/jamesystem-development-standards/blob/main/PROJECT_STANDARDS.md).\n\n#### 3. Palavras-Chave & Tags Relacionadas\n* **Tags**: ${ref.tags.join(', ')}\n* **Keywords**: ${ref.keywords.slice(0, 8).join(', ')}`;
}

function renderMarkdown(text: string) {
  if (!text) return null;
  return text.split('\n').map((line, index) => {
    if (line.startsWith('```')) {
      return null;
    }
    if (line.trim().startsWith('//') || line.trim().startsWith('npm install') || line.trim().startsWith('const ') || line.trim().startsWith('cep(') || line.trim().startsWith('fetch(') || line.trim().startsWith('.then(') || line.trim().startsWith('require(')) {
      return (
        <pre key={index} className="code-block">
          <code>{line}</code>
        </pre>
      );
    }
    if (line.startsWith('#### ')) {
      return <h4 key={index} className="modal-h4">{line.replace('#### ', '')}</h4>;
    }
    if (line.startsWith('### ')) {
      return <h3 key={index} className="modal-h3">{line.replace('### ', '')}</h3>;
    }
    if (line.startsWith('* ')) {
      return <li key={index} className="modal-li">{line.replace('* ', '')}</li>;
    }
    if (!line.trim()) {
      return <div key={index} className="modal-spacer" />;
    }
    return <p key={index} className="modal-p">{line}</p>;
  });
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [activeSection, setActiveSection] = useState('TODOS');
  const [activeTag, setActiveTag] = useState('');
  const [selectedRef, setSelectedRef] = useState<Reference | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Manipulador para selecionar e focar nas intenções do usuário
  const handleIntent = (type: string) => {
    if (type === 'whatsapp') {
      const target = references.find(r => r.id === 'callmebot');
      if (target) {
        setQuery('callmebot');
        setActiveSection('ESPECIALIZADOS');
        setActiveTag('api');
        setSelectedRef(target);
      }
    } else if (type === 'amnesia') {
      const target = references.find(r => r.id === 'trellis');
      if (target) {
        setQuery('trellis');
        setActiveSection('IA');
        setActiveTag('agentes');
        setSelectedRef(target);
      }
    } else if (type === 'codebase') {
      const target = references.find(r => r.id === 'understand-anything');
      if (target) {
        setQuery('understand');
        setActiveSection('IA');
        setActiveTag('agentes');
        setSelectedRef(target);
      }
    } else if (type === 'testes') {
      const target = references.find(r => r.id === 'testing-jest');
      if (target) {
        setQuery('jest');
        setActiveSection('IA');
        setActiveTag('agentes');
        setSelectedRef(target);
      }
    } else if (type === 'app-models') {
      const target = references.find(r => r.id === 'app-models');
      if (target) {
        setQuery('app-models');
        setActiveSection('CORE');
        setActiveTag('arquitetura');
        setSelectedRef(target);
      }
    }
  };

  // Inicializa os filtros a partir dos parâmetros da URL após o componente ser montado no cliente
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q') || '';
    const section = params.get('section') || 'TODOS';
    const tag = params.get('tag') || '';

    if (q) setQuery(q);
    if (section) setActiveSection(section);
    if (tag) setActiveTag(tag);
    setIsReady(true);
  }, []);

  // Sincroniza os filtros ativos com a URL usando URLSearchParams
  useEffect(() => {
    if (!isReady) return;

    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (activeSection && activeSection !== 'TODOS') params.set('section', activeSection);
    if (activeTag) params.set('tag', activeTag);

    const newSearch = params.toString();
    const newPath = window.location.pathname + (newSearch ? `?${newSearch}` : '');

    // Atualiza o estado da URL no histórico do navegador sem fazer reload
    window.history.replaceState({ ...window.history.state, as: newPath, url: newPath }, '', newPath);
  }, [query, activeSection, activeTag, isReady]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return references.filter((ref) => {
      let matchesSection = true;
      if (activeSection !== 'TODOS') {
        const isPaid = ref.cost === 'paid' || ref.description.includes('🟠') || ref.keywords.includes('paid');
        if (activeSection === 'FREE') {
          matchesSection = !isPaid;
        } else if (activeSection === 'PAGO') {
          matchesSection = isPaid;
        } else {
          matchesSection = ref.section === activeSection;
        }
      }

      let matchesTag = true;
      if (activeTag) {
        matchesTag =
          ref.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase()) ||
          ref.keywords.some((k) => k.toLowerCase() === activeTag.toLowerCase()) ||
          ref.category.toLowerCase().includes(activeTag.toLowerCase()) ||
          ref.description.toLowerCase().includes(activeTag.toLowerCase());
      }

      if (!q) return matchesSection && matchesTag;
      const matchesQuery =
        ref.name.toLowerCase().includes(q) ||
        ref.description.toLowerCase().includes(q) ||
        ref.tags.some((t) => t.toLowerCase().includes(q)) ||
        ref.keywords.some((k) => k.toLowerCase().includes(q)) ||
        ref.category.toLowerCase().includes(q);
      return matchesSection && matchesTag && matchesQuery;
    });
  }, [query, activeSection, activeTag]);

  return (
    <div className="container">
      <Head>
        <title>JAMESYSTEM Reference Search - Base de Conhecimento</title>
        <meta name="description" content="Fonte oficial de ativacao de conhecimento da JAMESYSTEM. Busque entre 190+ referencias curadas de arquitetura, IA, ERP, seguranca, UX e mais." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="UTF-8" />
        <meta property="og:title" content="JAMESYSTEM Reference Search" />
        <meta property="og:description" content="Base de conhecimento organizacional com 190+ referencias curadas para desenvolvimento de software." />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <header className="header">
        <h1>JAMESYSTEM Reference Search</h1>
        <p>Fonte oficial de ativacao de conhecimento</p>
      </header>

      {/* Seção O que você quer fazer? / Assistente de Intenções */}
      <div className="intents-section">
        <h3 className="intents-title">
          🎯 O que você quer fazer ou desenvolver hoje?
        </h3>
        <div className="intents-grid">
          <div className="intent-card" onClick={() => handleIntent('whatsapp')}>
            <span className="intent-card-icon">💬</span>
            <h4>WhatsApp Grátis</h4>
            <p>Enviar notificações para o seu celular sem custos com CallMeBot.</p>
          </div>
          <div className="intent-card" onClick={() => handleIntent('amnesia')}>
            <span className="intent-card-icon">🧠</span>
            <h4>IA Sem Amnésia</h4>
            <p>Persistir contexto do Claude Code usando Trellis e Skills.</p>
          </div>
          <div className="intent-card" onClick={() => handleIntent('codebase')}>
            <span className="intent-card-icon">🔍</span>
            <h4>Compreender Codebase</h4>
            <p>Mapear grafos de dependência e pesquisar AST com SocratiCode e UA.</p>
          </div>
          <div className="intent-card" onClick={() => handleIntent('testes')}>
            <span className="intent-card-icon">🧪</span>
            <h4>Testes no Next.js</h4>
            <p>Configurar e rodar Jest para regras críticas no ERP CONTROLL.</p>
          </div>
          <div className="intent-card" onClick={() => handleIntent('app-models')}>
            <span className="intent-card-icon">📱</span>
            <h4>Modelos de App</h4>
            <p>Escolher a stack oficial (Tauri, Expo, Capacitor) e guias de segurança.</p>
          </div>
        </div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar por nome, tag, categoria ou descricao..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <span className="count">{filtered.length} resultado(s)</span>
      </div>

      <div className="search-tips">
        <span>Tente buscar:</span>
        <button className="tip-btn" onClick={() => setQuery('estoque')}>estoque</button>
        <button className="tip-btn" onClick={() => setQuery('seguranca')}>seguranca</button>
        <button className="tip-btn" onClick={() => setQuery('memoria')}>memoria</button>
        <button className="tip-btn" onClick={() => setQuery('backup')}>backup</button>
        <button className="tip-btn" onClick={() => setQuery('skills')}>skills</button>
        <button className="tip-btn" onClick={() => setQuery('financas')}>financas</button>
        <button className="tip-btn" onClick={() => setQuery('drones')}>drones</button>
        <button className="tip-btn" onClick={() => setQuery('polish')}>polish</button>
      </div>

      <div className="sections">
        <button
          className={activeSection === 'TODOS' ? 'section-btn active' : 'section-btn'}
          onClick={() => setActiveSection('TODOS')}
        >
          TODOS
        </button>
        <button
          className={`section-btn cost-btn-free ${activeSection === 'FREE' ? 'active' : ''}`}
          onClick={() => setActiveSection('FREE')}
        >
          FREE 🟢
        </button>
        <button
          className={`section-btn cost-btn-paid ${activeSection === 'PAGO' ? 'active' : ''}`}
          onClick={() => setActiveSection('PAGO')}
        >
          PAGO 🟠
        </button>
        <span className="divider">|</span>
        {sections.map((sec) => {
          const brandClass = sec === 'JAMESYSTEM' ? 'brand-jamesystem' : sec === 'JAMESTECH' ? 'brand-jamestech' : '';
          return (
            <button
              key={sec}
              className={`section-btn ${brandClass} ${activeSection === sec ? 'active' : ''}`}
              onClick={() => setActiveSection(sec)}
            >
              {sec}
            </button>
          );
        })}
      </div>

      <div className="tags-filter">
        <span className="tags-label">Tags:</span>
        <button
          className={`tag-btn ${activeTag === '' ? 'active' : ''}`}
          onClick={() => setActiveTag('')}
        >
          TODAS
        </button>
        {POPULAR_TAGS.map((tag) => (
          <button
            key={tag.value}
            className={`tag-btn ${activeTag === tag.value ? 'active' : ''}`}
            onClick={() => setActiveTag(activeTag === tag.value ? '' : tag.value)}
          >
            {tag.label}
          </button>
        ))}
      </div>

      <div className="grid">
        {filtered.map((ref) => (
          <div key={ref.id} onClick={() => setSelectedRef(ref)} className="card clickable-card">
            <div className="card-header">
              <h3>{ref.name}</h3>
              <span className={`badge ${ref.section === 'JAMESYSTEM' ? 'brand-jamesystem' : ref.section === 'JAMESTECH' ? 'brand-jamestech' : ''}`}>{ref.section}</span>
            </div>
            <p className="desc">{ref.description}</p>
            <div className="tags">
              {ref.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <span className="category">{ref.category}</span>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty">Nenhum resultado encontrado.</div>
      )}

      {selectedRef && (
        <div className="modal-overlay" onClick={() => setSelectedRef(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedRef(null)}>✕</button>
            <div className="modal-header">
              <h2>{selectedRef.name}</h2>
              <div className="modal-meta">
                <span className="modal-category">{selectedRef.category}</span>
                <span className="badge modal-badge">{selectedRef.section}</span>
              </div>
            </div>
            <div className="modal-body">
              <p className="modal-description">{selectedRef.description}</p>
              <div className="modal-divider" />
              <div className="modal-manual">
                {renderMarkdown(getManual(selectedRef))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-btn-close" onClick={() => setSelectedRef(null)}>Fechar</button>
              <a
                href={selectedRef.url}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-btn-link"
              >
                Acessar Repositório
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
