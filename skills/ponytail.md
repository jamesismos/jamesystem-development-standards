# Ponytail

## Quando Usar

- Antes de escrever qualquer codigo
- Antes de instalar qualquer dependencia
- Durante code review

## Criterio de Uso

**Usar quando:**
- Decidir se implementar funcionalidade
- Avaliar nova dependencia
- Revisar codigo existente

**Nao usar quando:**
- Complexidade justificada pelo problema
- Performance exige solucao especializada

## Escada de Decisao

### 1. YAGNI (Necessidade Real)

Isso precisa mesmo existir para resolver a dor atual?

### 2. Biblioteca Padrao (Stdlib)

A biblioteca nativa da linguagem ja faz isso?

### 3. Plataforma Nativa

O navegador ou sistema operacional ja possui isso nativo?

### 4. Dependencia Ja Instalada

O projeto ja possui alguma biblioteca instalada que resolva isso?

### 5. Solucoes de Uma Linha

Se puder ser resolvido de forma limpa em uma unica linha funcional, escreva-a.

### 6. Codigo Minimo Viavel

Somente quando todas as opcoes anteriores falharem, escreva a menor quantidade possivel de codigo funcional.

## Documentacao

Sempre que um atalho de simplicidade for adotado:

```typescript
// ponytail: o browser ja possui datepicker nativo
<input type="date" />
```

## Revisao Periodica

Execute revisoes de superdimensionamento para identificar:
- Codigo redundante
- Dependencias desnecessarias
- Abstracoes prematuras

## Exemplos

```typescript
// ERRADO: funcao customizada
function formatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

// CORRETO: Intl nativo
const formatDate = (date: Date) => new Intl.DateTimeFormat('pt-BR').format(date)
```

## Referencia

- PROJECT_STANDARDS.md: "Desenvolvimento Minimalista e Antissuperdimensionamento"
- patterns/ponytail-minimalism.md
