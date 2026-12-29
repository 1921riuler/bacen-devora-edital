# Diagnóstico — 40 questões

Questões inéditas, escritas para este material (não são da FGV). Faça sem consulta, em 1h40, **antes** de ler os resumos. Gabarito no fim.

## 1. Dados e bancos
**1.** Numa tabela (pedido_id, produto_id, nome_produto, quantidade), com chave (pedido_id, produto_id), qual forma normal é violada?
A) nenhuma B) 1FN C) BCNF apenas D) 2FN E) 3FN

**2.** Para guardar todo o histórico de mudança de segmento de um cliente numa dimensão, usa-se SCD tipo:
A) 2 B) 3 C) 1 D) nenhuma, só a fato E) 0

**3.** `SELECT COUNT(*), COUNT(nota) FROM t` com notas 8, NULL, 8, 5 retorna:
A) 4,2 B) 4,3 C) 4,4 D) 3,3 E) 3,4

**4.** Valores 100, 90, 90, 80: `DENSE_RANK` decrescente gera:
A) 1,2,2,4 B) 1,2,3,4 C) 1,2,2,3 D) 1,3,3,4 E) 1,1,2,3

**5.** Saldo de conta em uma fato de snapshot diário é medida:
A) semiaditiva B) não aditiva C) factless D) degenerada E) aditiva

## 2. Programação
**6.** Complexidade da busca binária:
A) O(n log n) B) O(n²) C) O(n) D) O(1) E) O(log n)

**7.** Em R, `x <- c(10,20,30); x[-1]` devolve:
A) 20 30 B) erro C) 10 20 D) 10 E) 30

**8.** Para desfazer um commit já publicado sem reescrever a história:
A) rebase B) clean C) reset --hard D) commit --amend E) revert

**9.** Ajustar o `StandardScaler` na base inteira antes de separar o teste causa:
A) vazamento de dados B) subajuste C) drift D) multicolinearidade E) censura

**10.** Menor unidade implantável no Kubernetes:
A) pod B) cluster C) deployment D) nó E) contêiner

## 3. Engenharia
**11.** No Kafka, a ordem das mensagens é garantida:
A) no cluster B) no consumer group C) na partição D) no tópico E) nunca

**12.** No Spark, qual operação dispara a execução?
A) filter B) map C) count D) select E) withColumn

**13.** Uma carga que pode ser reexecutada sem duplicar registros é:
A) atômica B) idempotente C) serverless D) elástica E) síncrona

**14.** Principal vantagem do Parquet em consultas analíticas:
A) escrita linha a linha rápida B) dispensa esquema C) legível em editor D) garante ACID sozinho E) lê só as colunas necessárias

**15.** Um tópico com 3 partições e um grupo com 5 consumidores:
A) cada um lê tudo B) partições se dividem C) erro D) 5 leem em paralelo E) 2 ficam ociosos

## 4. Estatística
**16.** Para reduzir o erro-padrão da média à metade, o tamanho da amostra deve:
A) dobrar B) quadruplicar C) triplicar D) cair à metade E) não muda

**17.** p-valor é:
A) nível de confiança B) P(erro II) C) poder D) P(H0 verdadeira) E) P(dado tão ou mais extremo, supondo H0)

**18.** Heterocedasticidade em MQO, com regressores exógenos, implica:
A) endogeneidade B) não estacionariedade C) coeficientes viesados D) R² nulo E) erros-padrão inadequados

**19.** A hipótese central de diferenças-em-diferenças é:
A) tendências paralelas B) homocedasticidade C) exclusão D) sorteio E) riscos proporcionais

**20.** ACF decai gradualmente e PACF corta após a defasagem 2. Modelo sugerido:
A) MA(2) B) passeio aleatório C) AR(2) D) ARMA(2,2) E) ruído branco

## 5. BI e visualização
**21.** No DAX, a função que modifica o contexto de filtro é:
A) SUMX B) RELATED C) CALCULATE D) DIVIDE E) VALUES

