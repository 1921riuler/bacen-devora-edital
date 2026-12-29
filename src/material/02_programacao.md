# 2. Programação e engenharia de software aplicada a dados (6 questões)

## Algoritmos
| Complexidade | Exemplo |
|---|---|
| O(1) | acesso a dicionário (médio) |
| O(log n) | busca binária (exige ordenação) |
| O(n) | busca linear |
| O(n log n) | merge sort, quicksort (médio) |
| O(n²) | bubble, insertion, selection; quicksort no pior caso |

- Pilha (LIFO), fila (FIFO), lista ligada, árvore, grafo (BFS usa fila, DFS usa pilha), heap.
- **Hash**: função leva chave a um balde; colisões por encadeamento ou endereçamento aberto.
- Estabilidade: merge sort é estável; quicksort e heapsort não.

## Paradigmas
- OO: encapsulamento, herança, polimorfismo, abstração.
- Funcional: funções puras, imutabilidade, funções de ordem superior (`map`, `filter`, `reduce`), sem efeitos colaterais.

## Python
- Mutáveis: list, dict, set. Imutáveis: tuple, str, int, frozenset. Argumento padrão mutável (`def f(x=[])`) é compartilhado entre chamadas.
- `is` (identidade) × `==` (valor). Geradores (`yield`) são preguiçosos.
- Exceções: `try / except / else / finally` (`else` roda se não houve erro).
- **NumPy**: arrays homogêneos, vetorização, *broadcasting* (dimensões compatíveis: iguais ou 1). Fatia é *view*.
- **pandas**: `loc` (rótulo) × `iloc` (posição); `merge` (how=inner/left/right/outer), `concat`, `groupby` (split-apply-combine), `agg` × `transform` (transform mantém o tamanho), `pivot_table`, `melt`, `isna`, `fillna`, `drop_duplicates`.
- **SciPy** (testes, distribuições), **statsmodels** (inferência, resumo com erros-padrão; lembre de `add_constant`), **scikit-learn** (`fit`/`transform`/`predict`, `Pipeline` evita vazamento).
- APIs: GET (seguro, idempotente), PUT e DELETE (idempotentes), POST (não). 2xx sucesso, 4xx erro do cliente (401 sem autenticação, 403 proibido, 404, 429 limite), 5xx servidor. Retentativa com *backoff* exponencial.

## R
- Vetor é a unidade básica; índice começa em **1**; índice negativo **exclui**. `<-` atribui. `NA` (ausente) × `NULL` (vazio).
- Estruturas: vector, factor (categórico), list (heterogênea), matrix, data.frame / tibble.
- Pipe `%>%` (magrittr) ou `|>` (nativo).

| Pacote | Faz |
|---|---|
| dplyr | `filter` (linhas), `select` (colunas), `mutate`, `summarise`, `group_by`, `arrange`, `left_join` |
| tidyr | `pivot_longer`, `pivot_wider`, `separate` |
| readr / purrr | leitura de arquivos / `map` funcional |
| data.table | `DT[i, j, by]`; `:=` altera por referência |
| ggplot2 | gramática: dados + `aes` + `geom_` somados com `+` |
| Shiny | app web reativo: `ui` e `server` |
| caret, tidymodels, mlr3 | frameworks de ML |
| forecast | `auto.arima`, `ets` |
| survival | `Surv()`, `survfit` (Kaplan-Meier), `coxph` |

Tratamento de erro: `tryCatch(expr, error = function(e) ..., finally = ...)`.

## Git
- Áreas: working directory → staging (`add`) → repositório local (`commit`) → remoto (`push`). `pull` = `fetch` + `merge`.
- **merge** preserva a história (commit de merge); **rebase** reescreve e lineariza (evite em branch compartilhada).
- `revert` cria commit que desfaz (seguro em público); `reset` move a ponteira (`--soft` mantém staging, `--mixed` mantém arquivos, `--hard` descarta).
- Conflito: mesmo trecho alterado nos dois lados; editar, `add`, concluir. PR + code review antes do merge.

## Testes e entrega
- **Unitário** (função isolada), **integração** (componentes juntos), **regressão** (o que funcionava continua), **qualidade de dados** (esquema, nulos, unicidade, faixas).
- Ambientes virtuais (`venv`, `renv`) e versões fixadas garantem reprodutibilidade; semente aleatória também. Notebook executado fora de ordem é risco.
- **CI**: integrar e testar a cada mudança. **Entrega contínua**: pronto para publicar, com aprovação. **Implantação contínua**: publica sozinho.
- **Docker**: imagem (modelo imutável) × contêiner (instância); compartilha o kernel do host, ao contrário da VM.
- **Kubernetes**: pod (menor unidade), deployment (réplicas e atualização gradual), service (endereço estável), configMap/secret, volume, autoscaling.

**Aprofundar:** *R for Data Science* (r4ds.hadley.nz); *Pro Git* (git-scm.com/book).

## Complementos do edital
- **Módulos e pacotes:** módulo é um `.py`; pacote é uma pasta de módulos; `if __name__ == "__main__"`.
- **Arquivos:** `with open(...)` fecha sozinho; `pd.read_csv/read_excel/read_parquet`, `to_parquet`. Em R: `read_csv`, `write_csv`, `readRDS/saveRDS`.
- **Depuração e otimização:** `pdb`/`breakpoint()`, `logging`, `browser()` em R; medir antes de otimizar (`cProfile`, `timeit`, `profvis`); vetorizar em vez de laço.
- **Automação:** agendador (cron), scripts parametrizados. **Code review:** foco em correção, legibilidade e testes. Documentação: README, docstrings, comentários do porquê.
