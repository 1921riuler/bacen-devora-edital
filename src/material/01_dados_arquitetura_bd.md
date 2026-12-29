# 1. Fundamentos, arquitetura, modelagem e bancos de dados (10 questões)

## Conceitos
- **Dado** (registro bruto) → **informação** (dado com contexto) → **conhecimento** (informação compreendida e aplicável) → **inteligência** (apoia decisão). **Evidência**: informação que sustenta ou refuta uma hipótese.
- Estruturado (esquema fixo), semiestruturado (JSON, XML: estrutura auto-descrita), não estruturado (texto, imagem, áudio).
- **Mestres**: entidades centrais (cliente, instituição). **Referência**: listas de códigos (moeda, UF, CNAE). **Transacionais**: eventos. **Analíticos**: derivados para análise.
- Ciclo: criação → aquisição → ingestão → armazenamento → processamento → uso → compartilhamento → retenção → descarte.

## Metadados
| Tipo | Exemplo |
|---|---|
| Técnico | tipo de coluna, esquema, índice |
| Operacional | hora da carga, linhas processadas, falhas |
| Negócio | definição do indicador, dono |

**Catálogo** (inventário pesquisável), **glossário** (termos de negócio), **dicionário** (campos técnicos), **linhagem** (caminho e transformações), **proveniência** (origem e autoria).

## Arquiteturas
- **Data warehouse**: integrado, orientado a assunto, não volátil, variante no tempo (Inmon). *Schema-on-write*.
- **Data mart**: recorte por área. Kimball: bottom-up, marts com dimensões conformadas. Inmon: top-down, DW corporativo em 3FN.
- **Data lake**: dado bruto, *schema-on-read*; sem governança vira *data swamp*.
- **Lakehouse**: lake + ACID, esquema e *time travel* (Delta, Iceberg, Hudi). Medalhão: bronze, silver, gold.
- **Data mesh**: 4 princípios — propriedade por domínio, dado como produto, plataforma self-service, governança federada computacional. É organizacional, não uma tecnologia.
- **OLTP**: muitas transações curtas, normalizado, linha. **OLAP**: consultas agregadas, desnormalizado, colunar.

## Modelagem
- Conceitual (entidades, sem tecnologia) → lógica (tabelas, chaves) → física (tipos, índices, partições).
- N:N vira tabela associativa. Integridade referencial: FK aponta para PK existente ou é nula.

### Normalização
| Forma | Exige |
|---|---|
| 1FN | atributos atômicos, sem grupos repetidos |
| 2FN | 1FN + nenhum atributo não chave depende de **parte** da chave composta |
| 3FN | 2FN + sem dependência **transitiva** entre não chaves |
| BCNF | todo determinante é chave candidata |
| 4FN / 5FN | sem dependências multivaloradas / de junção |

### Dimensional
- **Fato**: medidas e FKs; o **grão** se define primeiro. Medidas aditivas (venda), semiaditivas (saldo: não soma no tempo), não aditivas (razões).
- Tipos de fato: transacional, snapshot periódico, snapshot acumulativo, *factless*.
- **Estrela**: dimensões desnormalizadas. **Floco de neve**: dimensões normalizadas (menos redundância, mais joins).
- **SCD**: 0 mantém o original; 1 sobrescreve; 2 nova linha com vigência (histórico completo); 3 coluna "anterior" (histórico limitado); 4 tabela de histórico; 6 = 1+2+3.
- Surrogate key, dimensão conformada, degenerada (número da nota no fato), junk, role-playing (data do pedido e da entrega).

## Bancos
| NoSQL | Exemplo | Bom para |
|---|---|---|
| Documento | MongoDB | esquema flexível |
| Chave-valor | Redis (em memória) | cache, sessão |
| Colunar largo | Cassandra, HBase | escrita massiva |
| Grafo | Neo4j | relacionamentos, fraude |
| Série temporal | InfluxDB | métricas |

- **ACID**: atomicidade, consistência, isolamento, durabilidade. **BASE**: basicamente disponível, estado flexível, consistência eventual.
- **CAP**: sob partição de rede, escolhe-se consistência ou disponibilidade.

| Isolamento | Leitura suja | Não repetível | Fantasma |
|---|---|---|---|
| Read uncommitted | pode | pode | pode |
| Read committed | não | pode | pode |
| Repeatable read | não | não | pode |
| Serializable | não | não | não |

- Bloqueios compartilhado/exclusivo; **deadlock** se resolve abortando uma transação. Recuperação: log (WAL), *checkpoint*, undo/redo.
- Índices: B-tree (igualdade e faixa), hash (só igualdade), bitmap (baixa cardinalidade), clustered (ordena os dados; um por tabela). Índice acelera leitura e encarece escrita.
- Particionamento horizontal (linhas), vertical (colunas); sharding = horizontal entre servidores.

## SQL
- DDL: CREATE, ALTER, DROP, TRUNCATE. DML: INSERT, UPDATE, DELETE, MERGE. DQL: SELECT. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK.
- **Ordem lógica**: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT (inclui janelas) → DISTINCT → ORDER BY → LIMIT.
- `NULL = NULL` é desconhecido; use `IS NULL`. `COUNT(*)` conta linhas, `COUNT(col)` ignora nulos. `NOT IN` com nulo na subconsulta não retorna nada: prefira `NOT EXISTS`.
- Filtro da tabela da direita no WHERE transforma LEFT JOIN em INNER.
- `UNION` remove duplicados, `UNION ALL` não. `INTERSECT`, `EXCEPT`/`MINUS`.
- Janela: `ROW_NUMBER` (1,2,3,4), `RANK` (1,2,2,4), `DENSE_RANK` (1,2,2,3), `LAG`, `LEAD`, `SUM() OVER (PARTITION BY ... ORDER BY ...)`. Com ORDER BY e sem moldura, o padrão é `RANGE UNBOUNDED PRECEDING`: empates somam juntos.
- View (consulta armazenada), materializada (resultado armazenado), CTE (escopo de uma consulta; recursiva para hierarquias), procedure × function.
- Otimização: ler o plano (seq scan × index scan; nested loop, hash, merge join), evitar função sobre coluna indexada no filtro (não *sargável*), manter estatísticas, projetar só o necessário.

**Aprofundar:** documentação do PostgreSQL; Kimball, *The Data Warehouse Toolkit*.

## Complementos do edital
- **Tipos de dado:** cadastrais (quem é), geoespaciais (ponto, linha, polígono; SRID; índice R-tree/GiST), temporais (tempo de validade × de transação; bitemporal). **Abertos** (uso livre, legível por máquina) × públicos × restritos ou sigilosos.
- **Rastreabilidade** (seguir o dado) e **auditabilidade** (provar quem fez o quê, com trilha imutável).
- Híbrida: parte local, parte em nuvem. Bancos distribuídos: replicação (líder/seguidor, multilíder, quórum R+W>N), 2PC. Em memória: latência baixa, persistência por log ou snapshot.
- **Funções SQL:** texto (`UPPER`, `TRIM`, `SUBSTRING`, `CONCAT`, `LIKE`), data (`EXTRACT`, `DATE_TRUNC`, intervalos), conversão (`CAST`), `COALESCE`, `NULLIF`, `CASE`. Tabela temporária vive na sessão. Procedure é chamada com `CALL` e pode controlar transação; function retorna valor e entra em expressão.
