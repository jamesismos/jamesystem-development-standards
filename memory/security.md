# Security Memory

## Padrao

- Nunca expor segredos.
- Nunca confiar somente no frontend.
- Minimizar dados pessoais.
- Validar regras criticas no servidor.
- Usar RLS no Supabase.

## Isolamento Multiempresa (CRÍTICO)

- **Lei do `company_id`**: Toda tabela operacional deve possuir a coluna `company_id`. Toda consulta deve filtrar obrigatoriamente por `company_id`. RLS é obrigatório.
- **Autorização Segura**: Nunca conceda autorização ou modifique o tenant com base apenas em slug da URL, parâmetros GET ou `company_id` enviado diretamente do cliente-side. A empresa ativa deve ser resolvida via token de sessão autenticado (ex: `auth.uid() -> users.company_id`).
- **Resolução de Workspace/Contexto (Padrão Securo)**: Em APIs, implemente uma resolução formal de contexto (`WorkspaceContext`) que carrega o Workspace, o Usuário e o Nível de Acesso (Member Role: `owner`, `editor`, `viewer`). Rotas que alteram dados devem validar explicitamente permissões de escrita (`can_write`/`require_write`), bloqueando acessos somente leitura.

## Sinais Para Acionar Seguranca

Login, cadastro, banco, upload, pagamento, webhooks, dados pessoais ou APIs publicas.


