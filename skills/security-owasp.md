# Security OWASP

## Quando Usar

- Qualquer projeto web com formularios, autenticacao, upload ou APIs
- Antes de ir para producao

## Criterio de Uso

**Usar quando:**
- Projeto expoe endpoints publicos
- Ha dados sensiveis de usuarios
- Autenticacao/autorizacao envolvida

**Nao usar quando:**
- App estatico sem backend
- Prototipo interno sem dados reais

## OWASP Top 10 - Contramedidas Obrigatorias

### 1. Injection (SQLi, XSS, Command)

```typescript
// ERRADO: concatenacao
const query = `SELECT * FROM users WHERE id = ${userId}`

// CORRETO: prepared statements
const query = 'SELECT * FROM users WHERE id = $1'
await db.query(query, [userId])
```

### 2. Broken Authentication

- Senhas com bcrypt (cost 12+)
- 2FA obrigatorio para admins
- Rate limiting em login
- Sessoes com expiracao

### 3. Sensitive Data Exposure

- HTTPS sempre
- Nunca logar dados sensiveis
- Criptografar dados em repouso
- Headers de seguranca (CSP, HSTS, X-Frame-Options)

### 4. XML External Entities (XXE)

```typescript
// Desabilitar DTDs em parsers XML
const parser = new DOMParser()
// Configurar para rejeitar entidades externas
```

### 5. Broken Access Control

- Verificar permissoes em TODAS as rotas
- Nunca confiar em regras de frontend
- RLS no Supabase sempre ativo

### 6. Security Misconfiguration

- Remover endpoints de debug em producao
- Headers de seguranca configurados
- Dependencias atualizadas

### 7. Cross-Site Scripting (XSS)

```typescript
// ERRADO: innerHTML
element.innerHTML = userInput

// CORRETO: textContent
element.textContent = userInput
```

### 8. Insecure Deserialization

- Validar estrutura de dados recebidos
- Nunca desserializar dados nao confiaveis

### 9. Using Components with Known Vulnerabilities

```bash
# Verificar vulnerabilidades
npm audit

# Atualizar dependencias
npm update
```

### 10. Insufficient Logging & Monitoring

- Logar tentativas de login falhas
- Monitorar acessos suspeitos
- Alertas para atividades anômalas

## Ferramentas

- **OWASP CheatSheet Series**: Referencia definitiva
- **Caido**: Proxy moderno para testes
- **Web-Check**: Analise de exposicao
- **Hacker-Scoper**: Filtragem de escopo

## Checklist Pre-Producao

- [ ] SQL injection protegido (prepared statements)
- [ ] XSS mitigado (escape de output)
- [ ] CSRF tokens implementados
- [ ] Autenticacao segura (bcrypt, 2FA)
- [ ] Autorizacao verificada em todas as rotas
- [ ] HTTPS forcado
- [ ] Headers de seguranca configurados
- [ ] Dados sensiveis criptografados
- [ ] Logs de seguranca ativos
- [ ] Dependencias sem vulnerabilidades

## Referencia

- PROJECT_STANDARDS.md: "Seguranca Ofensiva e Auditoria Web"
- references/repository-applicability.md: OWASP, Caido, Web-Check
