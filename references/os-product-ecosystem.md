# OS Product Ecosystem

> Pattern identificado e validado no desenvolvimento do site institucional JAMESYSTEM (https://github.com/jamesismos/jamesystem)

## Problema

Sites de software houses frequentemente parecem portfolios institucionais tradicionais, mesmo quando vendem produtos digitais. O visitante nao percebe que esta diante de um ecossistema de software, mas sim de uma empresa de servicos.

## Solucao

Apresentar cada produto como uma **janela de aplicativo** dentro de um "sistema operacional" da marca. Isso comunica visualmente ecossistema, plataforma e produtos conectados antes de qualquer texto.

## Estrutura

### Hero
- Nome da marca em fonte display (Orbitron)
- Gradiente brand-text (#0A84FF -> #00C2FF)
- Subtitulo curto de valor
- CTA para o grid de produtos

### Produtos (Grid com Janelas)

Os produtos sao categorizados por maturidade e publico em 4 secoes:

| Secao | Conteudo | Exemplo |
|---|---|---|
| Produtos Empresariais | Sistemas de gestao | ERP CONTROLL, PONTO FACIL, VIGIA DE POSTO |
| Aplicativos | Apps pontuais | VAI COMIGO |
| Laboratorio | Inovacao e P&D | ONZEVIDAS FC, SKILLS V1 |
| Em Planejamento | Proximos lancamentos | CONTROLL MARKET, CONTROLL OFICINA |

### Window Card (Componente)

Cada produto e uma janela com:

```
[os buttons (red/yellow/green)] NOME DO APP    [badge: open source / dominio]
[svg mockup do dashboard]
[icon] NOME
       tagline
  • feature 1
  • feature 2
  • feature 3
[STATUS]                              [Abrir / Em breve]
```

Regras de comportamento:
- **Produto ativo** (href real): card inteiro e um link <a> que abre o sistema em nova aba. Mostra dominio no canto superior direito e "Abrir" no footer.
- **Produto futuro** (href #): card estatico sem link. Mostra "Em breve" no footer.
- **Open source**: badge GitHub na title bar com link para o repositorio.

### Status do Sistema

Secao de metricas ao final da pagina, estilo OS:

```
Status do Sistema
[8] Produtos  [4] Ativos  [2] Em Desenvolvimento  [2] Em Planejamento
```

### Roadmap Publico

Lista de produtos ordenados por maturidade (Producao -> Beta -> MVP -> Em Desenvolvimento -> Planejamento -> Ideacao). Gera confianca ao mostrar transparencia sobre o estado real de cada produto.

## Paleta

```
Fundo:         #050816
Fundo card:    #0A1024
Borda:         #1E293B
Corporativo:   #0B3D91
Sistema:       #0A84FF
Eletrico:      #00C2FF
Texto:         #F8FAFC
Texto sec:     #94A3B8
Texto muted:   #64748B
```

Gradiente oficial: `linear-gradient(135deg, #0B3D91 0%, #0A84FF 50%, #00C2FF 100%)`

### Cores por produto

| Produto | Cor |
|---|---|
| ERP CONTROLL | Azul #0B3D91 |
| PONTO FACIL | Verde #059669 |
| VIGIA DE POSTO | Laranja #D97706 |
| VAI COMIGO | Roxo #7C3AED |
| CONTROLL MARKET | Vermelho #DC2626 |
| CONTROLL OFICINA | Slate #475569 |

## Glassmorphism Corporativo

Diferente de neon/cyberpunk, o glassmorphism JAMESYSTEM usa:

```css
.glass {
  background: linear-gradient(135deg,
    rgba(10, 16, 36, 0.75) 0%,
    rgba(11, 61, 145, 0.15) 100%);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(30, 41, 59, 0.6);
}
```

Sem scan lines, sem neon exagerado, sem glow roxo. O tom e profissional e tecnologico.

## Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Lucide React (icones)
- Orbitron (fonte display) + Inter (interface) + JetBrains Mono (codigo)

## Aplicabilidade

Usar em landing pages de software houses com multiplos produtos, especialmente quando o objetivo e comunicar ecossistema e plataforma, em vez de portfolio de servicos.

## Referencia

Repositorio: https://github.com/jamesismos/jamesystem
