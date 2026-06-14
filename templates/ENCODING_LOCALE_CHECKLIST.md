# Checklist Obrigatorio: UTF-8 e PT-BR

Este checklist deve ser aplicado em **todos** os projetos web, mobile, desktop e APIs da JAMESYSTEM. Sites quebram quando isso e ignorado.

## HTML / Front-end

- [ ] `<meta charset="UTF-8">` como primeira meta tag no `<head>`
- [ ] `<html lang="pt-BR">` na tag raiz
- [ ] `<meta name="language" content="pt-BR">`
- [ ] Fonte web que suporte acentos (evitar fontes incompletas)
- [ ] Teste visual: acentos aparecem corretamente (ca, o, a, e, i, u, cedilha)

## HTTP Headers

- [ ] `Content-Type: text/html; charset=utf-8`
- [ ] `Content-Type: application/json; charset=utf-8` para APIs
- [ ] `.htaccess` ou config de servidor forca UTF-8 quando aplicavel

## Banco de Dados

- [ ] Charset: `utf8mb4` (MySQL/MariaDB) ou equivalente
- [ ] Collation: `utf8mb4_unicode_ci` ou `utf8mb4_0900_ai_ci`
- [ ] Conexao do cliente configurada para UTF-8
- [ ] Colunas de texto verificadas para utf8mb4

## Arquivos de Codigo

- [ ] Todos os arquivos `.html`, `.js`, `.ts`, `.css`, `.json`, `.md` salvos em UTF-8 sem BOM
- [ ] `.editorconfig` com `charset = utf-8`
- [ ] ESLint/Prettier configurados para UTF-8

## Locale e Formatacao (PT-BR)

- [ ] Datas: `DD/MM/YYYY` ou `DD/MM/YYYY HH:mm`
- [ ] Numeros decimais: `,` (ex: `1.234,56`)
- [ ] Separador de milhar: `.` (ex: `1.234`)
- [ ] Moeda: `R$ 1.234,56`
- [ ] Hora: 24h (`14:30`)
- [ ] Texto do produto em portugues por padrao
- [ ] SEO: `hreflang="pt-br"` quando houver versao alternativa
- [ ] Comentários de código, documentações, commits e saídas de IA: 100% em PT-BR (Regra de Ouro - criador de MG, mantenedores brasileiros)


## APIs e Back-end

- [ ] Resposta JSON com caracteres Unicode preservados (nao escapados como `\u00e7`)
- [ ] Headers CORS incluem charset quando necessario
- [ ] Logs e arquivos de configuracao em UTF-8

## Testes de Validacao

Antes de deploy, execute:

1. Abra o site e procure por `` ou caracteres estranhos
2. Inspecione o HTML: `document.characterSet` deve retornar `"UTF-8"`
3. Verifique o header de resposta: deve conter `charset=utf-8`
4. Teste com texto real: "Correcao, cooperacao, hifen, usuario, moca, botao, valido"
5. Verifique datas e precos em telas de listagem e detalhe

## O que NUNCA fazer

- Nunca usar `ISO-8859-1`, `Latin-1`, `Windows-1252`
- Nunca confiar no charset padrao do servidor/banco
- Nunca salvar arquivos com encoding "Automatico" no editor
- Nunca usar `escape()`, `unescape()` ou `encodeURI()` sem entender encoding
- Nunca assumir que `utf8` (sem mb4) do MySQL e suficiente para emojis

## Anti-Patterns Comuns

| Problema | Causa provavel |
| --- | --- |
| `Caa` em vez de `Caca` | Banco em latin1, app em utf-8 |
| `R$ 1234.50` em vez de `R$ 1.234,50` | Locale nao configurado, usando en-US |
| Emojis quebram em comentarios | `utf8` em vez de `utf8mb4` no MySQL |
| Acentos OK no banco, quebrados no site | Header HTTP sem charset |
| Acentos OK local, quebrados no deploy | Arquivo salvo em ANSI/Windows-1252 |

## Verificacao Rapida (PowerShell)

```powershell
# Verificar encoding de um arquivo
[System.Text.Encoding]::Default.EncodingName
Get-Content arquivo.html -Encoding Byte | Select-Object -First 3
# BOM UTF-8: 239 187 191
# Sem BOM UTF-8: primeiro byte e o primeiro caractere do arquivo
```

## Commit

Nenhum projeto da JAMESYSTEM e considerado pronto para deploy sem este checklist validado.
