# AI Agents

## Quando Usar

- Sistemas com multiplos agentes especializados
- Orquestracao de tarefas complexas
- Memoria persistente entre sessoes

## Criterio de Uso

**Usar quando:**
- Tarefa exige decomposicao em sub-tarefas
- Necessidade de coordenacao entre agentes
- Memoria de longo prazo requerida

**Nao usar quando:**
- Tarefa simples e linear
- Single-shot inference suficiente

## Padroes Obrigatorios

### 1. Desacoplamento e Granularidade

Evite agentes monoliticos. Divida tarefas complexas em multiplos agentes especializados com responsabilidades limitadas.

```typescript
// ERRADO: agente monolitico
const agent = new Agent({
  tasks: ['research', 'write', 'review', 'publish']
})

// CORRETO: agentes especializados
const researcher = new Agent({ role: 'researcher' })
const writer = new Agent({ role: 'writer' })
const reviewer = new Agent({ role: 'reviewer' })
const publisher = new Agent({ role: 'publisher' })
```

### 2. Agnosticismo de Modelos

Implemente camada de abstracao unificada para LLMs:

```typescript
interface LLMProvider {
  complete(prompt: string): Promise<string>
}

class OpenAIProvider implements LLMProvider { /* ... */ }
class AnthropicProvider implements LLMProvider { /* ... */ }
class OllamaProvider implements LLMProvider { /* ... */ }

// Fallback automatico
const providers: LLMProvider[] = [
  new OpenAIProvider(),
  new AnthropicProvider(),
  new OllamaProvider()
]
```

### 3. Memoria Piramidal (TencentDB)

Estruture memoria hierarquicamente:

- **L0 (Logs)**: Conversa bruta em banco externo
- **L1 (Atoms)**: Fatos atomicos
- **L2 (Scenarios)**: Contextos de media duracao
- **L3 (Personas)**: Instrucoes e perfis de alto nivel

### 4. Seguranca em Plugins de Terceiros

Implemente ganchos de sanitizacao para evitar envio inadvertido de segredos:

```typescript
function sanitizeContext(context: string): string {
  const secrets = ['API_KEY', 'SECRET', 'PASSWORD']
  return secrets.reduce((acc, secret) => 
    acc.replace(new RegExp(secret, 'gi'), '[REDACTED]'), context)
}
```

## Referencias

- PROJECT_STANDARDS.md: "Arquitetura e Engenharia de IA"
- references/ai.md: Harvard CS249r, CAI, SuperClaude
- references/repository-applicability.md: TradingAgents, LibreChat
