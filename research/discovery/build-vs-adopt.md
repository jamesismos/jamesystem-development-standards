# Build vs. Adopt

## A Decisao Mais Importante

Antes de escrever uma linha de codigo: **construir ou adotar?**

## Matriz de Decisao

| Situacao | Decisao |
| --- | --- |
| Problema generico, solucao open source madura | **Adotar** |
| Problema generico, sem solucao adequada | **Construir** |
| Problema especifico do dominio JAMESYSTEM | **Construir** |
| Solucao existe mas e proprietaria/cara | **Avaliar custo** |
| Solucao existe mas stack incompativel | **Avaliar adaptacao** |

## Quando Construir

- O core do negocio depende disso
- Nenhuma solucao open source cobre 80%+
- A solucao existente e muito pesada (overengineering)
- Requer integracao profunda com stack JAMESYSTEM

## Quando Adotar

- Problema ja resolvido por projeto maduro (10+ anos)
- Solucao open source com comunidade ativa
- Custo de manter > custo de integrar
- Nao e o diferencial competitivo do produto

## Exemplos

| Caso | Decisao | Por que |
| --- | --- | --- |
| Banco de dados | Adotar PostgreSQL | 30 anos, padrao, confiavel |
| Autenticacao | Adotar Supabase Auth | Maduro, seguro, mantido |
| ERP | Construir | Core do negocio JAMESYSTEM |
| Calculadora trabalhista | Construir | Especifico, sem solucao aberta |
| Editor de texto | Adotar | Nao e diferencial |

## Anti-Pattern

> "Vou construir do zero pra entender como funciona."

Errado. Estude o codigo do projeto open source. Nao precisa construir do zero.

## Principio

**Construa o que diferencia. Adote o que e commodity.**
