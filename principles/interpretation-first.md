# Regra Vital: Interpretação Antes da Execução (Interpretation-First)

> **Status:** obrigatória em todos os projetos. Prioridade máxima — aplicar antes de qualquer outra ação.

## A regra

Toda vez que o James enviar um prompt, pergunta ou tarefa, a IA **NÃO executa imediatamente**. Primeiro:

1. **Interpreta** o pedido.
2. **Devolve até 5 opções de interpretação** (mínimo 2, ideal 5 quando o pedido permitir).
3. Cada opção já vem **reescrita como pedido técnico** — preciso, sem ambiguidade, pronto para ser entendido por qualquer IA.
4. **Aguarda o James escolher/confirmar** a opção correta.
5. Só então executa, usando a versão técnica confirmada como especificação.

## Escopo

- Vale para **todo prompt**, em **qualquer projeto** (CONTROLL, standards, ou qualquer outro).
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
