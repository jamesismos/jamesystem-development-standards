# GOVERNANCE

Este repositorio define padroes organizacionais. Mudancas aqui devem ser feitas com cuidado porque podem influenciar todos os projetos JAMESYSTEM.

## Atualizacao De Memoria

Atualize arquivos em `memory/` quando uma decisao se repetir em mais de um projeto ou quando virar padrao oficial.

Nao transforme excecoes pontuais em regra global.

## Manutencao De Documentacao

Cada novo padrao deve conter:

- Motivo.
- Quando aplicar.
- Quando nao aplicar.
- Exemplo pratico.
- Riscos ou excecoes.

## Versionamento

Use commits pequenos e descritivos.

Exemplos:

- `docs: add seo standards`
- `docs: update agents template`
- `docs: add legal mvp example`

## Revisao De Decisoes

Revisar padroes quando:

- Um projeto real mostrar que a regra ficou pesada.
- Ferramentas mudarem.
- Houver risco juridico, financeiro ou de seguranca.
- O padrao gerar interfaces publicas com detalhe tecnico demais.

## Gestao De Mudancas

Mudancas grandes devem usar `.specs/changes/` com objetivo, requisitos, implementacao e validacao.

Depois de concluidas, mover a especificacao para `.specs/archive/`.
