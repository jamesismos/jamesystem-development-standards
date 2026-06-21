# Architecture References

## Manual Bruto de Arquitetura Intermediária

Este documento compila decisões estruturais e "pre-mades" arquiteturais projetados para tornar aplicações JAMESYSTEM resilientes, escaláveis e econômicas de se manter (princípio do "Inverno dos Tokens").

### 1. Cache Layer System Design

**Por que usar?**
O banco de dados é sempre o gargalo e o recurso mais caro de escalar. Um cache layer bem desenhado absorve picos de leitura e protege a infraestrutura subjacente.

**Diretrizes:**
- **Regra de Ouro**: Se o dado é lido 10x mais do que escrito e pode estar ligeiramente defasado (eventual consistency), faça cache.
- **Estratégias Padrão**:
  - *Cache-Aside*: A aplicação tenta ler o cache (ex: Redis). Se não achar (miss), busca no BD, grava no cache e retorna.
  - *Write-Through*: A gravação ocorre no cache e no BD simultaneamente (ótimo para consistência forte, mas lento).
- **Evicção (Eviction)**: Sempre defina um TTL (Time To Live). Padrão JAMESYSTEM: mínimo de 5 minutos para dados transientes, máximo de 24h para dicionários e metadados. Use a política LRU (Least Recently Used) no Redis.
- **Anti-Pattern**: Não coloque cache em requisições de fluxo transacional (checkout de pagamento, saldo bancário real-time).

---

### 2. Resilience Patterns

**Por que usar?**
Sistemas distribuídos falham. APIs caem. Redes oscilam. A resiliência impede que a falha de um serviço externo derrube a sua aplicação inteira.

**Diretrizes:**
- **Circuit Breaker**: Monitore a taxa de falha de chamadas externas (ex: API de SMS/Email). Se passar do limite, "abra" o circuito e pare de chamar a API para dar tempo de recuperação, retornando um erro amigável instantaneamente (fail-fast).
- **Retries com Exponential Backoff**: Se uma requisição falhar por *timeout*, tente de novo. Mas não tente imediatamente. Espere 1s, depois 2s, depois 4s. Adicione *Jitter* (tempo aleatório) para evitar o problema da "manada" (Thundering Herd).
- **Fallback**: Se o serviço de busca principal cair, tenha uma busca burra nativa do banco de dados (fallback) preparada para assumir. O usuário prefere um serviço degradado a um erro 500.

---

### 3. Data Modeling

A estrutura de dados dita a velocidade e o custo de operação do sistema a longo prazo.

#### Cassandra vs MongoDB: Quando e Por Quê?
- **MongoDB (Document-Oriented)**:
  - **Uso**: Dados semiestruturados, esquemas mutáveis, catálogos de produtos, perfis de usuários com metadados variados.
  - **Vantagem**: Velocidade de desenvolvimento e modelo de dados hierárquico (um único documento carrega o pedido e os itens do pedido).
- **Cassandra (Wide-Column Store)**:
  - **Uso**: Séries temporais pesadas (logs de IoT, telemetria, feeds de rede social infinitos), altíssima taxa de gravação sem travamento.
  - **Vantagem**: Masterless. Escala horizontal linearmente. A gravação é extremamente rápida.
  - **Desvantagem**: Não serve para JOINs. O modelo de dados deve ser desenhado para responder à *query exata* que a interface vai pedir.

#### Como extrair performance mudando a estrutura?
- **Desnormalização Inteligente**: Em NoSQL, leitura rápida exige que os dados já estejam no formato da view. Ao invés de fazer 3 consultas cruzadas para montar o painel de vendas, no momento de gravar a venda no banco, atualize um documento de "Totais do Painel". Você paga na escrita para a leitura ser instantânea.

#### A Melhor Forma de Persistir 1M de Registros
A ingestão massiva nunca deve ocorrer linha a linha.
1. **Batching**: Agrupe inserts em lotes (ex: 5.000 a 10.000 registros por query).
2. **Bulk Loading**: Use utilitários nativos (`COPY` no PostgreSQL ou `mongoimport`). Bypass do parser SQL comum.
3. **Desabilitar Índices Temporariamente**: Se for uma carga inicial gigantesca, apague os índices e restrições, faça a carga dos 1M e reconstrua os índices ao final.
4. **Mensageria**: Se os 1M registros vierem de eventos constantes ao longo do dia, coloque-os em uma fila Kafka/RabbitMQ. Um consumer pega de 1.000 em 1.000 e salva no BD (Micro-batching), protegendo o banco contra picos e quedas.
