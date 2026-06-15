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
