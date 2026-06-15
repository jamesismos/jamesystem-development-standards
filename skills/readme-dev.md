# README DEV

## Quando Usar

- Todo projeto JAMESYSTEM/JAMESTECH
- Onboarding de novos desenvolvedores
- Documentacao interna

## Criterio de Uso

**Usar quando:**
- Projeto tem 2+ desenvolvedores
- Arquitetura nao-obvia
- Decisoes tecnicas importantes

**Nao usar quando:**
- Projeto open source publico (usar README.md)

## Estrutura Obrigatoria

### 1. O que o produto faz

Explicacao em linguagem simples, sem jargao tecnico.

```markdown
## O que e o ERP Controll?

Sistema de gestao empresarial para pequenas e medias empresas.
Controla estoque, financeiro, clientes, fornecedores e emite notas fiscais.
```

### 2. Como a arquitetura funciona

Diagrama ou descricao dos componentes principais.

```markdown
## Arquitetura

- **Frontend**: Next.js 14 (App Router)
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Deploy**: Vercel

Fluxo principal:
1. Usuario acessa /dashboard
2. Middleware verifica sessao
3. Server Component busca dados do Supabase
4. Client Components renderizam interatividade
```

### 3. Por que cada biblioteca importante existe

Tabela com justificativa de cada dependencia critica.

```markdown
## Bibliotecas

| Biblioteca | Por que usamos |
|---|---|
| Next.js | SSR/SSG para SEO, App Router para layouts |
| TailwindCSS | Utility-first, sem CSS customizado |
| Supabase | Auth + DB + Storage integrado, free tier generoso |
| decimal.js | Precisao financeira, evitar float errors |
| date-fns | Manipulacao de datas, PT-BR locale |
```

### 4. Como rodar, testar e publicar

```markdown
## Desenvolvimento

```bash
# Instalar dependencias
npm install

# Rodar localmente
npm run dev

# Build de producao
npm run build

# Lint
npm run lint
```

## Publicacao

```bash
# Deploy na Vercel
vercel --prod
```
```

### 5. Onde ficam decisoes relevantes

```markdown
## Decisoes Tecnicas

- **Por que Supabase e nao Firebase?** Relacional (SQL) e melhor para ERP que NoSQL
- **Por que decimal.js e nao number?** Precisao financeira, evitar erros de float
- **Por que App Router e nao Pages?** Layouts aninhados, streaming, server components
```

### 6. Links de referencia

```markdown
## Referencias

- [JAMESYSTEM Development Standards](https://jamesystem-development-standards.vercel.app/)
- [PROJECT_STANDARDS.md](https://github.com/jamesismos/jamesystem-development-standards/blob/main/PROJECT_STANDARDS.md)
- [Supabase Docs](https://supabase.com/docs)
```

## Regra de Ouro do README

E **obrigatorio** que o README.md (e/ou README_DEV.md) contenha referencia direta ao repositorio central:

```markdown
> [!IMPORTANT]
> **Referencia de Desenvolvimento**: Este projeto segue as diretrizes, padroes de seguranca, UX e governanca definidos em [JAMESYSTEM Development Standards](https://jamesystem-development-standards.vercel.app/).
```

## Git Ignore

README_DEV.md deve ser git-ignored quando o fluxo permitir:

```gitignore
README_DEV.md
README_DEV.*
```

## Referencia

- PROJECT_STANDARDS.md: "README_DEV e Referencia de Padroes"
- templates/README_DEV_TEMPLATE.md
