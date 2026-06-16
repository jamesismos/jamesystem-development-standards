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
