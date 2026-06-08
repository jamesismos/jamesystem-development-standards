# JAMESYSTEM Development Standards

Este repositorio e a base organizacional da JAMESYSTEM para desenvolvimento de software assistido por IA.

Ele nao existe para criar aplicacoes finais. Ele existe para manter padroes, memoria, governanca, templates, agentes especializados e processos reutilizaveis para todos os projetos da JAMESYSTEM.

## Identidade

JamesTech representa empresa, servicos e consultoria.

JAMESYSTEM representa produtos, aplicativos e softwares.

Exemplos:

- ERP Controll by JAMESYSTEM
- Ponto Facil by JAMESYSTEM
- SkillsV by JAMESYSTEM
- Onze Vidas by JAMESYSTEM

## Filosofia

A IA acelera produtividade, mas nao substitui entendimento de produto, decisao arquitetural, estrategia de negocio e validacao humana.

### Principios Fundamentais

Toda recomendacao deve priorizar:

1. Valor ao usuario
2. Simplicidade
3. Conversao
4. SEO
5. Acessibilidade
6. Seguranca
7. Manutencao
8. Escalabilidade
9. Monetizacao
10. Eficiencia operacional

### Utilidade > Elegancia Tecnica

Resolve problema real? Usa. Nao resolve? Nao usa.

Muitos devs odeiam WordPress. O mercado ama. Por que? Resolve problema real.

Aplicacao: nao escolher tecnologia pela aparencia ou complexidade. Escolher pelo valor entregue.

### Research Before Build

Regra: antes de desenvolver uma solucao relevante:

1. Pesquisar referencias existentes.
2. Pesquisar projetos open source que resolvem o mesmo problema.
3. Identificar padroes e solucoes ja estabelecidos.
4. Documentar alternativas encontradas.
5. Justificar a implementacao (build vs adopt).

Nao reinventar problemas ja resolvidos.

### Time To First Value

Pergunta obrigatoria em toda feature: **quanto tempo ate o usuario obter valor real?**

Instala → Usa. Se precisa de tutorial de 30min, repense.

### Study Survivors

**Tendencias sao observadas. Padroes sobreviventes sao estudados.**

Antes de estudar o framework da semana, estude projetos que sobreviveram 10+ anos.

Ver: references/foundations.md

## Identidade Visual e Anti-Vibe Design

Todo produto da JAMESYSTEM deve possuir identidade visual propria.

Autenticidade antes de tendencia. Um produto nao deve parecer uma variacao generica de um template SaaS.

Toda interface deve possuir:

- Identidade propria
- Coerencia visual
- Hierarquia clara
- Refinamento proporcional ao produto

Detalhes existem para reforcar a experiencia, nao para chamar atencao para si mesmos.

Regra do Logo: se remover o logo, o usuario ainda reconhece que este produto e nosso?

Se a resposta for nao, a identidade falhou.

Ver:
templates/DESIGN_PRINCIPLES.md

## Padroes Globais Recorrentes

- **UTF-8 obrigatorio em tudo**: `<meta charset="UTF-8">` no HTML, `Content-Type: text/html; charset=utf-8` no HTTP, banco de dados com `utf8mb4`, arquivos salvos em UTF-8. Nunca usar Latin-1, ISO-8859-1 ou Windows-1252.
- **PT-BR obrigatorio em tudo**: `lang="pt-BR"` no HTML, datas no formato `DD/MM/YYYY`, numeros com `,` como decimal e `.` como milhar, moeda em `R$`, textos em portugues por padrao salvo quando o produto for explicitamente multilingue.
- Incluir Vercel Analytics em projetos web hospedados na Vercel.
- Usar o Google SEO Starter Guide como referencia base: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt_BR
- Quando AdSense fizer sentido, usar o client configurado internamente via `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`.
- Em novos sites/apps do usuario, prever secao "Compre um cafe" com dados de pagamento configurados internamente, salvo quando houver restricao juridica, regulatoria ou de confianca do produto.
- Manter `README_DEV.md` local e git-ignored quando o fluxo permitir, explicando o que o site faz, como funciona e por que bibliotecas/decisoes tecnicas foram escolhidas.
- Nao expor detalhes tecnicos internos na interface publica, salvo quando o usuario pedir uma area tecnica/admin.

## Context Before Action

A qualidade das decisoes depende da qualidade do contexto disponivel.

Nunca executar uma tarefa relevante sem antes carregar o contexto minimo necessario para entende-la corretamente.

Contexto correto > Prompt gigante.

## Fluxo Obrigatorio

1. Entender o problema
2. Pesquisar referencias e solucoes existentes
3. Entender o dominio
4. Ler documentacao do projeto
5. Ler jamesystem-development-standards
6. Identificar os dominios envolvidos
7. Ativar apenas as referencias relevantes
8. Criar especificacao
9. Implementar
10. Validar
11. Registrar aprendizados

## Patterns

Padroes de implementacao validados em projetos JAMESYSTEM.

Cada pattern documenta uma solucao recorrente com contexto, estrutura, codigo exemplo e referencia de implementacao.

Ver:
patterns/

## Referencias

A JAMESYSTEM mantem uma biblioteca de referencias em 4 niveis:

- **FOUNDATIONS**: Projetos 10+ anos que ensinam principios duradouros (Linux, Git, PostgreSQL, Docker, etc.)
- **ARCHITECTURE**: Modelagem de dominio e operacoes (ModernWMS, Firefly III, Databasus, etc.)
- **KNOWLEDGE & AI**: Governanca, skills e contexto (CAI, Seance, OpenClaw, etc.)
- **DISCOVERY & RADAR**: Inspiracao e monitoramento (Awesome Useful Projects, 500 AI Agents, etc.)

As referencias nao sao adotadas automaticamente.

Cada referencia e analisada, documentada e relacionada aos principios, dominios, patterns e skills afetados.

Ver:
references/

## Governanca

Mudancas neste repositorio devem ser tratadas como mudancas de padrao organizacional. Antes de alterar:

- Entenda qual problema organizacional a mudanca resolve.
- Verifique se o padrao vale para todos os projetos ou somente para uma categoria.
- Registre exemplos praticos.
- Evite regras vagas que nao orientam uma decisao real.
