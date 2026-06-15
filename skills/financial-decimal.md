# Financial Decimal

## Quando Usar

- Qualquer sistema financeiro
- ERPs, calculadoras, precificacao
- Transacoes bancarias

## Criterio de Uso

**Usar quando:**
- Valores monetarios envolvidos
- Calculos de juros, descontos, totais
- Persistencia de precos

**Nao usar quando:**
- Dados nao-financeiros
- Contadores onde precisao nao e critica

## Regra Absoluta

**NUNCA usar `float`, `double` ou `real` para dinheiro.**

## Implementacao

### 1. decimal.js

```typescript
import Decimal from 'decimal.js'

const preco = new Decimal('19.99')
const quantidade = new Decimal('3')
const total = preco.times(quantidade) // 59.97
```

### 2. Centavos (Inteiros)

```typescript
// 100,32 R$ = 10032 centavos
const valorCentavos = 10032
const valorReais = valorCentavos / 100
```

### 3. Banco de Dados

```sql
-- NUMERIC com precisao fixa
valor NUMERIC(15, 2) NOT NULL

-- OU bigint em centavos
valor_centavos BIGINT NOT NULL
```

## Exemplo Completo

```typescript
class CalculadoraFinanceira {
  calcularTotal(itens: Array<{ preco: string, quantidade: number }>): Decimal {
    return itens.reduce((total, item) => {
      const preco = new Decimal(item.preco)
      const subtotal = preco.times(item.quantidade)
      return total.plus(subtotal)
    }, new Decimal('0'))
  }

  aplicarDesconto(total: Decimal, percentual: number): Decimal {
    const desconto = total.times(percentual).dividedBy(100)
    return total.minus(desconto)
  }

  formatarBRL(valor: Decimal): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor.toNumber())
  }
}
```

## Referencia

- PROJECT_STANDARDS.md: "Representacao de Valores Monetarios"
- patterns/decimal-money.md
