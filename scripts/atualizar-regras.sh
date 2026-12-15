#!/usr/bin/env bash
# atualizar-regras.sh — coloca (ou atualiza) o bloco de regras comuns no CLAUDE.md de cada projeto
# e os modelos de issue que faltarem. Não mexe no resto do CLAUDE.md (as regras próprias do projeto).
#   scripts/atualizar-regras.sh ~/Projetos/travessia ~/Projetos/vereda ...
set -euo pipefail
BASE="$(cd "$(dirname "$0")/.." && pwd)"
for p in "$@"; do
  [ -d "$p/.git" ] || { echo "pulei $p (não é repositório)"; continue; }
  python3 -I - "$BASE/templates/REGRAS_COMUNS.md" "$p/CLAUDE.md" <<'PY'
import re, sys, os
bloco = open(sys.argv[1]).read().strip() + "\n"
alvo = sys.argv[2]
s = open(alvo).read() if os.path.exists(alvo) else ""
padrao = re.compile(r"<!-- regras-comuns:inicio.*?<!-- regras-comuns:fim -->\n?", re.S)
if padrao.search(s):
    s = padrao.sub(lambda m: bloco, s)
else:
    linhas = s.splitlines(keepends=True)
    i = 0  # depois de "@AGENTS.md" e do título, se houver
    while i < len(linhas) and (linhas[i].startswith("@") or not linhas[i].strip()): i += 1
    if i < len(linhas) and linhas[i].startswith("# "): i += 1
    s = "".join(linhas[:i]) + ("\n" if i else "") + bloco + "\n" + "".join(linhas[i:]).lstrip("\n")
open(alvo, "w").write(s)
PY
  mkdir -p "$p/.github/ISSUE_TEMPLATE"
  for f in "$BASE"/templates/github/ISSUE_TEMPLATE/*; do [ -e "$p/.github/ISSUE_TEMPLATE/$(basename "$f")" ] || cp "$f" "$p/.github/ISSUE_TEMPLATE/"; done
  echo "ok $p"
done
