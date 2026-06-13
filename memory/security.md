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

## Integrações e Credenciais de Terceiros (Padrão Nango/OSINT)

- **Criptografia de Tokens**: Credenciais de terceiros fornecidas por usuários (ex: tokens OAuth, chaves de API externas) nunca devem ser armazenadas em texto plano. Use criptografia simétrica forte (ex: AES-256-GCM) com chaves armazenadas fora do banco de dados (ex: Secret Manager / Vault).
- **Sanitização de Webhooks e OSINT**: Entradas vindas de webhooks externos ou rotinas de raspagem de dados públicos devem passar por sanitização e validação de schema estritas antes de serem persistidas ou processadas por agentes de IA, evitando ataques de injeção ou persistência maliciosa.

## Sinais Para Acionar Seguranca

Login, cadastro, banco, upload, pagamento, webhooks, dados pessoais ou APIs publicas.



