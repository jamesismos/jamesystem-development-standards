# Gourmet Codegen (Desenvolvimento Acelerado de Backends)

## Quando Usar

- Desenvolvimento de novos microserviços ou backends de produtos/MVPs.
- Criação acelerada de APIs que requerem alta robustez e conformidade arquitetural imediata.
- Prototipagem rápida que precise evoluir facilmente para produção ("Pastelaria Gourmet").

## Criterio de Uso

**Usar quando:**
- O tempo de desenvolvimento precisa ser drasticamente reduzido (horas em vez de semanas).
- Há necessidade de padrões profissionais desde o dia zero (Clean Architecture, Migrations, Testes).
- O desenvolvedor humano atua como Arquiteto e Validador (não apenas receptor de código).

**Nao usar quando:**
- Em ajustes pontuais simples (onde o overhead de prompts complexos não compensa).
- Quando o arquiteto humano não compreende a tecnologia envolvida (evitando o "Vibe-Coding" cego).

## Regras Absolutas

1. **Validação Humana Mandatória:** Todo código gerado por IA deve ser revisado, testado e validado por um humano antes de ir para produção.
2. **Sem Vibe-Coding Sem Estrutura:** Exigir da IA Clean Architecture (divisão de responsabilidades), Migrations (banco de dados reprodutível), Autenticação/Segurança (JWT/OAuth) e Testes Unitários automatizados.
3. **Comentários em PT-BR:** Todo código gerado ou adaptado deve conter documentação e comentários exclusivamente em Português do Brasil (PT-BR).

## Guia de Implementacao (Clean Architecture & Robustez)

Para gerar um backend de alta qualidade ("gourmet") sem cair em códigos desorganizados e difíceis de manter, o desenvolvimento deve seguir quatro pilares arquiteturais:

### 1. Estrutura de Clean Architecture
Isolar as regras de negócio das tecnologias externas. A estrutura básica de diretórios deve ser gerada da seguinte forma:
- `src/domain`: Entidades e regras de negócios puras (independente de frameworks ou ORMs).
- `src/application`: Casos de uso (Use Cases), interfaces de repositórios, DTOs e validações.
- `src/infrastructure`: Implementações de banco de dados (ORMs), criptografia, segurança, envio de e-mails, etc.
- `src/presentation`: Controllers da API, middlewares HTTP e rotas.

### 2. Autenticação & Segurança (JWT)
- Armazenar segredos de forma segura em variáveis de ambiente (`.env`).
- Usar algoritmos robustos de hashing (como `bcrypt`) para senhas.
- Validar tokens JWT usando middlewares dedicados antes de expor rotas protegidas no presentation layer.
- Retornar payloads mínimos e seguros no JWT (ex: `sub` como ID do usuário, `role`, etc.).

### 3. Banco de Dados & Migrations
- Exigir scripts ou ORMs com suporte nativo a migrações declarativas (ex: Prisma, Drizzle, Flyway).
- Nunca realizar alterações de esquema manualmente ou permitir que a aplicação crie tabelas via sync em produção.
- Manter o histórico de migrações (`migrations/`) no controle de versão.

### 4. Testes Unitários Isolados
- Testar exaustivamente a camada de `src/application` (Use Cases) mockando a camada de `src/infrastructure` (banco de dados/serviços externos).
- Usar frameworks de teste padrão da linguagem (ex: Jest/Vitest para Node/TS, PyTest para Python).

---

## Roteiro de Prompts para IA (Playbook)

Para obter um resultado gourmet de forma previsível e rápida, divida a geração do backend nos seguintes prompts sequenciais para a IA (como Cursor ou Claude):

### Passo 1: Definição do Domínio e Entidades
> **Prompt:** "Quero criar o backend de um e-commerce em [Tecnologia]. Primeiramente, vamos projetar o Domínio seguindo Clean Architecture. Crie as entidades puras para `Product`, `Order` e `User` na pasta `src/domain/entities`. Não inclua dependências de ORMs ou bibliotecas externas nessas classes. Escreva comentários em PT-BR."

### Passo 2: Contratos de Repositórios e Casos de Uso
> **Prompt:** "Com base nas entidades de domínio criadas, vamos definir a camada de aplicação. Crie os contratos de repositórios (`IUserRepository`, `IProductRepository`, `IOrderRepository`) em `src/application/repositories`. Em seguida, implemente o caso de uso `CreateOrderUseCase` em `src/application/use-cases`. Garanta que ele receba os dados necessários, execute as validações de estoque/regras e retorne o pedido criado. Mock os repositórios para o teste de unidade inicial."

### Passo 3: Infraestrutura (Database, Migrations e JWT)
> **Prompt:** "Agora vamos criar a infraestrutura. Configure o [ORM escolhido] com suporte a Migrations para representar as entidades no banco. Crie um serviço de criptografia de senhas usando `bcrypt` e um gerador/validador de JWT na pasta `src/infrastructure/security`. Crie as migrations iniciais."

### Passo 4: Controladores, Rotas e Middlewares de Proteção
> **Prompt:** "Com a infraestrutura pronta, crie o middleware de autenticação HTTP que intercepta o Bearer Token, valida o JWT e anexa o usuário à requisição. Crie também as rotas e os controllers HTTP (`OrderController`, `AuthController`) em `src/presentation/controllers` que instanciam e chamam os Casos de Uso correspondentes."

### Passo 5: Testes Unitários de Regra de Negócio
> **Prompt:** "Crie a suíte de testes unitários usando [Framework de Testes] para o `CreateOrderUseCase`. Escreva testes cobrindo o fluxo feliz (sucesso) e fluxos alternativos (estoque insuficiente, usuário não autenticado, etc.). Use mocks para as dependências de banco de dados."

---

## Checklist de Validação Humana (Antes de Produção)

Após a geração automática, é obrigatório avaliar os seguintes pontos:

- [ ] **Sanidade de Dependências:** A camada `src/domain` ou `src/application` importou alguma biblioteca de banco de dados (ex: Prisma, PostgreSQL) ou framework web (ex: Express, Fastify)? Se sim, corrija para manter o desacoplamento.
- [ ] **Segurança de Segredos:** A chave secreta do JWT ou credenciais do banco estão escritas no código (hardcoded)? Mova-as imediatamente para `.env`.
- [ ] **Eficácia dos Testes:** Execute os testes unitários gerados. Eles passam? Eles realmente validam as regras de negócio ou são testes falsos que apenas cobrem código trivial?
- [ ] **Tratamento de Erros:** Exceções do banco de dados (ex: violação de chave única) estão vazando diretamente para a resposta HTTP, ou há um tratamento adequado retornando respostas limpas?

## Referencias

- PROJECT_STANDARDS.md: "Arquitetura"
- skills/security-owasp.md
- skills/financial-decimal.md
