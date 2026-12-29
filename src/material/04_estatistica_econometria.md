# 4. Probabilidade, estatística, econometria e inferência (10 questões)

Alta alavanca: estude calculando à mão (não há calculadora na prova).

## Descritiva
- Escalas: nominal, ordinal, intervalar (zero arbitrário), razão.
- Média (sensível a extremos), mediana (robusta), moda. Assimetria à direita: em geral moda < mediana < média.
- Variância amostral: s² = Σ(x−x̄)²/(n−1). CV = s/x̄. IQR = Q3−Q1; extremos fora de [Q1−1,5·IQR; Q3+1,5·IQR].
- Var(aX+b) = a²Var(X). Var(X+Y) = VarX + VarY + 2Cov(X,Y).
- Pearson: linear, −1 a 1. Spearman: monotônica, por postos. Correlação não implica causa.

## Probabilidade
- P(A∪B) = P(A)+P(B)−P(A∩B). P(A|B) = P(A∩B)/P(B). Independentes: P(A∩B)=P(A)P(B). Exclusivos com probabilidade positiva **não** são independentes.
- **Bayes**: P(H|E) = P(E|H)P(H) / P(E).
  - Exemplo: prevalência 1%, sensibilidade 99%, especificidade 95% → P(doente|+) = 0,0099/(0,0099+0,0495) ≈ **16,7%**.

| Distribuição | Uso | Média | Variância |
|---|---|---|---|
| Binomial(n,p) | sucessos em n ensaios | np | np(1−p) |
| Poisson(λ) | contagem por intervalo | λ | λ |
| Normal(μ,σ²) | contínua simétrica; 68/95/99,7% em 1/2/3σ | μ | σ² |
| t de Student | média com σ desconhecido; caudas pesadas | 0 (gl>1) | gl/(gl−2) |
| Qui-quadrado(k) | soma de k normais² | k | 2k |

## Amostragem e inferência
- Aleatória simples, sistemática, **estratificada** (estratos homogêneos, amostra de todos), **conglomerados** (grupos heterogêneos, sorteia grupos).
- Vieses: seleção, sobrevivência, não resposta, medição. Aumentar n não corrige viés.
- **Lei dos grandes números**: a média amostral converge à populacional. **TCL**: a distribuição da média tende à normal; erro-padrão σ/√n (quadruplicar n corta o erro pela metade).
- Estimador: não viesado (E = θ), eficiente (menor variância), consistente (converge). EQM = variância + viés².
- IC 95%: x̄ ± 1,96·σ/√n. Interpretação: em repetidas amostras, 95% dos intervalos conteriam μ; **não** é "95% de chance de μ estar neste".
- **p-valor**: probabilidade, sob H0, de resultado tão ou mais extremo. Não é a probabilidade de H0 ser verdadeira.
- Erro I (α): rejeitar H0 verdadeira. Erro II (β): não rejeitar H0 falsa. **Poder** = 1−β, cresce com n, efeito e α.
- Múltiplos testes: Bonferroni (α/m); FDR (Benjamini-Hochberg).

| Situação | Paramétrico | Não paramétrico |
|---|---|---|
| 2 grupos independentes | t | Mann-Whitney |
| 2 pareados | t pareado | Wilcoxon |
| 3+ grupos | ANOVA | Kruskal-Wallis |
| categóricas | — | qui-quadrado; Fisher (amostra pequena) |
| normalidade | — | Shapiro-Wilk, Kolmogorov-Smirnov |

## Regressão
- MQO minimiza Σ resíduos². Gauss-Markov: linear nos parâmetros, amostra aleatória, sem colinearidade perfeita, **E[u|X]=0**, homocedasticidade → **BLUE**. Normalidade não é exigida para BLUE.
- R² não cai ao incluir variáveis; use R² ajustado. Teste t (um coeficiente), F (conjunto).
- Interpretação: log-log = elasticidade; log-nível ≈ 100β% por unidade; nível-log = β/100 por 1%.

| Problema | Efeito | Detectar | Tratar |
|---|---|---|---|
| Heterocedasticidade | β não viesado, erros-padrão errados | Breusch-Pagan, White | erros robustos, MQG/MQP |
| Autocorrelação | idem (se regressores exógenos) | Durbin-Watson (≈2 bom), Breusch-Godfrey | Newey-West, MQG |
| Multicolinearidade | variância alta, sem viés | VIF > 10 | remover, combinar, ridge |
| Endogeneidade | **viés e inconsistência** | Hausman | variável instrumental, MQ2E |

