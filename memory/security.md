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

## Auditoria de Workflows e Agentes (Padrão n8n-workflows)

- **Varredura de Fluxos de IA**: Para projetos que usam automações, integradores visuais ou fluxos encadeados (n8n, Langflow, etc.), utilize ferramentas de auditoria especializadas (ex: `ai-bom`) para detectar:
  * Chaves de API hardcoded nos payloads/arquivos JSON de fluxo.
  * Triggers ou Webhooks expostos publicamente sem autenticação ativa.
  * Agentes com acesso combinado a ferramentas de execução de código e conexões HTTP de saída (risco crítico de Execução de Código Remoto - RCE).

## Vazamento de Dados via Model Training (Privacidade de APIs)

- **Proibição de APIs com Data-Sharing Ativo**: É estritamente proibido o uso de tiers ou chaves de API gratuitas baseadas em compartilhamento de dados de treinamento (ex: *OpenAI Free Data-Sharing Tier*) para processar código-fonte proprietário de repositórios privados da JAMESYSTEM ou dados reais/sensíveis de clientes (LGPD/Multiempresa). Tais limites gratuitos devem ser usados apenas em ambientes sandbox/desenvolvimento local com mocks.

## Handshakes WebSocket e Criptografia (Padrão whatsapp-web-reveng)

- **Proteção contra CSWSH**: Gateways de comunicação ou microsserviços que exponham servidores de WebSocket devem validar rigorosamente a origem do handshake (`Origin` header) contra uma lista branca de domínios confiáveis para prevenir ataques de Cross-Site WebSocket Hijacking.
- **Custódia de Chaves de Sessão**: Chaves temporárias e segredos criptográficos (AES, Curve25519, HKDF) trocados no handshake de comunicação devem ser armazenados em memória volátil de curta duração, sendo explicitamente limpos após o encerramento da conexão. Nunca grave chaves criptográficas em arquivos de log ou banco de dados persistente não-criptografado.

## Isolamento e Sandboxing de Extensões (Padrão JiruHub/BookOrbit)

- **Isolamento de Runtime para Scrapers**: Motores que carreguem scrapers ou plugins dinâmicos escritos em JavaScript por terceiros devem executar esse código obrigatoriamente dentro de um ambiente de runtime restrito (sandbox completo como `isolated-vm` ou subprocessos com recursos limitados de CPU e memória).
- **Bloqueio de I/O**: Impeça o acesso desses plugins dinâmicos ao sistema de arquivos do host, variáveis de ambiente ou sockets de rede arbitrários que não tenham sido explicitamente aprovados no arquivo de permissões da extensão.

## Segurança e Privacidade com IA Local (Padrão LLMs-local)

- **Processamento Confiável offline**: Para análises estáticas de código em repositórios fechados da JAMESYSTEM, auditoria de dados financeiros de clientes ou triagem de e-mails corporativos confidenciais, a inferência de LLM deve ser executada obrigatoriamente em redes locais ou clusters de inferência locais offline (como Ollama/llama.cpp instalados localmente), proibindo o tráfego dessas informações sensíveis para APIs de provedores em nuvem públicos.

## Sinais Para Acionar Seguranca

Login, cadastro, banco, upload, pagamento, webhooks, dados pessoais ou APIs publicas.





