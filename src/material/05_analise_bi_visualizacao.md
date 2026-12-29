# 5. Análise, BI e visualização (6 questões)

## Análise exploratória
- Ausentes: **MCAR** (ao acaso), **MAR** (depende de observadas), **MNAR** (depende do próprio valor). Excluir só é seguro em MCAR; imputação pela média reduz variância.
- Extremos: investigar antes de remover (erro × evento real, como fraude). IQR, z-score, winsorização.
- **Padronização** z=(x−μ)/σ. **Normalização** min-max para [0,1], sensível a extremos.
- **Paradoxo de Simpson**: a tendência agregada se inverte dentro dos grupos.

## Indicadores
- KPI ligado a objetivo, com definição, fórmula, fonte, periodicidade, meta e dono (SMART).
- **Eficiência**: relação produto/recurso. **Eficácia**: atingir a meta. **Efetividade**: impacto real na sociedade. **Economicidade**: menor custo.
- Resultado (*lagging*) × processo/antecedente (*leading*). Risco: KRI.
- Lei de Goodhart: medida que vira meta deixa de ser boa medida.

## Visualização
- Precisão perceptiva (Cleveland-McGill): posição em escala comum > comprimento > ângulo > área > cor.
- Gestalt: proximidade, similaridade, continuidade, fechamento, figura-fundo.

| Objetivo | Gráfico |
|---|---|
| comparar categorias | barras (eixo **começa em zero**) |
| evolução | linha |
| distribuição | histograma, boxplot, violino |
| relação | dispersão, heatmap |
| parte-todo | barras empilhadas; pizza só com poucas fatias |
| geográfico | coroplético (usar taxa, não total) |

- Distorções: eixo truncado, duplo eixo, 3D, área mal proporcionada (*lie factor*), escala log sem aviso.
- Acessibilidade: não depender só de cor, contraste, paleta para daltonismo, rótulos diretos, texto alternativo.
- Cores: categórica, sequencial (ordem), divergente (ponto central).

## Power BI e DAX
- Modelo estrela; relação 1:N com filtro do lado 1 para o N; bidirecional com parcimônia (ambiguidade).
- **Coluna calculada** (avaliada na atualização, ocupa memória, contexto de linha) × **medida** (na consulta, contexto de filtro).
- `CALCULATE` altera o contexto de filtro e faz **transição de contexto**. `ALL` remove filtros; `FILTER` itera; `SUMX` itera linha a linha; `DIVIDE` trata zero; `USERELATIONSHIP` ativa relação inativa; inteligência de tempo (`TOTALYTD`, `SAMEPERIODLASTYEAR`) exige tabela de datas contínua.
- **Import** (rápido, em memória), **DirectQuery** (consulta a fonte), Live, composto.
- Interatividade: segmentações, *drill-down* (hierarquia), *drill-through* (página de detalhe), tooltips. **RLS** restringe linhas por usuário.

## Níveis de painel
| Nível | Foco | Frequência |
|---|---|---|
| Operacional | execução, alertas | quase real |
| Tático | gestão da área | diária/semanal |
| Estratégico / executivo | poucos KPIs e tendência | mensal |

## Storytelling e comunicação
- Contexto → achado → implicação → recomendação. Uma mensagem por gráfico; título afirmativo.
- Informar incerteza (intervalos), limitações e premissas. Executivo: conclusão primeiro. Técnico: método e reprodutibilidade.
- Avaliar um estudo: pergunta clara? amostra representativa? causa ou correlação? base de comparação? reprodutível?

**Aprofundar:** Knaflic, *Storytelling com Dados*; documentação de DAX (learn.microsoft.com/dax).

## Complementos do edital
- **Segmentação:** por regra (RFM) ou por agrupamento. **Anomalias:** z-score, IQR, desvio da sazonalidade.
- **Análise temporal:** média móvel, variação interanual, dessazonalização.
- **Hipótese analítica:** enunciado testável, métrica, base de comparação e critério definidos antes.
- **Validar indicador:** mede o que diz (validade), é estável (confiabilidade), sensível, calculável e reprodutível.
- **Mapas:** coroplético (taxas), de pontos, de calor, de símbolos proporcionais. **Escalas:** linear × log.
