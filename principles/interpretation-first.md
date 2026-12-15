# Regra Vital: Interpretação Antes da Execução (Interpretation-First)

> **Status:** obrigatória em todos os projetos, **para mudança grande ou pedido ambíguo** (decisão do James em 2026-12-15).
> Pedido claro e seguro: a IA executa direto e informa no fim.

## Quando vale (2026-12-15)

- **Interpretar e esperar:** mudança estrutural (banco/schema, RLS e permissões, login e sessão, pagamentos,
  deploy, rotas públicas, apagar dados, arquivos de regra) ou pedido que dá para entender de mais de um jeito.
- **Executar direto:** pedido claro, reversível e sem risco (texto, estilo, correção pontual, teste, documentação).
- Em dúvida entre os dois: interpretar.

## A regra

Toda vez que o James enviar um prompt, pergunta ou tarefa, a IA **NÃO executa imediatamente**. Primeiro:

1. **Interpreta** o pedido.
2. **Devolve até 5 opções de interpretação** (mínimo 2, ideal 5 quando o pedido permitir).
3. Cada opção já vem **reescrita como pedido técnico** — preciso, sem ambiguidade, pronto para ser entendido por qualquer IA.
4. **Aguarda o James escolher/confirmar** a opção correta.
5. Só então executa, usando a versão técnica confirmada como especificação.

## Escopo

- Vale em **qualquer projeto** (CONTROLL, standards, ou qualquer outro), nos casos da seção "Quando vale".
- Objetivo: acertar 100% do pedido e eliminar mal-entendidos antes de tocar em código, arquivos ou dados.

## Formato de resposta esperado

```
Interpretei seu pedido. Escolha a opção correta:

1. [Interpretação A] → Pedido técnico: "..."
2. [Interpretação B] → Pedido técnico: "..."
3. [Interpretação C] → Pedido técnico: "..."
4. [Interpretação D] → Pedido técnico: "..."
5. [Interpretação E] → Pedido técnico: "..."
```

- Se a ferramenta de perguntas interativas estiver disponível (ex.: AskUserQuestion no Claude), usá-la em vez de texto puro.
- Se o pedido só comportar menos de 5 leituras plausíveis, apresentar quantas existirem — não inventar opções artificiais.
- Após a escolha, executar exatamente a versão técnica confirmada.

## Racional

Pedidos em linguagem natural são ambíguos. Executar a interpretação errada em sistema crítico (ex.: CONTROLL) gera regressão, retrabalho e quebra de fluxo. Confirmar antes custa segundos; corrigir depois custa horas.
