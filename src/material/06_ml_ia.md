# 6. Aprendizado de máquina, ciência de dados e IA (8 questões)

## Tipos
Supervisionado (rótulo), não supervisionado, semissupervisionado (poucos rótulos), reforço (agente, recompensa, política; exploração × aproveitamento). Tarefas: classificação, regressão, agrupamento, recomendação (colaborativa × conteúdo; *cold start*), anomalias (Isolation Forest).

## Preparação
- Treino / validação / teste; estratificar classes raras; em série temporal, respeitar o tempo.
- **Vazamento**: informação do teste ou do futuro no treino. Ajustar imputação, escala e seleção **só no treino** (pipeline).
- Codificação: one-hot (nominal), ordinal, target encoding (risco de vazamento).
- Escala importa em k-NN, SVM, k-means, PCA e regressão regularizada; não importa em árvores.
- Seleção: filtro, *wrapper* (RFE), embutida (L1).

## Modelos
| Modelo | Essencial |
|---|---|
| Linear / logística | interpretável; logística é classificador |
| k-NN | sem treino; k pequeno → alta variância; sofre com dimensionalidade |
| Naive Bayes | supõe independência condicional; bom em texto |
| SVM | maximiza margem; kernel para não linear; C alto → menos regularização |
| Árvore | Gini/entropia; sobreajusta sem poda |
| **Random forest** | **bagging** + subconjunto de atributos; árvores paralelas; reduz variância |
| **Gradient boosting** | árvores **sequenciais** corrigem resíduos; reduz viés |
| XGBoost | boosting regularizado, usa 2ª derivada, trata ausentes |
| LightGBM | crescimento por folha, histogramas, rápido |
| k-means | k definido antes (cotovelo, silhueta); clusters esféricos; sensível a extremos |
| Hierárquico | dendrograma; ligação simples, completa, média, Ward |
| DBSCAN | por densidade (eps, minPts); acha formas arbitrárias e ruído |
| PCA | não supervisionado; componentes ortogonais de máxima variância |

## Validação e ajuste
- k-fold; busca em grade, aleatória, bayesiana; CV aninhada para estimar sem otimismo.
- **L1 (lasso)** zera coeficientes; **L2 (ridge)** encolhe sem zerar; elastic net combina.
- Subajuste: viés alto. Sobreajuste: variância alta (bom no treino, ruim no teste).

## Métricas
| Métrica | Fórmula | Priorizar quando |
|---|---|---|
| Acurácia | (VP+VN)/total | classes equilibradas |
| Precisão | VP/(VP+FP) | falso positivo é caro |
| Revocação | VP/(VP+FN) | falso negativo é caro |
| Especificidade | VN/(VN+FP) | |
| F1 | 2PR/(P+R) | equilíbrio P e R |

- **ROC**: revocação × (1−especificidade); AUC 0,5 = acaso. Em classe rara, prefira **curva precisão-revocação**.
- Regressão: MAE, MSE, RMSE (penaliza erros grandes), R². Agrupamento: silhueta, Davies-Bouldin.
- Desbalanceamento: pesos, SMOTE/under-sampling (só no treino), ajuste de limiar.

## Interpretabilidade e produção
- Global × local. Importância por permutação; **SHAP** (valores de Shapley, aditivo, local e global); LIME (aproximação local); PDP.
- Vieses: histórico, amostragem, medição. Mitigar no pré, durante ou pós-processamento.
- **Drift de dados** (muda P(X)) × **de conceito** (muda P(y|X)). PSI mede mudança de distribuição.
- **MLflow**: tracking, models, model registry, projects. MLOps: versionar dado, código e modelo; implantação canário ou sombra; retreino.

## Redes neurais
- Neurônio: soma ponderada + ativação. **ReLU** (0 se negativo), sigmoide, tanh, **softmax** (multiclasse).
- **Backpropagation**: regra da cadeia calcula gradientes; gradiente descendente atualiza (SGD, Adam). Gradiente que desaparece → ReLU, normalização, conexões residuais.
- Regularização: dropout, early stopping.
- **CNN**: filtros e pooling, imagens. **RNN**: sequências; LSTM/GRU tratam dependências longas.
- **PyTorch**: tensor, `autograd`; laço `zero_grad` → forward → loss → `backward` → `step`.

## PLN e LLMs
- Tokenização; bag of words (ignora ordem); **TF-IDF** (valoriza termo frequente no documento e raro no corpus); NER.
- **Transformer**: auto-atenção softmax(QKᵀ/√d)·V, múltiplas cabeças, codificação posicional, paralelizável. BERT (encoder, bidirecional) × GPT (decoder, gerativo).
- Pré-treinamento → **fine-tuning** → alinhamento (RLHF, DPO). LoRA ajusta poucos parâmetros.
- Temperatura alta → mais variação. Janela de contexto.
- **Embeddings**: vetores de significado; **cosseno** = a·b/(‖a‖‖b‖). Banco vetorial com busca aproximada (HNSW).

## RAG
Ingestão → **chunking** → embeddings → índice → **recuperação** → **reranking** → geração **fundamentada** (grounding, com citação).
- Trecho grande dilui; pequeno perde contexto; usar sobreposição.
- Avaliar recuperação (precisão e revocação de contexto, MRR) e geração (fidelidade, relevância).
- RAG traz conhecimento atualizado; fine-tuning muda comportamento/estilo.

## Prompts e agentes
- Zero-shot, **few-shot**, cadeia de raciocínio, saída estruturada (JSON com esquema), critérios de verificação.
- **Agente**: LLM + ferramentas + memória + planejamento em laço. Multiagente: orquestrador e especialistas. Limite privilégios e exija aprovação em ação irreversível.
- **Difusão**: aprende a remover ruído. Multimodal: texto, imagem, áudio.
- Riscos: **alucinação**, viés, **injeção de prompt** (direta ou via conteúdo recuperado), vazamento de dados. Mitigar: guardrails, humano no circuito, rastreabilidade, testar código sugerido.

**Aprofundar:** *An Introduction to Statistical Learning* (statlearning.com, gratuito, versão Python).

## Complementos do edital
- **Semissupervisionado:** pseudo-rótulos, propagação. **Engenharia de atributos:** agregações, razões, datas, interações. **Redução:** PCA (combina) × seleção (mantém originais); t-SNE/UMAP para visualizar.
- **Robustez** (resiste a ruído e ataque), **estabilidade** (resultado parecido entre amostras), **generalização** (desempenho em dado novo).
- **Rastreamento de experimentos:** parâmetros, métricas, artefatos, versão de dado e código.
- **Benchmarks:** MMLU e afins; limitações: contaminação do treino, não representar o caso de uso. Avaliação automatizada (LLM como juiz) tem viés: calibrar com avaliação humana.
