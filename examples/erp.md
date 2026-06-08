# Exemplo: ERP

## Produto

Sistema modular para gestao empresarial.

## Especialistas

- Architecture Agent
- Product Agent
- Security Agent
- Data Agent
- Windows Agent se desktop

## Padroes

- Modulos documentados em `MODULES_CATALOG.md`.
- Schema documentado.
- Migracoes seguras.
- Permissoes por perfil.

## Sessao (ver exemplo SaaS)

Mesmo padrao de sessao com cookies SSR do exemplo SaaS. ERPs tipicamente tem muitas secoes (Dashboard, Agenda, Clientes, Financeiro, Estoque, etc.) — a sessao precisa persistir ao navegar entre todas elas.

## Dicionario de Segmentos (Business Language)

Para ERPs multi-segmento (advocacia, clinica, oficina, academia, etc.):

- **Um arquivo unico de linguagem** (`lib/business-language.ts`) com packs por segmento contendo todos os labels (clientes, servicos, produtos, agenda, KPIs, OS labels, appointment labels, catalog labels).
- **Normalizacao obrigatoria** antes de qualquer lookup: `normalizeSegment()` deve resolver variantes (ex: `advogado` → `advocacia`, `psicologo` → `psicologia`).
- **Ortografia completa** — todos os labels em portugues com acentos e cedilhas corretos (AGENTS.md: regra de lingua portuguesa).
- **Consistencia Desktop ↔ Web** — o mesmo dicionario de labels deve funcionar no Electron (renderer.js) e no Next.js (business-language.ts).

### Exemplo de pack:

```ts
clinica: {
  customerSingular: 'Paciente',
  customerPlural: 'Pacientes',
  serviceSingular: 'Atendimento',
  productSingular: 'Procedimento',
  scheduleLabel: 'Agenda Inteligente',
  appointmentLabels: {
    newAction: 'Agendar Consulta',
    customerLabel: 'Paciente',
    professionalLabel: 'Profissional',
  }
}
```

## Layout Visual (Navegador de Operacoes)

Inspiracao: VSCode + Chrome + Raycast (nao AdminLTE / Metronic / ERP anos 2000).

```
┌──────────────────────────────────────────────────────────┐
│ LOGO │ Financeiro │ Estoque │ Vendas │ Relatorios │ Admin │ Conta ▼  │  ← TopNav 36px
├──────────────────────────────────────────────────────────┤
│ Clientes × │ OS #152 × │ Caixa × │ Produto ×             │            │  ← TabBar 32px
├────────────────────┬─────────────────────────────────────┤
│ ContextSidebar     │                                     │
│ (200px, varia por  │         WORKSPACE                   │
│  categoria ativa)  │                                     │
│                    │                                     │
└────────────────────┴─────────────────────────────────────┘
```

Regras:
- **Fonte: 11-13px SemiBold** — ERP e ferramenta de trabalho, nao site.
- **Menu horizontal no topo** — zero sidebar gigante.
- **Abas operacionais** — permite abrir varios registros simultaneamente (Clientes, OS, Financeiro, etc.) sem perder contexto.
- **Sidebar contextual** — muda por categoria do TopNav (Operacao, Financeiro, Cadastros).
- **Mobile: esconder TopNav** — usar BottomNav + ContextSidebar slide-out.
- **Workspace Persistence** — abas e formularios sobrevivem ao F5 (sessionStorage).
- **Busca global Ctrl+K** — modal estilo Raycast.
- **Modo demonstracao** — dados ficticios em localStorage, zero backend.

### Componentes:
- `components/TopNav.tsx` — menu horizontal com dropdowns por categoria
- `components/TabBar.tsx` — abas com ● (alteracoes), limite 10 + overflow dropdown, scroll
- `components/ContextSidebar.tsx` — sidebar 200px contextual por categoria do TopNav
- `components/GlobalSearch.tsx` — modal Ctrl+K
- `lib/useTabFormState.ts` — hook preserva estado de formulario entre abas
