# PRODUCT_MEMORY

Este documento e a memoria oficial do produto.

Toda decisao aprovada deve ser registrada aqui. Nada importante deve existir apenas em conversa.

## Regras de manutencao

- Sempre adicionar novas decisoes no topo da secao de decisoes.
- Nunca apagar decisoes antigas sem registrar o motivo.
- Quando uma decisao mudar, marcar a anterior como substituida.
- Toda IA ou desenvolvedor deve ler este arquivo antes de alterar o projeto.
- Ao fazer git pull, a IA deve reconstruir o contexto pelos arquivos versionados.
- Nao registrar conversa bruta; registrar decisoes consolidadas, motivos, impacto e status.

## Decisoes aprovadas

### DATA — TIPO: TITULO DA DECISAO

Status: aprovada

Decisao:
1. Descrever o que foi decidido em lista numerada.
2. Cada item deve ser claro e acionavel.
3. Explicar o porque da decisao.

Impacto:
- `arquivo/afetado.ts` — o que mudou
- `outro/arquivo.tsx` — o que mudou
- Migrations, variaveis de ambiente, configs afetadas

---

## Exemplo real (padrao ERPCONTROLL)

### 2026-06-08 — DECISAO DE PRODUTO: "Colaborador" proibido — usar "Funcionario"

Status: aprovada.

Decisao:
1. A palavra "colaborador" esta banida de toda a interface. Usar exclusivamente "funcionario".
2. Motivo: "colaborador" e eufemismo corporativo. O sistema usa linguagem direta e profissional.
3. Substituicao aplicada em todos os arquivos Web e Desktop.

Impacto:
- `apps/web/app/e/[slug]/funcionarios/page.tsx` — todas as strings trocadas
- `apps/web/lib/roles.ts` — role names atualizados
- `renderer/renderer.js` — labels do desktop atualizados
- `apps/web/components/Topbar.tsx` — menu de navegacao

---

### 2026-06-08 — DECISAO TECNICA: Validações obrigatorias no cadastro

Status: aprovada.

Decisao:
1. CPF/CNPJ: obrigatorio, com mascara automatica e validacao real do digito verificador.
2. Email: validacao de formato regex (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).
3. Telefone: mascara automatica (XX) XXXXX-XXXX, minimo 10 digitos se preenchido.

Impacto:
- `apps/web/app/cadastro/page.tsx` — validacoes implementadas
- `apps/web/lib/formatters.ts` — mascaras adicionadas
