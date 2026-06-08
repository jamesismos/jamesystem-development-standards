# CHANGELOG

Este arquivo registra as mudancas relevantes no produto.

Nao e apenas changelog tecnico. E historico de produto: o QUE mudou, POR QUE mudou, e o IMPACTO para o usuario.

## [Versao ou Data]

### Titulo da Mudanca (resuma em uma frase o que foi feito)

- **Contexto**: por que essa mudanca foi necessaria?
- **O que mudou**: lista do que foi alterado (arquivos, fluxos, regras)
- **Impacto no usuario**: o que o usuario final percebe diferente?

---

## Exemplo real (padrao ERPCONTROLL)

## 2026-06-08 — SEGMENT_MODULE_TIERS + CPF 50% + Validações Cadastro + "funcionário"

- **Contexto**: Builder de precos precisava refletir a realidade de 26 segmentos diferentes.
- **O que mudou**:
  - `lib/segment-module-tiers.ts`: 26 segmentos com 3 tiers (essential, recommended, expansion)
  - `lib/pricing.ts`: CPF 50% desconto nos modulos adicionais, base CPF R$29.90 / CNPJ R$129.90
  - `app/cadastro/page.tsx`: validacoes CPF/CNPJ, email, telefone com mascara
  - `app/page.tsx`: Builder UI com 3 secoes visuais (Essencial / Recomendado / Expansao)
  - Substituicao "colaborador" → "funcionario" em todos os arquivos
- **Impacto no usuario**: Preco calculado conforme segmento real. CPF paga 50% menos nos modulos adicionais. Cadastro com validacoes reais.

---

## 2026-06-08 — Sessao Cross-Page: Supabase SSR + Cookies + Middleware

- **Contexto**: Login nao persistia entre paginas (usava localStorage, nao cookie).
- **O que mudou**:
  - `lib/supabase-server.ts`: cliente SSR para Server Components
  - `lib/supabase-browser.ts`: cliente SSR para browser
  - Instalado `@supabase/ssr` v0.10.3
- **Impacto no usuario**: Login persiste entre navegacoes. Sem reload forçado.
