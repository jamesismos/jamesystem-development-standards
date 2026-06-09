# APIs Gratuitas para Desenvolvimento

Este documento cataloga APIs gratuitas e publicas uteis para produtos JAMESYSTEM.

## Principio

> Antes de construir um servico, verifique se uma API gratuita ja resolve o problema.

## Fluxo de Uso

1. Identificar necessidade de dados/funcionalidade externa
2. Consultar este documento por categoria
3. Verificar termos de uso e limites de rate
4. Implementar com fallback (cache, mock, alternativa)
5. Documentar a dependencia no PRODUCT_MEMORY

---

## Dados Abertos

### OpenStreetMap (Nominatim)
**URL**: https://www.openstreetmap.org / https://nominatim.openstreetmap.org
**Uso**: Geocodificacao, mapas, dados geoespaciais
**Licenca**: ODbL (Open Database License)
**Limites**: 1 request/segundo (politica de uso justo)

**Licao**: Dados abertos + comunidade = infraestrutura global gratuita.

**Quando usar**: Enderecos, rotas, mapas em apps. Alternativa paga: Google Maps API.

**Exemplo JAMESYSTEM**: ERPCONTROLL pode usar para localizacao de clientes sem custo.

---

### NASA API
**URL**: https://api.nasa.gov
**Uso**: Dados espaciais, imagens astronomicas (APOD), clima Marte
**Licenca**: Dominio publico (imagens) / uso educacional
**Limites**: 1000 requests/hora com API key

**Licao**: Instituicoes publicas podem fornecer dados de alto valor sem custo.

**Quando usar**: Apps educacionais, visualizacao de dados, conteudo.

---

### Open Library API
**URL**: https://openlibrary.org/developers/api
**Uso**: Dados de livros, ISBN, autores, capas
**Licenca**: Dados abertos
**Limites**: Generoso (nao documentado rigidamente)

**Licao**: Padronizacao de dados (ISBN, Dewey) permite integracao universal.

**Quando usar**: Catalogos, bibliotecas, educacao.

---

## Clima

### OpenWeather API
**URL**: https://openweathermap.org/api
**Uso**: Clima atual, previsao 5 dias, poluicao do ar, UV
**Planos**: Free tier: 1000 calls/dia
**Licenca**: Requer atribuicao

**Licao**: Dados em tempo real com tier gratuito generoso permite MVP sem custo.

**Quando usar**: Apps de clima, logistica (condicoes de entrega), eventos ao ar livre.

**Exemplo JAMESYSTEM**: ERPCONTROLL pode alertar sobre condicoes climaticas para entregas.

---

### WeatherBit
**URL**: https://www.weatherbit.io/api
**Uso**: Clima, previsao historica, alertas meteorologicos
**Planos**: Free tier: 500 calls/dia

**Licao**: APIs especializadas com dados historicos sao valiosas para analise.

---

## Noticias

### News API
**URL**: https://newsapi.org
**Uso**: Noticias de 80+ fontes, busca, top headlines
**Planos**: Free tier: 100 requests/dia (desenvolvimento apenas)
**Licenca**: Requer atribuicao + linkback

**Licao**: Agregacao de conteudo de multiplas fontes via API unificada.

**Quando usar**: Dashboards, newsletters, apps de monitoramento.

---

### The Guardian API
**URL**: https://open-platform.theguardian.com
**Uso**: Artigos, tags, secoes, conteudo desde 1999
**Planos**: Free tier: 12 calls/segundo
**Licenca**: Requer atribuicao

**Licao**: Arquivos historicos via API permitem analise de tendencias de longo prazo.

---

## Utilitarias

### Unsplash API
**URL**: https://unsplash.com/developers
**Uso**: Imagens de alta qualidade, busca, colecoes
**Planos**: Free tier: 50 requests/hora
**Licenca**: Unsplash License (gratuito para uso comercial)

**Licao**: Imagens de qualidade profissional sem custo de licenciamento.

**Quando usar**: Backgrounds, thumbnails, conteudo visual em apps.

**Exemplo JAMESYSTEM**: Produtos JAMESYSTEM podem usar para imagens de landing pages.

---

### TimeZone API
**URL**: https://timezonedb.com/api
**Uso**: Conversao de fusos horarios, horario de verao
**Planos**: Free tier: 1 request/segundo

**Licao**: Problemas aparentemente simples (fuso horario) tem complexidade oculta (DST, zonas historicas).

**Quando usar**: Sistemas multi-regiao, agendamento, logs.

**Exemplo JAMESYSTEM**: ERPCONTROLL com clientes em multiplos estados.

---

### Dictionary API
**URL**: https://dictionaryapi.dev
**Uso**: Definicoes, pronuncias, etimologia, sinônimos
**Planos**: Gratuito, sem limites documentados
**Licenca**: MIT

**Licao**: APIs especializadas de dominio publico (dicionarios) sao confiaveis e estaveis.

**Quando usar**: Educacao, NLP, correcao ortografica.

---

## Esportes

### Football-Data.org
**URL**: https://www.football-data.org
**Uso**: Jogos, classificacoes, estatisticas de futebol europeu
**Planos**: Free tier: limitado

**Licao**: Dados estruturados de competicoes permitem criar dashboards e alertas.

**Quando usar**: Apps de esportes, pools, notificacoes.

---

## Inteligencia Artificial (Complementares)

### Hugging Face Inference API
**URL**: https://huggingface.co/docs/api-inference
**Uso**: Modelos de NLP, visao, audio, multimodal
**Planos**: Free tier: 30k input tokens/mes (Serverless)
**Licenca**: Varia por modelo

**Licao**: Modelos open-source via API eliminam necessidade de infraestrutura propria para IA.

**Quando usar**: Classificacao de texto, sentiment analysis, NER, summarization.

**Exemplo JAMESYSTEM**: ERPCONTROLL pode classificar sentimento de feedback de clientes.

---

## Matriz de Decisao

| Criterio | OpenWeather | News API | Unsplash | Hugging Face |
|----------|-------------|----------|----------|--------------|
| Free tier generoso | ★★★★★ | ★★★☆☆ | ★★★★☆ | ★★★★☆ |
| Uso comercial | Sim | Com restricoes | Sim | Ver licenca |
| Atribuicao obrigatoria | Sim | Sim | Sim | Sim |
| Fallback facil | Cache local | RSS manual | Placeholder | Ollama local |
| Complexidade de integracao | Baixa | Baixa | Baixa | Media |

---

## Regras de Ouro

1. **Sempre verifique os termos** - "Free" nem sempre significa "uso comercial"
2. **Implemente rate limiting** - Respeite os limites para nao ser bloqueado
3. **Tenha fallback** - Cache, mock, ou alternativa local
4. **Documente no PRODUCT_MEMORY** - Quando a API mudar, voce sabera onde ajustar
5. **Prefira dados abertos** - OpenStreetMap, NASA, Open Library nao tem rate limit agressivo

---

## Anti-Pattern

> "Vou usar a API gratuita e depois migro para a paga."

Erro: A migracao nunca acontece. Arquitete desde o inicio com:
- Interface abstrata (swap de provider)
- Cache agressivo
- Dados mockados para testes

---

## Referencias

- Fonte original: https://blog.dsacademy.com.br/5-apis-gratuitas-para-extracao-de-dados-em-tempo-real/
- Lista extensa: https://rapidapi.com/collection/list-of-free-apis
- Reddit r/vibecoding: https://www.reddit.com/r/vibecoding/comments/1r1k2yq/free_api_to_store_your_waitlist_signups_for_your/
