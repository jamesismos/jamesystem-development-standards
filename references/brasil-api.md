# Manual de Integração - BrasilAPI

O BrasilAPI é um serviço gratuito que disponibiliza endpoints simplificados para o consumo de dados de interesse público brasileiro, sem necessidade de autenticação, chaves de acesso ou limites rígidos de requisições.

## 1. Instalação e Configuração

### Node.js (via pacote npm)
Embora você possa fazer requisições HTTP diretas usando `fetch` ou `axios`, existe uma biblioteca oficial e comunitária para facilitar a DX:

```bash
npm install brasilapi
```

### Exemplo de uso em JS:
```javascript
const { cep, ddd } = require('brasilapi');

// Consultar um CEP
cep('01001000')
  .then(console.log)
  .catch(console.error);
```

---

## 2. Endpoints e Parâmetros

### CEP (Busca de Endereço)
Retorna os dados cadastrais de um CEP específico.

- **Endpoint (v2 - Recomendado com geolocalização)**: `GET https://brasilapi.com.br/api/cep/v2/{cep}`
- **Endpoint (v1)**: `GET https://brasilapi.com.br/api/cep/v1/{cep}`
- **Exemplo de Retorno (v2)**:
```json
{
  "cep": "01001000",
  "state": "SP",
  "city": "São Paulo",
  "neighborhood": "Sé",
  "street": "Praça da Sé",
  "service": "opencep",
  "location": {
    "type": "Point",
    "coordinates": {
      "longitude": "-46.6372562",
      "latitude": "-23.5502444"
    }
  }
}
```

---

### Feriados Nacionais
Calcula e retorna todos os feriados nacionais de um determinado ano.

- **Endpoint**: `GET https://brasilapi.com.br/api/feriados/v1/{ano}`
- **Exemplo de Retorno**:
```json
[
  {
    "date": "2026-01-01",
    "name": "Confraternização Universal",
    "type": "national"
  }
]
```

---

### Taxas e Índices Financeiros
Traz as taxas de juros e índices inflacionários oficiais do Brasil.

- **Endpoint**: `GET https://brasilapi.com.br/api/taxas/v1`
- **Exemplo de Retorno**:
```json
[
  {
    "nome": "Selic",
    "valor": 10.5
  },
  {
    "nome": "CDI",
    "valor": 10.4
  }
]
```

---

### Banks (Bancos)
Retorna informações sobre o sistema de compensação dos bancos ativos.

- **Endpoint**: `GET https://brasilapi.com.br/api/banks/v1`
- **Consulta Individual**: `GET https://brasilapi.com.br/api/banks/v1/{code}`

---

### DDD (Discagem Direta a Distância)
Retorna o estado correspondente e a lista de municípios que utilizam o DDD.

- **Endpoint**: `GET https://brasilapi.com.br/api/ddd/v1/{ddd}`

---

### PIX (Participantes)
Retorna a lista completa de bancos, cooperativas e fintechs participantes do ecossistema PIX (SPI).

- **Endpoint**: `GET https://brasilapi.com.br/api/pix/v1/participants`

---

### Registro.br (Consulta de Domínio)
Executa uma busca WHOIS sobre o status e a disponibilidade de domínios com a extensão `.br`.

- **Endpoint**: `GET https://brasilapi.com.br/api/registrobr/v1/{dominio}`

---

### NCM (Nomenclatura Comum do Mercosul)
Lista e detalha códigos NCM essenciais para classificação fiscal de mercadorias no ERPCONTROLL.

- **Endpoint**: `GET https://brasilapi.com.br/api/ncm/v1`
- **Consulta por Código**: `GET https://brasilapi.com.br/api/ncm/v1/{codigo}`

---

### IBGE (Dados de Localidade)
Disponibiliza listagem de UFs (Estados) e Municípios.

- **UFs**: `GET https://brasilapi.com.br/api/ibge/uf/v1`
- **Municípios por UF**: `GET https://brasilapi.com.br/api/ibge/municipios/v1/{uf}?providers=dados-abertos-br,gov,wikipedia`
