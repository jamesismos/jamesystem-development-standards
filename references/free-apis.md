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

## Financeiras (Brasil)

### Open Finance Brasil (BCB)
**URL**: https://www.bcb.gov.br/estabilidadefinanceira/openfinance
**Uso**: Dados financeiros regulados: contas, cartao de credito, operacoes de credito, cambio, investimentos, seguros, previdencia
**Regulador**: Banco Central do Brasil
**Acesso**: APIs expostas por instituicoes financeiras (bancos, fintechs). Requer consentimento do cliente.
**Padrao**: APIs REST com OpenAPI, OAuth 2.0 + FAPI, JWT

**Licao**: Regulacao pode criar infraestrutura de dados aberta por design. Open Finance Brasil e o maior ecossistema de dados financeiros abertos do mundo.

**Quando usar**: Produtos financeiros, contabilidade, ERP, fintechs, gestao de patrimonio.

**Exemplo JAMESYSTEM**: ERPCONTROLL pode integrar extratos bancarios, conciliacao automatica, analise de fluxo de caixa via Open Finance.

**APIs disponiveis (fase 4)**:
- Dados do cliente (PF/PJ)
- Contas (saldo, transacoes, limites)
- Cartao de credito (fatura, limites, transacoes)
- Operacoes de credito (emprestimos, financiamentos)
- Cambio (operacoes, posicoes)
- Investimentos (renda fixa, variavel, fundos)
- Seguros (apolices, sinistros, premios)
- Previdencia (planos, contribuicoes, resgates)

**Documentacao**: https://openfinancebrasil.org.br/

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

### OpenAI Free Data-Sharing Tier (Hidden Tier)
**URL**: https://platform.openai.com
**Uso**: Acesso gratuito diário à API oficial da OpenAI mediante ativação de compartilhamento de dados.
- **gpt-5.5 / Modelos avançados**: ~250.000 tokens grátis/dia (contas selecionadas/avançadas até 10M/dia).
- **Modelos Mini (ex: gpt-4o-mini)**: ~2.500.000 tokens grátis/dia.
**Ativação**: `platform.openai.com` -> Perfil (canto inferior esquerdo) -> Profile Settings -> Data Controls -> Tab "Sharing" -> Ativar "share inputs and outputs with OpenAI" -> Selecionar "enabled for all projects". A ativação é confirmada pelo banner verde *"You are eligible for free daily usage"*.
**Licenca/Termos**: Proprietária. Os dados fornecidos e gerados nos fluxos de API **serão usados para treinar os modelos da OpenAI**.

**Licao**: Limites gratuitos robustos podem viabilizar MVPs e ferramentas auxiliares internas a custo zero, mas o preço é pago com a perda de privacidade dos dados.

**Quando usar**: 
- Testes rápidos e sandbox de agentes.
- Ferramentas utilitárias que lidam estritamente com dados públicos ou fictícios de teste.
- Geração de assets de design e mockups que não contêm dados proprietários ou propriedade intelectual.

**Quando NÃO usar**:
- Produção de aplicações ERP (como ERPCONTROLL) que tratam dados financeiros ou dados pessoais (LGPD).
- Processamento de código privado ou especificações de governança proprietárias.

---


---

### CallMeBot
**URL**: https://callmebot.com/blog/free-api-whatsapp-messages/
**Uso**: Envio gratuito de mensagens e alertas de WhatsApp para o próprio telefone do desenvolvedor.
**Acesso**: Registro rápido em 2 minutos enviando uma mensagem no WhatsApp.
**Compatibilidade**: Suporte a estilos de formatação (negrito com `*`, itálico com `_`, riscado com `~`) e links urlencoded.
Custo: 🟢 Free

**Lição**: Notificações pessoais robustas não precisam de infraestruturas caras ou processos complexos de aprovação de templates da Meta (WhatsApp Business API) se o objetivo for monitorar deploys, relatórios do ERP ou falhas internas diretamente no celular do mantenedor.

**Quando usar**: 
- Alertas de deploys, builds e falhas de CI/CD.
- Notificações de novos cadastros de waitlist em MVPs pessoais da JAMESYSTEM.
- Logs críticos e monitoramento de indisponibilidade de servidores (uptime alerts).

**Manual / Como usar**:
1. **Ativação e Obtenção da API Key**:
   - Adicione o número oficial do CallMeBot nos seus contatos do celular: **`+34 694 242 562`**.
   - Envie uma mensagem de WhatsApp contendo: `I allow callmebot to send me messages`.
   - O bot responderá com a sua **API Key** pessoal e o formato de requisição.
2. **Envio via requisição HTTP GET**:
   Para enviar uma notificação formatada para o seu celular, faça uma requisição urlencoded:
   ```bash
   curl -X GET "https://api.callmebot.com/whatsapp.php?phone=[seu_numero_ddi_ddd_telefone]&text=*Alerta+JAMESYSTEM*:+Falha+na+conexao+com+o+banco+no+ERPCONTROLL.&apikey=[sua_api_key]"
   ```
   *Nota: O número de telefone deve incluir o código internacional do país (ex: `55` para Brasil).*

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

## Catalogos de APIs

### public-apis (GitHub)
**URL**: https://github.com/public-apis/public-apis
**Stars**: 300k+ no GitHub
**Uso**: Lista curada de APIs publicas gratuitas para desenvolvimento. Categorizado por dominio (Animais, Livros, Blockchain, Clima, etc.).
**Licenca**: MIT

**Licao**: Catalogos curados pela comunidade sao mais confiaveis que listas geradas por marketing. O public-apis e o padrao de facto para descoberta de APIs.

**Quando usar**: Descoberta de APIs para novos projetos, benchmarking de alternativas.

**Nota**: Nem toda API listada e realmente gratuita ou tem uso comercial. Sempre verificar os termos.

---

### Free APIs
**URL**: https://free-apis.github.io/
**Uso**: Interface web para buscar APIs gratuitas. Categorizado, com tags, documentacao e exemplos.
**Licenca**: Open source

**Licao**: Interfaces de descoberta reduzem o tempo de pesquisa. Uma API inutilizada e uma API desconhecida.

**Quando usar**: Descoberta rapida, prototipacao, validacao de ideias.

---

## Referencias

- Fonte original: https://blog.dsacademy.com.br/5-apis-gratuitas-para-extracao-de-dados-em-tempo-real/
- Lista extensa: https://rapidapi.com/collection/list-of-free-apis
- Reddit r/vibecoding: https://www.reddit.com/r/vibecoding/comments/1r1k2yq/free_api_to_store_your_waitlist_signups_for_your/
- Open Finance Brasil: https://www.bcb.gov.br/estabilidadefinanceira/openfinance
- public-apis: https://github.com/public-apis/public-apis
- Free APIs: https://free-apis.github.io/