**22.** Melhor gráfico para comparar valores entre 12 categorias:
A) radar B) barras ordenadas C) rosca D) linha E) pizza

**23.** Ausência de renda maior justamente entre quem tem renda alta é:
A) censura à esquerda B) MAR C) MNAR D) duplicidade E) MCAR

**24.** Indicador que mede o impacto gerado na sociedade:
A) eficiência B) efetividade C) eficácia D) economicidade E) produtividade

## 6. ML e IA
**25.** Com 90 VP, 10 FN, 30 FP, 870 VN, precisão e revocação são:
A) 0,75 e 0,97 B) 0,90 e 0,97 C) 0,90 e 0,75 D) 0,75 e 0,90 E) 0,96 e 0,90

**26.** Regularização que tende a zerar coeficientes:
A) dropout B) early stopping C) bagging D) L2 E) L1

**27.** Algoritmo que constrói árvores em sequência, corrigindo erros anteriores:
A) PCA B) DBSCAN C) random forest D) gradient boosting E) k-means

**28.** Mudança em P(y|X), com P(X) estável, é:
A) vazamento B) drift de dados C) drift de conceito D) viés de seleção E) sobreajuste

**29.** Em RAG, o reranking serve para:
A) treinar o LLM B) criar embeddings C) anonimizar D) reduzir tokens da resposta E) reordenar trechos recuperados por relevância

## 7. Governança e segurança
**30.** Pela LGPD, dado pseudonimizado:
A) não é pessoal B) dispensa base legal C) é sempre sensível D) é anônimo E) continua sendo pessoal

**31.** Não é base legal para tratar dado **sensível**:
A) obrigação legal B) políticas públicas C) consentimento D) legítimo interesse E) tutela da saúde

**32.** Quem decide sobre o tratamento de dados pessoais é o:
A) custodiante B) controlador C) operador D) titular E) encarregado

**33.** Quanto dado se admite perder num desastre é o:
A) MTTR B) RTO C) SLA D) BIA E) RPO

**34.** Permissões concedidas por atributos e contexto:
A) ABAC B) PAM C) MFA D) SSO E) RBAC

## 8. Decisão e setor público
**35.** Ações: X rende 100 ou −20; Y rende 40 ou 30. Pelo maximin escolhe-se:
A) Y B) nenhuma C) X D) falta probabilidade E) indiferente

**36.** Pela LC 179/2021, o objetivo fundamental do BCB é:
A) pleno emprego B) crescimento C) estabilidade cambial D) estabilidade de preços E) equilíbrio fiscal

**37.** "Por que a inadimplência subiu?" é análise:
A) prescritiva B) preditiva C) exploratória apenas D) descritiva E) diagnóstica

## Gerais
**38.** A negação de "se o dado é válido, então é publicado" é:
A) não é válido ou é publicado B) se não é válido, não é publicado C) o dado é válido e não é publicado D) não é válido e não é publicado E) se não é publicado, não é válido

**39.** Após a Lei 14.230/2021, a improbidade administrativa exige:
A) dolo B) culpa ou dolo C) culpa grave D) condenação penal E) dano sempre

**40.** "Embora tenha estudado, não passou." Sem mudar o sentido:
A) Estudou, mas não passou B) Não passou porque estudou C) Caso estude, não passa D) Estudou, logo não passou E) Como estudou, não passou

---
## Gabarito
1D 2A 3B 4C 5A · 6E 7A 8E 9A 10A · 11C 12C 13B 14E 15E · 16B 17E 18E 19A 20C · 21C 22B 23C 24B · 25D 26E 27D 28C 29E · 30E 31D 32B 33E 34A · 35A 36D 37E · 38C 39A 40A

Comentário da 25: precisão = 90/120 = 0,75; revocação = 90/100 = 0,90.

**Leitura:** por disciplina, 0–2 acertos em 5 = prioridade máxima; 3 = reforço; 4–5 = só revisão. Anote em `ERROS.md`.
