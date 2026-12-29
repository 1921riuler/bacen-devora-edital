# Prova discursiva: 2 questões, 30 linhas cada, 20 pontos cada

Mínimo de **10 em cada uma**: zerar uma elimina, mesmo com a outra perfeita. Só conhecimento específico. À mão, caneta preta ou azul transparente, sem assinar.

A banca avalia: acerto, profundidade, fluência e coerência. Fugir do tema, responder parcialmente ou divagar tira ponto.

## Método (por questão: cerca de 1h30, das 4h disponíveis)
1. **5 min:** sublinhe cada item pedido (a, b, c). Cada um vale pontos.
2. **10 min:** esqueleto com 3 palavras-chave por item.
3. **50 min:** texto. Um parágrafo por item, na ordem do enunciado.
4. **10 min:** revisão. Sobra para transcrever.

## Modelo de parágrafo
**Definição precisa → como funciona → aplicação no caso (BC) → limitação ou cuidado.**
Sem introdução genérica e sem conclusão repetitiva: as linhas são para o que foi pedido.

## Temas para treinar (1 por semana; 2 na reta final)
1. Lakehouse × data warehouse para dados regulatórios: arquitetura, governança, linhagem.
2. Modelagem dimensional de operações de crédito: grão, fatos, SCD tipo 2.
3. Pipeline em tempo real para detectar fraude no Pix: Kafka, janelas, idempotência, observabilidade.
4. Classe desbalanceada na detecção de lavagem: métricas, validação, vazamento, limiar.
5. Explicabilidade e viés em modelo que prioriza fiscalização: SHAP, supervisão humana, LGPD art. 20.
6. RAG sobre normativos do BC: desenho, avaliação, alucinação, injeção de prompt.
7. Avaliar o efeito de uma norma sobre o crédito: diferenças-em-diferenças, hipóteses e testes.
8. Previsão de inflação: estacionariedade, ARIMA × VAR, avaliação.
9. Risco de cauda em perdas operacionais: POT/GPD.
10. Tempo até o default: Kaplan-Meier, Cox, censura.
11. LGPD no compartilhamento de dados para supervisão: bases legais, sigilo (LC 105/2001), pseudonimização.
12. Programa de qualidade de dados: dimensões, papéis, indicadores, causa-raiz.
13. Drift em modelo em produção: detecção, retreino, governança de risco de modelo.
14. Priorizar casos de uso de IA: análise multicritério, valor público, critérios de sucesso.

## Grade de autocorreção (20 pontos)
| Critério | Pontos |
|---|---|
| Respondeu todos os itens | 6 |
| Correção técnica | 8 |
| Aplicação ao caso e exemplo | 3 |
| Clareza, coesão, língua | 3 |

Se quiser, envie a foto ou o texto digitado que eu corrijo por essa grade.

## Exemplo de esqueleto (tema 4)
**Enunciado simulado:** um modelo de detecção de operações suspeitas tem 99,5% de acurácia em base com 0,5% de casos positivos. (a) Avalie o resultado; (b) proponha métricas; (c) indique cuidados de validação.

- **(a)** Acurácia enganosa: classificar tudo como negativo dá os mesmos 99,5%, com revocação zero.
- **(b)** Matriz de confusão; revocação (custo de não detectar) e precisão (capacidade de análise da equipe); curva precisão-revocação; limiar definido pelo custo dos erros.
- **(c)** Divisão temporal; reamostragem só no treino; atributos posteriores ao alerta são vazamento; monitorar drift; revisão humana e registro da decisão.
