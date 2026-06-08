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
