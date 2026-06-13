# PROJECT_STANDARDS

Padroes oficiais para projetos JAMESYSTEM.

## Stack Padrao Web

- Next.js
- React
- TypeScript
- TailwindCSS
- Vercel

Use outra stack somente quando o produto justificar.

## Banco De Dados

Supabase e a opcao padrao quando um backend gerenciado for realmente necessario.

Evite banco de dados em MVPs simples. Muitas ferramentas podem comecar com estado local, arquivos estaticos, formulario externo ou API leve.

## Arquitetura

Priorize:

- Simplicidade
- Componentes reutilizaveis
- Baixo acoplamento
- Baixo custo operacional
- Caminho claro para crescer depois

Evite criar camadas genericas antes de existir dor real.

## SEO

Referencia base: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt_BR

Todo projeto publico deve avaliar:

- Metadata API
- Titulo e descricao unicos por pagina
- Open Graph
- Sitemap
- Robots
- Schema.org
- FAQ Schema quando houver perguntas reais
- URLs legiveis
- Conteudo util para intencao de busca

## Analytics

Projetos web na Vercel devem incluir Vercel Analytics por padrao.

Eventos customizados so devem ser adicionados quando responderem a uma decisao de produto ou crescimento.

## AdSense

Quando o modelo de monetizacao por anuncios fizer sentido, usar:

- Client: `ca-pub-3090285265842642`
- Script: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`

Nao usar AdSense em experiencias onde anuncios prejudiquem confianca, conversao principal, conformidade legal ou percepcao profissional.

## Doacoes

Em novos sites/apps do usuario, prever uma secao "Compre um cafe" quando ela for adequada ao produto.

Dados:

- Pix: `c23396a1-9c0e-4795-919e-d48e528074f2`
- Bitcoin: `bc1qzewr447fjwln66es26qdzkwmpqy3ukfvs89nnz`

Produtos juridicos, financeiros, regulados ou de captacao profissional exigem cautela extra. Nesses casos, a secao deve ser validada antes de ir para a interface publica.

## UI E Acessibilidade

Priorize:

- Mobile first
- Clareza visual
- Contraste adequado
- Navegacao por teclado
- Estados de erro e vazio
- Formularios com labels reais
- Performance percebida

## Git E GitHub

Todo projeto JAMESYSTEM e gerenciado via GitHub em `github.com:jamesismos/`.

Acesso ao repositorio e feito via SSH key. Nao usar tokens nem credenciais no codigo.

Acesso ja esta ativo:

- Metodo: SSH
- Permissao: Read/Write
- Fingerprint: `SHA256:xORtyrnxiV+Lbn1bWUBQYLZteIT78EGrPUEIcjdCf1M`
- Adicionado em: Jun 7, 2026

Para novos projetos, configurar o remote:

```bash
git remote set-url origin git@github.com:jamesismos/nome-do-repo.git
```

Isso evita exposicao de tokens e padroniza o acesso entre todos os projetos.

## README_DEV

Todo projeto deve ter `README_DEV.md` local e git-ignored quando o fluxo permitir.

Ele deve ensinar:

- O que o produto faz
- Como a arquitetura funciona
- Por que cada biblioteca importante existe
- Como rodar, testar e publicar
- Onde ficam decisoes relevantes

## Documentacao Interna

Arquivos como `PROJECT_VISION.md`, `PRODUCT_MEMORY.md`, `DATABASE_SCHEMA.md`, `MODULES_CATALOG.md` e `DEVELOPMENT_PLAYBOOK.md` sao documentacao interna da JAMESYSTEM.

Eles nao precisam ser commitados ou subidos ao repositorio.

Em projetos open source, aplicar os padroes e metodos no codigo, mas nunca expor a documentacao interna.

## AI Development Best Practices

### Start Small

Analise primeiro o subconjunto relevante do projeto.

### Understand Before Modifying

Entenda objetivo, publico, monetizacao e estado do produto antes de alterar.

### Iterate And Refine

Trabalhe em mudancas pequenas e verificaveis.

### Human Review Required

Decisoes de negocio, legais, marca e publicacao final exigem revisao humana.

### Context Optimization

Leia apenas arquivos relevantes. Evite consumir contexto com varreduras amplas sem necessidade.

### Repository Synchronization

Antes de prometer push ou deploy, confirme branch, remoto, estado sujo e divergencia com origin.

### Documentation First

Leia documentacao local antes de implementar. Se o projeto nao tiver documentacao minima, crie a base necessaria.

### Simplicity First

Evite complexidade desnecessaria. Prefira solucao simples que resolva a dor atual.

## Retrocompatibilidade e Tenancy (Padrão Securo)

### Autostamping de Tenant/Workspace ID

Ao adicionar isolamento multiempresa/multitenant em sistemas existentes com dados e fluxos legados:
- **Autostamp Dinâmico (ORM/Database level)**: Adicione listeners ou triggers no nível do banco de dados (ex: SQLAlchemy `before_insert`, triggers PostgreSQL, etc.) que preenchem automaticamente a coluna `workspace_id`/`company_id` com base no relacionamento pai (ex: herdar do ID da conta, conexão bancária ou grupo) ou, em último caso, no workspace padrão do usuário.
- **Transição Transparente**: Isso garante que código legado ou APIs que ainda não enviam o ID do tenant explicitamente continuem funcionando sem quebrar durante a migração. Remova os listeners apenas após refatorar 100% dos fluxos de escrita.

