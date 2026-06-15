# Design System

## Quando Usar

- Produtos com multiplos componentes
- Necessidade de consistencia visual
- Times com multiplos desenvolvedores

## Criterio de Uso

**Usar quando:**
- 3+ paginas/telas no produto
- Componentes reutilizaveis necessarios
- Identidade visual propria requerida

**Nao usar quando:**
- MVP de validacao (1-2 telas)
- Prototipo descartavel

## Principios

### 1. Anti-Vibe Design

Autenticidade antes de tendencia. Evitar templates genericos.

### 2. Regra do Logo

Se remover o logo, o usuario ainda reconhece o produto?

### 3. Linguagem Direta

Proibido eufemismos corporativos.

## Estrutura

### 1. Design Tokens

```typescript
// tokens/colors.ts
export const colors = {
  primary: '#FF6B35',
  secondary: '#004E89',
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    900: '#171717'
  },
  semantic: {
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B'
  }
}

// tokens/typography.ts
export const typography = {
  fontFamily: {
    sans: 'Inter, system-ui, sans-serif',
    mono: 'JetBrains Mono, monospace'
  },
  fontSize: {
    xs: '11px',
    sm: '12px',
    base: '14px',
    lg: '16px'
  },
  fontWeight: {
    regular: 400,
    semibold: 600,
    bold: 700
  }
}

// tokens/spacing.ts
export const spacing = {
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  6: '24px',
  8: '32px'
}
```

### 2. Componentes Base

```typescript
// components/Button.tsx
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost'
  size: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export function Button({ variant, size, children }: ButtonProps) {
  return (
    <button className={`btn btn-${variant} btn-${size}`}>
      {children}
    </button>
  )
}
```

### 3. Documentacao

Cada componente deve ter:
- Nome claro
- Props documentadas
- Exemplos de uso
- Estados (default, hover, disabled, error)
- Acessibilidade (aria-labels, keyboard navigation)

## Checklist

- [ ] Design tokens definidos (cores, tipografia, espacamento)
- [ ] Componentes base implementados (Button, Input, Card)
- [ ] Estados documentados (default, hover, focus, disabled)
- [ ] Acessibilidade verificada (contraste, keyboard nav)
- [ ] Responsividade testada (mobile, tablet, desktop)
- [ ] Identidade propria (teste do logo)

## Referencia

- PROJECT_STANDARDS.md: "Identidade Visual e Anti-Vibe Design"
- patterns/anti-vibe-design.md
- templates/DESIGN_PRINCIPLES.md
