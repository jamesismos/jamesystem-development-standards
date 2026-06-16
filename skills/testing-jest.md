# Jest Testing (Next.js)

Esta skill estabelece o padrão obrigatório de instalação, configuração e escrita de testes unitários para aplicações que utilizam a JAMESYSTEM como base de governança.

## Quando Usar

- Em todas as aplicações baseadas em Next.js no ecossistema JAMESYSTEM (como o ERP CONTROLL).
- Para validação contínua de regras de negócios críticas antes do deploy em produção.

## Criterio de Uso

**Usar quando:**
- Existirem regras de negócio complexas (segmentos de mercado, validações de CPF/CNPJ, planos de preços, navegação dinâmica).
- Houver refatorações de código de produção, garantindo que a lógica existente não seja quebrada.
- Desenvolver novas funcionalidades críticas.

**Nao usar quando:**
- Testes meramente visuais ou de estilo (CSS, alinhamento, animações), os quais não são prioridade no ecossistema e aumentam a sobrecarga de manutenção.

## Regras Absolutas

1. **Testes Unitários de Regra de Negócio Primeiro:** O foco inicial e primário deve ser nas regras de negócio (lógica de serviços, permissões, etc.), e nunca em testes visuais de interface.
2. **Prioridades de Arquivos:** Sempre priorizar testes para `navigation.ts`, `business-language.ts`, regras de precificação (`pricing/plans`) e validações de CPF/CNPJ.
3. **Não Alterar Lógica de Produção Exageradamente:** Não alterar banco de dados ou rotas da aplicação de produção apenas para os testes. Alterações de lógica de produção devem ser mínimas e focadas apenas em tornar as funções testáveis (ex: exportar funções puras).
4. **Comentários em PT-BR:** Todos os blocos de testes e asserções devem ser comentados exclusivamente em Português do Brasil (PT-BR).

## Instalacao

Para instalar as dependências de testes necessárias no projeto Next.js, execute:

```bash
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

## Configuração do Jest e Next.js

### 1. `jest.config.ts`
Crie o arquivo na raiz da aplicação (`apps/web/jest.config.ts` ou na raiz do projeto Next.js) configurando o compilador do Next.js:

```typescript
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
  // Caminho para o app do Next.js para carregar next.config.js e .env
  dir: './',
})

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    // Aliases do TypeScript (caso utilize no tsconfig.json)
    '^@/(.*)$': '<rootDir>/src/$1',
  },
}

export default createJestConfig(config)
```

### 2. `jest.setup.ts`
Crie o arquivo `jest.setup.ts` na raiz da aplicação configurando as extensões do Jest DOM para testes de tela:

```typescript
import '@testing-library/jest-dom'
```

### 3. Scripts no `package.json`
Adicione os seguintes scripts na seção `scripts` do seu `package.json` para facilitar a execução dos testes:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

### 4. Estrutura de Pastas de Testes
Os testes da aplicação web devem ficar isolados dentro do diretório:
`apps/web/__tests__`

---

## Exemplos de Testes de Regras Críticas

Abaixo estão os exemplos práticos estruturados de como testar as regras de negócio essenciais do ERP.

### 1. Testes de Linguagem de Negócios (`business-language.test.ts`)
Valida as alterações de terminologias de termos financeiros conforme o segmento do cliente.

```typescript
// apps/web/__tests__/business-language.test.ts
import { getFinanceLabels } from '../utils/business-language'

describe('Regras de Linguagem de Negócios por Segmento', () => {
  // Teste que valida a alteração de labels dependendo do segmento de atuação
  test('Deve mudar os labels financeiros conforme o segmento do cliente', () => {
    const labelsAdvocacia = getFinanceLabels('ADVOCACIA')
    expect(labelsAdvocacia.receitas).toBe('Honorários')
    expect(labelsAdvocacia.clientes).toBe('Clientes')

    const labelsClinica = getFinanceLabels('SAUDE')
    expect(labelsClinica.receitas).toBe('Consultas / Procedimentos')
    expect(labelsClinica.clientes).toBe('Pacientes')

    const labelsVarejo = getFinanceLabels('VAREJO')
    expect(labelsVarejo.receitas).toBe('Vendas')
  })
})
```

### 2. Testes de Navegação e Menu Dinâmico (`navigation.test.ts`)
Garante que rotas e menus restritos sejam exibidos apenas para segmentos permitidos.

```typescript
// apps/web/__tests__/navigation.test.ts
import { getVisibleRoutes, isRouteAllowed } from '../utils/navigation'

describe('Regras de Exibição de Menus e Rotas', () => {
  // Regra: advocacia não mostra PDV/estoque
  test('Segmento ADVOCACIA não deve ter acesso ou visualizar PDV e Estoque', () => {
    const routes = getVisibleRoutes('ADVOCACIA')
    expect(routes).not.toContain('/pdv')
    expect(routes).not.toContain('/estoque')
    expect(isRouteAllowed('ADVOCACIA', '/pdv')).toBe(false)
  })

  // Regra: varejo não mostra agenda/agendamento online
  test('Segmento VAREJO não deve visualizar ou acessar agenda e agendamentos', () => {
    const routes = getVisibleRoutes('VAREJO')
    expect(routes).not.toContain('/agenda')
    expect(routes).not.toContain('/agendamento-online')
    expect(isRouteAllowed('VAREJO', '/agenda')).toBe(false)
  })

  // Regra: agenda é alias de appointments
  test('A rota de agenda deve apontar/ser tratada internamente como appointments', () => {
    expect(isRouteAllowed('SAUDE', '/appointments')).toBe(true)
    expect(isRouteAllowed('SAUDE', '/agenda')).toBe(true)
  })
})
```

### 3. Testes de Planos e Precificação por CPF/CNPJ (`pricing.test.ts`)
Garante a segmentação adequada de planos de faturamento.

```typescript
// apps/web/__tests__/pricing.test.ts
import { getAvailablePlans } from '../utils/pricing/plans'

describe('Regras de Precificação e Planos por Documento', () => {
  // Regra: CPF não vê planos CNPJ
  test('Usuários logados com CPF não devem visualizar planos corporativos para CNPJ', () => {
    const plans = getAvailablePlans('CPF')
    // Verifica se os planos retornados são exclusivos para pessoa física
    plans.forEach(plan => {
      expect(plan.targetDocumentType).toBe('CPF')
      expect(plan.isCorporate).toBe(false)
    })
  })

  // Regra: CNPJ não vê planos CPF
  test('Usuários logados com CNPJ não devem visualizar planos simplificados para CPF', () => {
    const plans = getAvailablePlans('CNPJ')
    // Verifica se os planos retornados são exclusivos para pessoa jurídica
    plans.forEach(plan => {
      expect(plan.targetDocumentType).toBe('CNPJ')
    })
  })
})
```

## Referencias

- PROJECT_STANDARDS.md: "Arquitetura"
- skills/gourmet-codegen.md
