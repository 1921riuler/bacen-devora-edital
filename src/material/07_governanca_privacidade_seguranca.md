# 7. Qualidade, governança, privacidade, segurança, ética e IA responsável (6 questões)

## Qualidade
| Dimensão | Pergunta |
|---|---|
| Acurácia | reflete a realidade? |
| Completude | falta algo? |
| Consistência | bate entre fontes? |
| Validade | respeita formato e domínio? |
| Unicidade | há duplicata? |
| Integridade | relacionamentos preservados? |
| Atualidade / tempestividade | está em dia / disponível quando preciso? |

Ciclo: perfilar → definir regras → medir → monitorar → tratar **causa-raiz** (5 porquês, Ishikawa). Dado válido pode ser inexato.

## Governança (DAMA-DMBOK)
- Governança **no centro** das áreas de conhecimento: arquitetura, modelagem, armazenamento e operações, segurança, integração, documentos e conteúdo, referência e mestres, DW e BI, metadados, qualidade.
- Governança decide e supervisiona; gestão executa.
- **Data owner** (responde pelo domínio e decide acesso), **data steward** (definições e qualidade no dia a dia), **custodiante** (operação técnica), **usuário**.
- Modelos operacionais: centralizado, replicado, federado.
- MDM: registro "dourado"; estilos registro, consolidação, coexistência, centralizado.
- Maturidade em níveis; valor medido por uso, risco evitado e eficiência.
- **Risco de modelo**: documentação, validação independente, inventário, monitoramento, prestação de contas.

## LGPD (Lei 13.709/2018)
- Dado pessoal: pessoa natural identificada ou identificável. **Sensível**: origem racial/étnica, religião, opinião política, filiação a sindicato ou organização, saúde, vida sexual, genético, biométrico.
- **Anonimizado** não é dado pessoal, salvo se reversível com esforços razoáveis. **Pseudonimizado** continua pessoal.
- **Princípios (art. 6º):** finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação, responsabilização e prestação de contas.
- **Bases legais (art. 7º):** consentimento; obrigação legal ou regulatória; políticas públicas (administração); estudos por órgão de pesquisa; contrato; exercício de direitos em processo; proteção da vida; tutela da saúde; legítimo interesse; proteção do crédito.
- Sensíveis (art. 11) **não** admitem legítimo interesse nem proteção do crédito; há prevenção à fraude e segurança do titular.
- Direitos (art. 18): confirmação, acesso, correção, anonimização/bloqueio/eliminação, portabilidade, eliminação dos consentidos, informação sobre compartilhamento, possibilidade de não consentir, revogação. Art. 20: revisão de decisões automatizadas.
- Agentes: **controlador** (decide), **operador** (trata em nome dele), **encarregado** (canal com titulares e ANPD). Registro das operações (art. 37). RIPD.
- Poder público (arts. 23 a 32): finalidade pública, transparência.
- Incidente com risco relevante: comunicar ANPD e titulares (Res. CD/ANPD nº 15/2024: **3 dias úteis**).
- Sanções: advertência; multa até 2% do faturamento, teto R$ 50 milhões por infração (entes públicos **não** sofrem multa); multa diária; publicização; bloqueio; eliminação; suspensão e proibição de tratamento.

## Privacidade
- **Privacy by design** (Cavoukian): proativo, privacidade como padrão, incorporada ao desenho, soma positiva, proteção de ponta a ponta, transparência, centrada no usuário.
- Minimização; mascaramento; **tokenização** (substitui por token com cofre); k-anonimato; privacidade diferencial (ruído calibrado). Testes com dado mascarado ou sintético.

## Segurança
- CIA + autenticidade + não repúdio.
- Simétrica (AES, uma chave, rápida) × assimétrica (RSA, ECC, par de chaves). **Hash** é unidirecional (senha com salt). **Assinatura digital**: assina com a privada, verifica com a pública. Cifrar para alguém: chave pública dele.
- Em trânsito (TLS), em repouso; KMS/cofre para segredos (nunca no código).
- Backup 3-2-1; **RPO** (quanto de dado se pode perder) × **RTO** (tempo para voltar). Incidente: preparar, detectar, conter, erradicar, recuperar, aprender.
- IAM: autenticação (quem) × autorização (o quê). **RBAC** (papel) × **ABAC** (atributos e contexto). Menor privilégio, segregação de funções, MFA.
- **Zero Trust**: nunca confiar, sempre verificar; presumir violação.
- APIs (OAuth 2.0, limite de taxa); SQL injection → consulta parametrizada; cadeia de suprimentos (dependências, SBOM).
- **ISO 27001**: requisitos do SGSI, **certificável**. **ISO 27002**: guia de controles.

## Ética e IA responsável
- Justiça, não discriminação, transparência, explicabilidade, robustez, supervisão humana, prestação de contas.
- Métricas de justiça (paridade demográfica, igualdade de oportunidade) podem ser incompatíveis entre si.
- **Avaliação de impacto algorítmico** antes e durante o ciclo de vida. Automação tem limites: decisões de alto impacto pedem revisão humana e contestação.

**Aprofundar:** LGPD no Planalto (planalto.gov.br); DAMA-DMBOK2; guias da ANPD (gov.br/anpd).

## Complementos do edital
- **Limpeza, padronização, enriquecimento, reconciliação;** incidente de qualidade: registrar, conter, achar causa-raiz, corrigir, prevenir. **Trilha de auditoria:** quem, o quê, quando, antes e depois.
- **Qualidade em modelos:** representatividade, rótulos, frescor, mesma transformação no treino e na produção.
- **Políticas** (o que e por quê) × **padrões** (como) × **comitês** (decidem conflitos). **Produto de dados:** com dono, contrato, SLA e consumidores. Linhagem e compartilhamento com acordo formal.
- **Classificação da informação (LAI):** reservada 5 anos, secreta 15, ultrassecreta 25.
- **Gestão de chaves:** gerar, armazenar, rotacionar, revogar, destruir; separação entre quem administra e quem usa.
- **Nuvem, pipelines, repositórios:** menor privilégio para contas de serviço, segredos fora do código, varredura de dependências, branch protegida.
