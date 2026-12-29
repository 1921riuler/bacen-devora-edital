# 3. Engenharia, integração e processamento de dados (8 questões)

## ETL e ELT
- **ETL** transforma antes de carregar; **ELT** carrega bruto e transforma no destino (nuvem, dbt).
- **Staging** isola a origem. **Reconciliação**: conferir contagens e somas entre origem e destino.
- **CDC**: por log (baixo impacto, captura deletes), trigger (onera a origem), timestamp (perde deletes), comparação (cara).
- Carga total × incremental; *watermark* guarda até onde se leu.

## Orquestração (Airflow)
- **DAG**: grafo acíclico de tarefas. Operator (modelo), task, task instance, sensor (espera condição), hook (conexão).
- Scheduler agenda, executor define onde roda, worker executa, metadata DB guarda estado.
- **XCom** troca pequenos valores. `catchup` preenche intervalos passados; *backfill* reprocessa.
- A execução de um intervalo dispara **ao fim** dele.

## Integração
- REST: recursos, verbos HTTP, sem estado.
- **Fila**: cada mensagem é consumida por um consumidor. **Publish/subscribe**: cada assinante recebe cópia.
- Entrega: *at most once* (pode perder), *at least once* (pode duplicar), *exactly once*.

### Kafka
- Tópico → **partições** (log imutável) → offset. **Ordem garantida só dentro da partição**; mesma chave vai à mesma partição.
- **Consumer group**: cada partição vai a um só consumidor do grupo; consumidores além do número de partições ficam ociosos.
- Replicação com líder e seguidores (ISR). `acks=all` é o mais durável. Retenção por tempo/tamanho, independe de leitura.

## Formatos
| Formato | Característica |
|---|---|
| CSV | texto, sem tipos nem esquema |
| JSON | semiestruturado, aninhado |
| XML | marcação, validável por XSD |
| Parquet | **colunar**, comprimido, com esquema; lê só as colunas necessárias |
| Avro | por linha, esquema junto; bom para streaming |

## Lote, tempo real e streaming
- Janelas: **tumbling** (fixa, sem sobreposição), **sliding/hopping** (sobrepostas), **session** (por inatividade).
- *Event time* × *processing time*; **watermark** define até quando aceitar atrasados.
- Lambda (camada batch + speed) × Kappa (só streaming).

## Big Data e Spark
- 3 Vs: volume, variedade, velocidade.
- **Driver** coordena; **executors** processam; job → stages (cortados a cada **shuffle**) → tasks (uma por partição).
- **RDD** (baixo nível, imutável, tolerante a falha por linhagem) → **DataFrame** (esquema, otimizado por **Catalyst** e Tungsten) → Spark SQL.
- **Avaliação preguiçosa**: transformações só executam numa **ação** (`count`, `collect`, `write`, `show`).
- *Narrow* (`map`, `filter`) sem shuffle; *wide* (`groupBy`, `join`, `distinct`) com shuffle.
- `repartition` (faz shuffle, aumenta ou reduz) × `coalesce` (reduz sem shuffle completo).
- `cache`/`persist` para reuso. **Broadcast join** para tabela pequena. *Data skew*: salting, AQE. `collect` grande estoura o driver.

## Hadoop
- **HDFS**: NameNode (metadados), DataNode (blocos de 128 MB, réplica 3).
- **MapReduce**: map → shuffle/sort → reduce; grava em disco entre etapas (Spark usa memória).
- **YARN**: recursos (ResourceManager, NodeManager). **Hive**: SQL sobre HDFS, com *metastore*.

## Operação
- Três pilares de observabilidade: **logs, métricas, rastros**; alertas sobre SLI/SLO. Em dados: frescor, volume, esquema, distribuição, linhagem.
- **Idempotência**: repetir não muda o resultado (MERGE, sobrescrever partição). Base para retentativa segura. *Dead letter queue* guarda o que falhou.
- Escala vertical × horizontal; disponibilidade (99,9% ≈ 8,8 h/ano fora); resiliência.
- **DataOps**: automação, versionamento, testes e monitoramento contínuos.

## Nuvem
- **IaaS** (VM), **PaaS** (plataforma), **SaaS** (software pronto). Implantação: pública, privada, híbrida, comunitária (NIST).
- NIST: autosserviço, amplo acesso, pool de recursos, elasticidade rápida, serviço medido.
- **Serverless**: sem gerir servidor, paga pelo uso; há *cold start*.
- Armazenamento: objeto, bloco, arquivo. Camadas quente/fria.
- Responsabilidade compartilhada: provedor cuida **da** nuvem; cliente, do que põe **na** nuvem (dados e acessos sempre são do cliente).
- CapEx → OpEx (FinOps); portabilidade e risco de *lock-in*.

**Aprofundar:** docs de Spark, Kafka e Airflow; Reis e Housley, *Fundamentals of Data Engineering*.

## Complementos do edital
- **Validação e enriquecimento:** conferir esquema e regras na entrada; enriquecer juntando fontes de referência.
- **Agendamento:** por tempo (cron) ou por evento; dependências definem a ordem no DAG.
- **Serviços gerenciados:** DW (BigQuery, Redshift, Synapse), Spark (Databricks, EMR, Dataproc), streaming (Kinesis, Event Hubs, Pub/Sub).
- **Custos, continuidade, conformidade:** pagar por uso com orçamento e etiquetas; multi-zona e multirregião; residência de dados e portabilidade (formatos abertos).
