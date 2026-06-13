import { useState, useMemo } from 'react';
import { references, sections } from '../data/references';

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

export default function Home() {
  const [query, setQuery] = useState('');
  const [activeSection, setActiveSection] = useState('TODOS');
  const [activeTag, setActiveTag] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return references.filter((ref) => {
      let matchesSection = true;
      if (activeSection !== 'TODOS') {
        if (activeSection === 'FREE') {
          const isPaid = ref.description.includes('🟠') || ref.keywords.includes('paid');
          matchesSection = !isPaid;
        } else if (activeSection === 'PAGO') {
          const isPaid = ref.description.includes('🟠') || ref.keywords.includes('paid');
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
      <header className="header">
        <h1>JAMESYSTEM Reference Search</h1>
        <p>Fonte oficial de ativacao de conhecimento</p>
      </header>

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
          <a key={ref.id} href={ref.url} target="_blank" rel="noopener noreferrer" className="card">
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
          </a>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty">Nenhum resultado encontrado.</div>
      )}
    </div>
  );
}
