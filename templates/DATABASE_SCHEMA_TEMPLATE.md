# DATABASE_SCHEMA

Use este documento somente quando o projeto tiver banco de dados.

## Tecnologia

Exemplo: Supabase Postgres.

## Tabelas

### profiles

| Campo | Tipo | Obrigatorio | Observacao |
| --- | --- | --- | --- |
| id | uuid | sim | Chave primaria |
| email | text | sim | Unico |
| created_at | timestamptz | sim | Criado pelo banco |

## Regras De Seguranca

- Ativar RLS quando usar Supabase.
- Nunca confiar em regras apenas no frontend.
- Separar dados publicos e privados.

## Migracoes

Registrar cada alteracao com data, motivo e impacto.
