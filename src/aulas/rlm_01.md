# Aula 1 · Lógica, conjuntos e dedução

## 1. Proposições e conectivos
Proposição é uma frase que é verdadeira ou falsa.

| p | q | p e q | p ou q | se p então q | p se e só se q |
|---|---|---|---|---|---|
| V | V | V | V | V | V |
| V | F | F | V | F | F |
| F | V | F | V | V | F |
| F | F | F | F | V | V |

A condicional só é **falsa** quando a primeira é V e a segunda F. **Ou exclusivo** é verdadeiro quando só uma é V. "p é **suficiente** para q" e "q é **necessário** para p" significam "se p então q".

**Tautologia** é sempre V; **contradição**, sempre F; **contingência**, depende.

## 2. Equivalências e negações

| Frase | Equivale a |
|---|---|
| se p então q | se não q então não p |
| se p então q | não p ou q |
| não (p e q) | não p ou não q |
| não (p ou q) | não p e não q |
| não (se p então q) | p e não q |

A **recíproca** (se q então p) e a **inversa** (se não p então não q) **não** equivalem.

## 3. Quantificadores
- "Todo A é B" nega-se com "**algum** A não é B".
- "Algum A é B" nega-se com "**nenhum** A é B".
- Um **predicado** como "x é par" vira proposição quando se fixa x ou se quantifica.

## 4. Argumentos
Válido: a conclusão decorre das premissas. **Modus ponens**: se p então q; p; logo q. **Modus tollens**: se p então q; não q; logo não p. Falácias: afirmar o consequente, negar o antecedente. Em silogismos, desenhe os conjuntos.

## 5. Conjuntos
```
n(A ou B) = n(A) + n(B) - n(A e B)
três: soma dos três - duas a duas + as três
```

Preencha o diagrama **de dentro para fora**, começando pela interseção de todos.

## 6. Relações arbitrárias
"Quem faz o quê": monte uma tabela pessoa por atributo, marque o que é impossível e deduza o que sobra. Comece por quem tem mais restrições. Problemas de **verdade e mentira**: suponha um caso e procure contradição.

## 7. Raciocínio sequencial, espacial e temporal
- Sequências: olhe diferenças, razões, alternância de duas sequências, quadrados.
- Calendário: dias se repetem de 7 em 7; use o resto.
- Relógio: o ponteiro dos minutos anda 6° por minuto; o das horas, 0,5°.
- Verbal: analogias pela mesma relação.
- Matrizes: procure o padrão em linhas e colunas.

## 8. Exercícios
?? 1. Negue: "Se estudo, então passo."
"**Estudo e não passo.**"
??fim
?? 2. De 50 pessoas, 28 usam R, 30 Python e 12 nenhum. Quantas usam os dois?
Usam ao menos um: 38. Ambos = 28 + 30 − 38 = **20**.
??fim
?? 3. Três caixas, uma com prêmio. A diz "está aqui"; B diz "não está aqui"; C diz "não está em A". Só uma frase é verdadeira. Onde está?
Se está em A: A verdadeira, B verdadeira (duas). Se está em B: A falsa, B falsa, C verdadeira (uma). Se está em C: B e C verdadeiras. Logo, está em **B**.
??fim
?? 4. Que ângulo formam os ponteiros às 3h30?
Minutos em 180°; horas em 105°. Diferença **75°**.
??fim
