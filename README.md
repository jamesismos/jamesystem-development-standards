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

## Como Usar Em Novos Projetos

1. Copie `templates/AGENTS_TEMPLATE.md` para o novo projeto como `AGENTS.md`.
2. Copie os templates de visao, memoria, schema, catalogo de modulos e playbook que fizerem sentido.
3. Preencha os documentos antes de implementar funcionalidades.
4. Use `AGENTS_MASTER.md` como referencia para selecionar especialistas.
5. Use `.specs/feature-template/` para mudancas maiores.
6. Consulte `PROJECT_STANDARDS.md` antes de escolher stack, SEO, analytics, acessibilidade, banco de dados ou deploy.

## Padroes Globais Recorrentes

- Incluir Vercel Analytics em projetos web hospedados na Vercel.
- Usar o Google SEO Starter Guide como referencia base: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt_BR
- Quando AdSense fizer sentido, usar o client `ca-pub-3090285265842642` via `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`.
- Em novos sites/apps do usuario, prever secao "Compre um cafe" com Pix `c23396a1-9c0e-4795-919e-d48e528074f2` e Bitcoin `bc1qzewr447fjwln66es26qdzkwmpqy3ukfvs89nnz`, salvo quando houver restricao juridica, regulatoria ou de confianca do produto.
- Manter `README_DEV.md` local e git-ignored quando o fluxo permitir, explicando o que o site faz, como funciona e por que bibliotecas/decisoes tecnicas foram escolhidas.
- Nao expor detalhes tecnicos internos na interface publica, salvo quando o usuario pedir uma area tecnica/admin.

## Governanca

Mudancas neste repositorio devem ser tratadas como mudancas de padrao organizacional. Antes de alterar:

- Entenda qual problema organizacional a mudanca resolve.
- Verifique se o padrao vale para todos os projetos ou somente para uma categoria.
- Registre exemplos praticos.
- Evite regras vagas que nao orientam uma decisao real.

## Estrutura

```txt
.
|-- AGENTS_MASTER.md
|-- PROJECT_STANDARDS.md
|-- GOVERNANCE.md
|-- templates/
|-- agents/
|-- skills/
|-- memory/
|-- examples/
`-- .specs/
```