- Causas de endogeneidade: variável omitida, simultaneidade, erro de medida no regressor. Viés de omitida: sinal = sinal(efeito dela em y) × sinal(correlação com x).
- Instrumento: **relevante** (correlaciona com x; F do 1º estágio > 10) e **exógeno** (não correlaciona com u).

### Logística e GLM
- ln(p/(1−p)) = Xβ; e^β = **razão de chances**. Estimada por máxima verossimilhança.
- GLM: distribuição da família exponencial + preditor linear + função de ligação (logit, probit, log para Poisson). Sobredispersão → binomial negativa.

## Painel
- **Pooled** ignora o indivíduo. **Efeitos fixos**: elimina heterogeneidade constante, correlacionada ou não com X; não estima variáveis invariantes no tempo. **Aleatórios**: supõe efeito não correlacionado com X; mais eficiente.
- **Hausman**: rejeitou → fixos. Breusch-Pagan LM: pooled × aleatórios.

## Séries temporais
- Componentes: tendência, sazonalidade, ciclo, ruído. **Estacionária** (fraca): média e variância constantes, autocovariância só depende da defasagem.
- Raiz unitária: **ADF** e Phillips-Perron (H0: tem raiz unitária); **KPSS** (H0: estacionária).
- **AR(p)**: PACF corta em p. **MA(q)**: ACF corta em q. ARMA: ambas decaem. **ARIMA(p,d,q)**, d = diferenciações; SARIMA.
- AIC/BIC (menor é melhor; BIC penaliza mais). Resíduos devem ser ruído branco (Ljung-Box).
- **Cointegração**: séries I(1) com combinação estacionária (Engle-Granger, Johansen) → **VECM**. **VAR**: várias endógenas; causalidade de **Granger** é precedência preditiva; função impulso-resposta.
- Previsão: RMSE, MAE, MAPE; validação respeitando o tempo.

## Sobrevivência
- **Censura** à direita: evento ainda não observado. S(t)=P(T>t).
- **Kaplan-Meier**: S(t) = Π (1 − dᵢ/nᵢ), não paramétrico; compara curvas com **log-rank**.
- **Cox**: h(t|x) = h₀(t)·e^(βx), semiparamétrico; e^β = razão de riscos; supõe **riscos proporcionais**.

## Inferência causal
| Método | Ideia | Hipótese crítica |
|---|---|---|
| Experimento / A/B | sorteio | sem contaminação |
| PSM | parear por probabilidade de tratamento | seleção só em observáveis e suporte comum |
| Diferenças-em-diferenças | (T depois−antes) − (C depois−antes) | **tendências paralelas** |
| Regressão descontínua | salto no corte | sem manipulação do corte; efeito local |
| Controle sintético | combinação ponderada de doadores | bom ajuste pré-tratamento |
| Variável instrumental | variação exógena | relevância e exclusão |

- Desenho: aleatorização, controle, replicação, blocagem. Calcular amostra antes; não parar ao ver p<0,05.
- **Reamostragem**: bootstrap (com reposição), jackknife (deixa um), permutação.

## Valores extremos
- **GEV**: máximos de blocos; parâmetro de forma ξ: Gumbel (ξ=0), Fréchet (ξ>0, cauda pesada), Weibull (ξ<0, limitada).
- **GPD / POT**: excessos acima de um limiar. Limiar: baixo demais → viés; alto demais → variância. Ferramentas: gráfico de vida residual média e estabilidade dos parâmetros.

**Aprofundar:** Hyndman, *Forecasting* (otexts.com/fpp3); Cunningham, *Causal Inference: The Mixtape* (mixtape.scunning.com); Facure (matheusfacure.github.io/python-causality-handbook); Wooldridge, *Introdução à Econometria*.

## Complementos do edital
- **Tipos de variável:** qualitativa (nominal, ordinal) e quantitativa (discreta, contínua). **Frequências:** absoluta, relativa, acumulada; histograma (área proporcional).
- **Forma:** assimetria (3º momento) e **curtose** (4º; normal = 3, excesso > 0 = caudas pesadas).
- **Associação:** covariância, correlação, razão de chances, risco relativo, V de Cramér.
- IC de proporção: p̂ ± z·√(p̂(1−p̂)/n). Tamanho de amostra: n = (z·σ/E)².
