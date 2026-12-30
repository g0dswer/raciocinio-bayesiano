// English version of every text on the site: Portuguese text → English text.
// Loaded only when the reader switches to English. Rules for the keys are explained in js/i18n.js;
// `npm test` fails if an entry is missing, outdated or lost a tag, a {placeholder} or a number.
// Titles of published papers are quoted exactly as published.
const EN_TEXTS = {
  // ---- index.html ----
  "Nada é Patognomônico — Raciocínio Bayesiano e Semiologia Romantizada":
    "Nothing Is Pathognomonic — Bayesian Reasoning and Romanticized Semiology",
  "Nada é Patognomônico":
    "Nothing Is Pathognomonic",
  "Medicina Baseada em Evidências":
    "Evidence-Based Medicine",
  "Raciocínio Bayesiano, Probabilidade Reversa &amp; Semiologia Romantizada":
    "Bayesian Reasoning, Inverse Probability &amp; Romanticized Semiology",
  "Modo de leitura":
    "Reading mode",
  "Modo Intuitivo (Geral)":
    "Intuitive Mode (General)",
  "Modo Clínico (Médico)":
    "Clinical Mode (Physician)",
  "Aula Guiada (Passo a Passo)":
    "Guided Lesson (Step by Step)",
  "Seções do site":
    "Site sections",
  "0. Comece Aqui":
    "0. Start Here",
  "1. O Mito do Patognomônico":
    "1. The Myth of the Pathognomonic",
  "2. Simulador Bayesiano &amp; Fagan":
    "2. Bayesian Simulator &amp; Fagan",
  "3. Semiologia Romantizada (14 Sinais)":
    "3. Romanticized Semiology (14 Signs)",
  "4. Casos Clínicos &amp; Overdiagnosis":
    "4. Clinical Cases &amp; Overdiagnosis",
  "5. Evidências &amp; Fontes":
    "5. Evidence &amp; Sources",
  "Leitura Intuitiva Ativa":
    "Intuitive Reading On",
  "Você pode alternar o nível de profundidade no topo a qualquer momento":
    "You can change the level of depth at the top of the page at any time",
  "Explicações com linguagem acessível e exemplos com grupos de pessoas para entender por que nenhum exame ou sintoma dá 100% de certeza sozinho.":
    "Explanations in accessible language, with examples about groups of people, to show why no test or symptom gives 100% certainty on its own.",
  "Começar a Aula Guiada (Passo a Passo)":
    "Start the Guided Lesson (Step by Step)",
  "Ir para o Simulador Interativo →":
    "Go to the Interactive Simulator →",
  "AULA 1 / 8":
    "LESSON 1 / 8",
  "Modo Manual":
    "Manual Mode",
  "Ritmo (se automático):":
    "Pace (if automatic):",
  "Avanço automático: 20s":
    "Auto-advance: 20s",
  "Avanço automático: 35s":
    "Auto-advance: 35s",
  "Avanço automático: 60s":
    "Auto-advance: 60s",
  "⏮ Anterior":
    "⏮ Previous",
  "⏸ Pausar":
    "⏸ Pause",
  "Próximo ⏭":
    "Next ⏭",
  "✕ Sair da Aula":
    "✕ Leave the Lesson",
  "O que o site acabou de acionar na tela:":
    "What the site has just done on the screen:",
  "Seção 0 · Para quem nunca estudou isso":
    "Section 0 · For those who have never studied this",
  "Comece aqui: <0>uma história sem medicina e sem fórmulas</0>":
    "Start here: <0>a story with no medicine and no formulas</0>",
  "Antes de falar de exames e doenças, vamos entender a ideia central com um cão farejador num aeroporto. Você vai <strong>contar pessoas</strong>, <strong>chutar uma resposta</strong> antes de vê-la e só no final aprender os nomes técnicos. Leva uns 10 minutos.":
    "Before talking about tests and diseases, let's grasp the central idea with a sniffer dog at an airport. You will <strong>count people</strong>, <strong>guess an answer</strong> before seeing it, and only at the end learn the technical names. It takes about 10 minutes.",
  "1. A história do cão":
    "1. The story of the dog",
  "2. A tabela 2×2":
    "2. The 2×2 table",
  "3. Desafio: chute antes de ver":
    "3. Challenge: guess before you see",
  "4. Glossário":
    "4. Glossary",
  "5. Exercícios com correção":
    "5. Exercises with feedback",
  "Já sabe o que são sensibilidade e especificidade? <0>Pule para a Seção 1 →</0>":
    "Already know what sensitivity and specificity are? <0>Skip to Section 1 →</0>",
  "Parte 1 · A história":
    "Part 1 · The story",
  "O cão farejador do aeroporto":
    "The airport sniffer dog",
  "Passo 1 / 7":
    "Step 1 / 7",
  "Seu chute: qual a chance de essa pessoa levar algo proibido?":
    "Your guess: what is the chance that this person is carrying something forbidden?",
  "Confirmar meu chute":
    "Confirm my guess",
  "Não existe chute errado aqui: o objetivo é comparar a intuição com a conta.":
    "There is no wrong guess here: the goal is to compare intuition with the calculation.",
  "Grade com 1.000 passageiros":
    "Grid of 1,000 passengers",
  "← Anterior":
    "← Previous",
  "Próximo →":
    "Next →",
  "Parte 2 · Organizando as contas":
    "Part 2 · Organizing the numbers",
  "A tabela 2×2 interativa":
    "The interactive 2×2 table",
  "Toda a história cabe em 4 caixas. <strong>Clique numa caixa ou num total</strong> para acender essas pessoas na grade e ver qual pergunta aquela conta responde. O segredo de cada número está em <em>quem fica no denominador</em> (embaixo da divisão).":
    "The whole story fits in 4 boxes. <strong>Click a box or a total</strong> to light up those people in the grid and see which question that calculation answers. The secret of each number is <em>who goes in the denominator</em> (the bottom of the division).",
  "Cenários prontos":
    "Ready-made scenarios",
  "Cenários:":
    "Scenarios:",
  "Cão: todos os passageiros (2%)":
    "Dog: all passengers (2%)",
  "Cão: só suspeitos (30%)":
    "Dog: suspects only (30%)",
  "Exame FAN com suspeita de Lúpus (30%)":
    "ANA test with suspected lupus (30%)",
  "Quantos têm a condição (pré-teste)":
    "How many have the condition (pre-test)",
  "Acerta quem tem (sensibilidade)":
    "Right about those who have it (sensitivity)",
  "Acerta quem não tem (especificidade)":
    "Right about those who don't (specificity)",
  "De 1.000 pessoas":
    "Out of 1,000 people",
  "Verdadeiro-positivo":
    "True positive",
  "Falso-positivo (alarme falso)":
    "False positive (false alarm)",
  "Falso-negativo (escapou)":
    "False negative (missed)",
  "Verdadeiro-negativo":
    "True negative",
  "Mostrar todos de novo":
    "Show everyone again",
  "Grade com 1.000 pessoas":
    "Grid of 1,000 people",
  "Contagens arredondadas para pessoas inteiras. Para doenças raríssimas (menos de 1 em 100), use o simulador da Seção 2, que trabalha com populações maiores.":
    "Counts rounded to whole people. For very rare diseases (fewer than 1 in 100), use the simulator in Section 2, which works with larger populations.",
  "Parte 3 · Treine a intuição":
    "Part 3 · Train your intuition",
  "Desafio relâmpago: chute antes de ver":
    "Flash challenge: guess before you see",
  "A cada rodada aparece um exame novo. Chute a chance de doença num resultado positivo e só depois veja a conta. Troque o formato e compare: qual é mais fácil?":
    "Each round shows a new test. Guess the chance of disease given a positive result, and only then see the calculation. Switch the format and compare: which one is easier?",
  "Formato do enunciado":
    "Format of the question",
  "Pessoas (frequências)":
    "People (frequencies)",
  "Porcentagens":
    "Percentages",
  "Seu chute: chance de ter a doença se o exame deu positivo":
    "Your guess: chance of having the disease if the test is positive",
  "Ver a resposta":
    "See the answer",
  "Nova rodada ↻":
    "New round ↻",
  "A resposta aparece aqui depois do seu chute.":
    "The answer appears here after your guess.",
  "Parte 4 · Para consultar depois":
    "Part 4 · For later reference",
  "Glossário em Português Simples":
    "Glossary in Plain English",
  "Todos os exemplos usam o mesmo exame (FAN para Lúpus: sensibilidade 96%, especificidade 86%). Imagine sempre um <strong>grupo de pessoas</strong>, e não porcentagens soltas.":
    "All the examples use the same test (ANA for lupus: sensitivity 96%, specificity 86%). Always picture a <strong>group of people</strong>, not percentages in isolation.",
  "Pelo site, as palavras com <0>sublinhado pontilhado</0> mostram a definição curta ao passar o mouse, tocar ou chegar pelo teclado (Tab). Esc fecha.":
    "Throughout the site, words with a <0>dotted underline</0> show a short definition when you hover, tap or reach them with the keyboard (Tab). Esc closes it.",
  "Parte 5 · Exercícios com correção":
    "Part 5 · Exercises with feedback",
  "Teste seu entendimento (4 questões)":
    "Test your understanding (4 questions)",
  "Cada resposta errada explica de onde vem o erro, porque são erros comuns, inclusive entre médicos. Errar aqui também ajuda a aprender.":
    "Each wrong answer explains where the mistake comes from, because these are common mistakes, even among physicians. Getting it wrong here also helps you learn.",
  "Por que esta seção é feita assim?":
    "Why is this section built this way?",
  "<strong>Contar pessoas</strong> em vez de usar porcentagens condicionais melhora o raciocínio bayesiano, segundo uma meta-análise de 35 artigos (McDowell &amp; Jacobs, 2017). O efeito é real, mas não é mágico: na média, só cerca de 1 em cada 4 pessoas acertou mesmo com frequências (≈ 24% vs. ≈ 4% com probabilidades, como resumem Weber et al., 2018).":
    "<strong>Counting people</strong> instead of using conditional percentages improves Bayesian reasoning, according to a meta-analysis of 35 articles (McDowell &amp; Jacobs, 2017). The effect is real, but it is not magic: on average, only about 1 in 4 people got the answer right even with frequencies (≈ 24% vs. ≈ 4% with probabilities, as summarized by Weber et al., 2018).",
  "<strong>Grades de ícones</strong> melhoraram a compreensão de riscos tanto em pessoas com mais quanto com menos facilidade com números, em dois experimentos pequenos (n = 59 e n = 112; Galesic et al., 2009).":
    "<strong>Icon arrays</strong> improved the understanding of risks both in people with higher and in people with lower numeracy, in two small experiments (n = 59 and n = 112; Galesic et al., 2009).",
  "<strong>Chutar antes de ver</strong>: tentar responder antes de estudar, mesmo errando, melhorou o aprendizado posterior em experimentos de laboratório (Richland et al., 2009). Responder perguntas melhora a retenção de longo prazo mais do que reler (Roediger &amp; Karpicke, 2006).":
    "<strong>Guessing before seeing</strong>: trying to answer before studying, even when wrong, improved later learning in laboratory experiments (Richland et al., 2009). Answering questions improves long-term retention more than rereading (Roediger &amp; Karpicke, 2006).",
  "Esses estudos foram feitos com textos e problemas diferentes dos deste site; o benefício aqui é uma expectativa razoável, não uma garantia.":
    "Those studies used texts and problems different from the ones on this site; a benefit here is a reasonable expectation, not a guarantee.",
  "Próximo passo":
    "Next step",
  "Agora troque \"cão\" por \"exame\" ou \"sinal do exame físico\", e \"passageiro\" por \"paciente\". A Seção 1 mostra por que vários sinais clássicos da medicina se comportam como um cão que senta ao lado de culpados e inocentes na mesma proporção.":
    "Now replace \"dog\" with \"test\" or \"physical examination sign\", and \"passenger\" with \"patient\". Section 1 shows why several classic signs in medicine behave like a dog that sits next to the guilty and the innocent in the same proportion.",
  "Ir para a Seção 1 →":
    "Go to Section 1 →",
  "Fazer a Aula Guiada":
    "Take the Guided Lesson",
  "Por que \"Sinal Positivo = Doença\" é uma ilusão cognitiva":
    "Why \"Positive Sign = Disease\" is a cognitive illusion",
  "Na medicina, <0>nada é patognomônico</0>: todo diagnóstico é uma atualização de probabilidades.":
    "In medicine, <0>nothing is pathognomonic</0>: every diagnosis is an update of probabilities.",
  "Durante mais de um século, o ensino médico perpetuou a \"semiologia romantizada\": a ideia de que certos sinais físicos clássicos (como o Sinal de Brudzinski, o Sinal de Cullen ou a Tríade de Beck) fecham diagnósticos por conta própria. Quando testados pela matemática da Regra de Bayes e por estudos clínicos rigorosos, muitos desses sinais revelam Razões de Verossimilhança próximas de 1,0 — ou seja, não mudam em nada a probabilidade da doença.":
    "For more than a century, medical teaching has perpetuated \"romanticized semiology\": the idea that certain classic physical signs (such as Brudzinski's sign, Cullen's sign or Beck's triad) clinch a diagnosis on their own. When tested against the mathematics of Bayes' rule and rigorous clinical studies, many of these signs turn out to have likelihood ratios close to 1.0 — that is, they do not change the probability of disease at all.",
  "1. Probabilidade Reversa":
    "1. Inverse Probability",
  "Sensibilidade ≠ Valor Preditivo":
    "Sensitivity ≠ Predictive Value",
  "Saber a probabilidade de um doente ter o sinal (<0>P(T+|D+)</0>, dedutivo) não é o mesmo que saber a probabilidade de quem tem o sinal estar doente (<1>P(D+|T+)</1>, indutivo). Confundir os dois gera <em>overdiagnosis</em> (Gonzaga et al., 2024).":
    "Knowing the probability that a diseased person has the sign (<0>P(T+|D+)</0>, deductive) is not the same as knowing the probability that a person with the sign is diseased (<1>P(D+|T+)</1>, inductive). Confusing the two leads to <em>overdiagnosis</em> (Gonzaga et al., 2024).",
  "2. Semiologia Romantizada":
    "2. Romanticized Semiology",
  "Tradição vs. Razão de Verossimilhança":
    "Tradition vs. Likelihood Ratio",
  "Sinais memorizados há décadas frequentemente têm <0>LR+ ≈ 1,0</0>. Numa coorte de pronto-socorro, o Sinal de Brudzinski teve 98% de especificidade, mas apenas 2% de sensibilidade: apareceu em ~2% de quem tinha meningite e em ~2% de quem <em>não</em> tinha (<1>LR+ ≈ 1,0</1>; Nakao et al., 2014). Atenção: esses 2% correspondem a cerca de 1 paciente em 47, então a estimativa é muito imprecisa.":
    "Signs memorized for decades often have an <0>LR+ ≈ 1.0</0>. In an emergency department cohort, Brudzinski's sign had 98% specificity but only 2% sensitivity: it appeared in ~2% of those who had meningitis and in ~2% of those who did <em>not</em> (<1>LR+ ≈ 1.0</1>; Nakao et al., 2014). Caution: that 2% corresponds to about 1 patient in 47, so the estimate is very imprecise.",
  "3. Diagnostic Stewardship":
    "3. Diagnostic Stewardship",
  "Garbage In, Garbage Out":
    "Garbage In, Garbage Out",
  "Mesmo um exame excelente (como o FAN no Lúpus, Se 96% / Sp 86%) pedido sem suspeita clínica (pré-teste 0,05%) faz com que <strong>~99,7% dos resultados positivos sejam alarmes falsos</strong>, disparando viés de ação e cascatas diagnósticas (Gonzaga et al., 2024; Vaughn &amp; Morgan, 2024).":
    "Even an excellent test (such as ANA in lupus, Se 96% / Sp 86%), when ordered without clinical suspicion (pre-test 0.05%), results in <strong>~99.7% of the positive results being false alarms</strong>, triggering action bias and diagnostic cascades (Gonzaga et al., 2024; Vaughn &amp; Morgan, 2024).",
  "A Grande Confusão Cognitiva":
    "The Great Cognitive Confusion",
  "Pensamento Dedutivo vs. Raciocínio Indutivo":
    "Deductive Thinking vs. Inductive Reasoning",
  "Gonzaga et al., 2024":
    "Gonzaga et al., 2024",
  "Clique nos dois caminhos abaixo para ver por que um teste com \"96% de sensibilidade\" não significa 96% de certeza quando dá positivo no consultório:":
    "Click the two paths below to see why a test with \"96% sensitivity\" does not mean 96% certainty when it comes back positive in the clinic:",
  "Caminho Dedutivo (Direto)":
    "Deductive Path (Direct)",
  "Da Doença → Para o Sinal":
    "From Disease → To Sign",
  "Sensibilidade: P(T+ | D+)":
    "Sensitivity: P(T+ | D+)",
  "Caminho Indutivo (Reverso)":
    "Inductive Path (Inverse)",
  "Do Sinal → Para a Doença":
    "From Sign → To Disease",
  "Valor Preditivo: P(D+ | T+)":
    "Predictive Value: P(D+ | T+)",
  "Demonstração Matemática Interativa":
    "Interactive Mathematical Demonstration",
  "A Armadilha da \"Alta Especificidade\" (Se + Sp = 100%)":
    "The \"High Specificity\" Trap (Se + Sp = 100%)",
  "de Alencar et al., 2025":
    "de Alencar et al., 2025",
  "Livros clássicos costumam exaltar sinais com \"98% de especificidade\". Mas o que acontece se o sinal aparece em <strong>2% de quem tem a doença</strong> (Sensibilidade = 2%) e também em <strong>2% de quem não tem</strong> (Especificidade = 98%)? Experimente nos controles. <0>Lembre: \"sem a doença\" não quer dizer \"saudável\"; nos estudos, esse grupo costuma ter outras doenças com sintomas parecidos.</0>":
    "Classic textbooks often praise signs with \"98% specificity\". But what happens if the sign appears in <strong>2% of those who have the disease</strong> (Sensitivity = 2%) and also in <strong>2% of those who do not</strong> (Specificity = 98%)? Try it with the controls. <0>Remember: \"without the disease\" does not mean \"healthy\"; in studies, that group often has other diseases with similar symptoms.</0>",
  "Brudzinski (Se 2%, Sp 98%)":
    "Brudzinski (Se 2%, Sp 98%)",
  "Exemplo do Artigo (Se 12%, Sp 88%)":
    "Example from the Article (Se 12%, Sp 88%)",
  "Rigidez de Nuca (Se 13%, Sp 80%)":
    "Nuchal Rigidity (Se 13%, Sp 80%)",
  "Sinal Útil (Se 85%, Sp 90%)":
    "Useful Sign (Se 85%, Sp 90%)",
  "Sensibilidade (% dos doentes com o sinal):":
    "Sensitivity (% of those with the disease who have the sign):",
  "Especificidade (% de quem não tem a doença e não tem o sinal):":
    "Specificity (% of those without the disease who do not have the sign):",
  "Soma (Se + Sp)":
    "Sum (Se + Sp)",
  "LR+ = Se / (1 - Sp)":
    "LR+ = Se / (1 - Sp)",
  "LR- = (1 - Se) / Sp":
    "LR- = (1 - Se) / Sp",
  "Mesmo os Melhores Sinais: Alta LR+ e Alto Coeficiente Kappa":
    "Even the Best Signs: High LR+ and High Kappa Coefficient",
  "E quando o sinal físico é excelente e altamente reprodutível? A Pré-Teste Baixa ainda vence!":
    "What if the physical sign is excellent and highly reproducible? A Low Pre-Test Probability Still Wins!",
  "Ao contrário da ausculta de B4 (<0>κ = 0,05</0>; Lok et al., 1998) ou do Sinal de Brudzinski (<1>LR+ = 1,00</1>), existem sinais no exame físico com <strong>altíssima Razão de Verossimilhança (<2>LR+</2>)</strong> e <strong>concordância interobservador quase perfeita (<3>κ &gt; 0,85</3>)</strong>. Mas veja o que acontece quando eles são encontrados em um paciente com probabilidade pré-teste muito baixa:":
    "Unlike auscultation of S4 (<0>κ = 0.05</0>; Lok et al., 1998) or Brudzinski's sign (<1>LR+ = 1.00</1>), some physical examination signs have a <strong>very high likelihood ratio (<2>LR+</2>)</strong> and <strong>almost perfect interobserver agreement (<3>κ &gt; 0.85</3>)</strong>. But see what happens when they are found in a patient with a very low pre-test probability:",
  "McGee, Evidence-Based Physical Diagnosis; Shellenberger et al., Cleve Clin J Med 2017":
    "McGee, Evidence-Based Physical Diagnosis; Shellenberger et al., Cleve Clin J Med 2017",
  "LR+ = 44,1":
    "LR+ = 44.1",
  "Kappa κ = 0,85":
    "Kappa κ = 0.85",
  "Expansão Torácica Assimétrica":
    "Asymmetric Chest Expansion",
  "Pneumonia em adultos com tosse aguda (Diehr et al., n=1.819, prevalência 2,6%; McGee). Mais reprodutível que a leitura de infiltrado no RX de tórax (κ = 0,38).":
    "Pneumonia in adults with acute cough (Diehr et al., n=1,819, prevalence 2.6%; McGee). More reproducible than reading an infiltrate on a chest X-ray (κ = 0.38).",
  "LR+ = 8,0":
    "LR+ = 8.0",
  "Kappa κ = 0,92":
    "Kappa κ = 0.92",
  "Refluxo Abdominojugular (+)":
    "Abdominojugular Reflux (+)",
  "Insuficiência cardíaca avaliada pela pressão diastólica final do VE (LR− = 0,3; McGee, via Cleve Clin J Med 2017). Concordância quase perfeita.":
    "Heart failure assessed by left ventricular end-diastolic pressure (LR− = 0.3; McGee, via Cleve Clin J Med 2017). Almost perfect agreement.",
  "Teste diferentes Probabilidades Pré-Teste para este sinal positivo:":
    "Try different Pre-Test Probabilities for this positive sign:",
  "Pré-Teste: 0,10%":
    "Pre-Test: 0.10%",
  "0,1% (Assintomático)":
    "0.1% (Asymptomatic)",
  "0,5% (Rastreio / Check-up)":
    "0.5% (Screening / Check-up)",
  "2,6% (Tosse aguda, Diehr)":
    "2.6% (Acute cough, Diehr)",
  "30,0% (Suspeita Clínica)":
    "30.0% (Clinical Suspicion)",
  "Resultado com Sinal Presente (+)":
    "Result with Sign Present (+)",
  "Prob. Pós-Teste (VPP)":
    "Post-Test Prob. (PPV)",
  "Chance real da doença":
    "Actual chance of disease",
  "Positivos que são alarme falso":
    "Positives that are false alarms",
  "Alarme falso!":
    "False alarm!",
  "Os pré-testes de 0,1% e 0,5% são <strong>extrapolações ilustrativas</strong>: os LRs foram medidos em pacientes com sintomas, e o desempenho de um sinal pode mudar em outra população (viés de espectro). Um sinal com especificidade de exatamente 100% (LR+ infinito) levaria a 100% de pós-teste; o argumento vale para LRs <em>finitos</em>, que são o que a pesquisa clínica encontra.":
    "The pre-test values of 0.1% and 0.5% are <strong>illustrative extrapolations</strong>: the LRs were measured in patients with symptoms, and the performance of a sign can change in another population (spectrum bias). A sign with a specificity of exactly 100% (infinite LR+) would lead to a post-test probability of 100%; the argument holds for <em>finite</em> LRs, which are what clinical research finds.",
  "Ver este Cenário no Nomograma de Fagan →":
    "See this Scenario on the Fagan Nomogram →",
  "Regra de Bolso à Beira do Leito":
    "Bedside Rule of Thumb",
  "Quanto uma Razão de Verossimilhança (LR) realmente muda a probabilidade?":
    "How much does a Likelihood Ratio (LR) really change the probability?",
  "Fonte: Steven McGee, J Gen Intern Med 2002;17(8):646–9":
    "Source: Steven McGee, J Gen Intern Med 2002;17(8):646–9",
  "Para probabilidades pré-teste entre 10% e 90% (a porção quase linear da curva logística), você não precisa de calculadora para estimar o impacto de um achado clínico: basta lembrar dos números <strong>15%, 30% e 45%</strong>. É uma <em>aproximação</em> (erro de até ~10 pontos percentuais); o simulador mostra o valor exato a partir de um pré-teste de 50%. Clique em qualquer faixa:":
    "For pre-test probabilities between 10% and 90% (the almost linear portion of the logistic curve), you do not need a calculator to estimate the impact of a clinical finding: just remember the numbers <strong>15%, 30% and 45%</strong>. It is an <em>approximation</em> (error of up to ~10 percentage points); the simulator shows the exact value starting from a pre-test probability of 50%. Click any range:",
  "LR = 0,1":
    "LR = 0.1",
  "Quase exclui":
    "Almost rules out",
  "LR = 0,2":
    "LR = 0.2",
  "Redução forte":
    "Large decrease",
  "LR = 0,5":
    "LR = 0.5",
  "Redução modesta":
    "Modest decrease",
  "LR = 1,0":
    "LR = 1.0",
  "Não muda a probabilidade (LR ≈ 1)":
    "Does not change the probability (LR ≈ 1)",
  "LR = 2,0":
    "LR = 2.0",
  "Aumento modesto":
    "Modest increase",
  "LR = 5,0":
    "LR = 5.0",
  "Aumento forte":
    "Large increase",
  "LR = 10,0":
    "LR = 10.0",
  "Forte confirmação":
    "Strong confirmation",
  "Exercícios com correção":
    "Exercises with feedback",
  "Sinais, LR e concordância (5 questões)":
    "Signs, LRs and agreement (5 questions)",
  "Antes de olhar a resposta, tente fazer a conta com odds. Cada alternativa errada explica de onde vem o erro.":
    "Before looking at the answer, try doing the calculation with odds. Each wrong option explains where the mistake comes from.",
  "Laboratório de Probabilidade Clínica":
    "Clinical Probability Laboratory",
  "Simulador Bayesiano, Nomograma de Fagan &amp; Matriz de 100 Pacientes":
    "Bayesian Simulator, Fagan Nomogram &amp; 100-Patient Grid",
  "Escolher Sinal ou Exame:":
    "Choose a Sign or Test:",
  "Modo de visualização do simulador":
    "Simulator view mode",
  "Passo a passo":
    "Step by step",
  "Ver tudo":
    "See everything",
  "Escolher visualização":
    "Choose a view",
  "Visualização anterior":
    "Previous view",
  "Próxima visualização":
    "Next view",
  "1. Parâmetros de Entrada":
    "1. Input Parameters",
  "Sinal Presente (+)":
    "Sign Present (+)",
  "Sinal Ausente (-)":
    "Sign Absent (-)",
  "Probabilidade Pré-Teste (<0>P(D+)</0>)":
    "Pre-Test Probability (<0>P(D+)</0>)",
  "Probabilidade pré-teste (escala logarítmica)":
    "Pre-test probability (logarithmic scale)",
  "Escala logarítmica (de 0,01% a 99,5%), para que valores muito baixos, como os de rastreio, possam ser escolhidos.":
    "Logarithmic scale (from 0.01% to 99.5%), so that very low values, such as those in screening, can be chosen.",
  "Rastreio Raro (0,05%)":
    "Rare, Screening (0.05%)",
  "Baixa (10%)":
    "Low (10%)",
  "Moderada (30%)":
    "Moderate (30%)",
  "Alta (70%)":
    "High (70%)",
  "Sensibilidade (<0>P(T+|D+)</0>)":
    "Sensitivity (<0>P(T+|D+)</0>)",
  "Sensibilidade":
    "Sensitivity",
  "Proporção de pacientes <strong>com a doença</strong> que apresentam o sinal positivo.":
    "Proportion of patients <strong>with the disease</strong> who have the sign (positive result).",
  "Especificidade (<0>P(T-|D-)</0>)":
    "Specificity (<0>P(T-|D-)</0>)",
  "Especificidade":
    "Specificity",
  "Proporção de pessoas <strong>sem a doença</strong> (não necessariamente saudáveis) que têm resultado negativo. Taxa de falso-positivo (1 − Sp) = <0>2,0%</0>.":
    "Proportion of people <strong>without the disease</strong> (not necessarily healthy) who have a negative result. False-positive rate (1 − Sp) = <0>2.0%</0>.",
  "Razões de Verossimilhança Calculadas":
    "Calculated Likelihood Ratios",
  "LR+ (Sinal Presente)":
    "LR+ (Sign Present)",
  "Se / (1 - Sp)":
    "Se / (1 - Sp)",
  "LR- (Sinal Ausente)":
    "LR- (Sign Absent)",
  "(1 - Se) / Sp":
    "(1 - Se) / Sp",
  "2. Impacto na Probabilidade Pós-Teste":
    "2. Impact on the Post-Test Probability",
  "Pré-Teste P(D+)":
    "Pre-Test P(D+)",
  "Suspeita inicial":
    "Initial suspicion",
  "Pós-Teste se POSITIVO (VPP)":
    "Post-Test if POSITIVE (PPV)",
  "Pós-Teste se NEGATIVO (1 - VPN)":
    "Post-Test if NEGATIVE (1 - NPV)",
  "0% (Excluído)":
    "0% (Ruled out)",
  "Limiar de teste (ex.: 15%)":
    "Test threshold (e.g., 15%)",
  "Limiar de tratamento (ex.: 80%)":
    "Treatment threshold (e.g., 80%)",
  "Limiar de Teste":
    "Test Threshold",
  "Limiar de Tratamento":
    "Treatment Threshold",
  "Limiares meramente ilustrativos: na prática, eles dependem dos riscos e benefícios do teste e do tratamento de <em>cada</em> doença (Pauker &amp; Kassirer, 1980).":
    "These thresholds are purely illustrative: in practice they depend on the risks and benefits of testing and treating <em>each</em> disease (Pauker &amp; Kassirer, 1980).",
  "Limites deste modelo":
    "Limits of this model",
  "• Sensibilidade, especificidade e LR são <strong>estimativas com incerteza</strong>; em estudos pequenos, o intervalo de confiança pode ser enorme.":
    "• Sensitivity, specificity and LRs are <strong>estimates with uncertainty</strong>; in small studies, the confidence interval can be enormous.",
  "• Eles dependem da <strong>população estudada</strong> (efeito de espectro; Leeflang et al., 2009): o LR medido num pronto-socorro pode não valer num check-up.":
    "• They depend on the <strong>population studied</strong> (spectrum effect; Leeflang et al., 2009): an LR measured in an emergency department may not hold in a check-up.",
  "• Só é válido <strong>multiplicar LRs</strong> de achados diferentes se eles forem independentes entre si, o que quase nunca é o caso para sinais que medem a mesma coisa.":
    "• It is only valid to <strong>multiply the LRs</strong> of different findings if they are independent of each other, which is almost never the case for signs that measure the same thing.",
  "3. Nomograma de Fagan Interativo (NEJM, 1975)":
    "3. Interactive Fagan Nomogram (NEJM, 1975)",
  "Ligue o pré-teste (esquerda) ao LR (meio) com uma régua: onde ela cruza a escala da direita está o pós-teste. Linha verde = resultado positivo (LR+); linha tracejada âmbar = resultado negativo (LR−).":
    "Connect the pre-test probability (left) to the LR (middle) with a ruler: where it crosses the scale on the right is the post-test probability. Green line = positive result (LR+); dashed amber line = negative result (LR−).",
  "<0></0> Positivo (LR+)":
    "<0></0> Positive (LR+)",
  "<0></0> Negativo (LR-)":
    "<0></0> Negative (LR-)",
  "Nomograma de Fagan Interativo":
    "Interactive Fagan Nomogram",
  "4. Frequências Naturais (Em <0>1.000</0> Pessoas Testadas)":
    "4. Natural Frequencies (Out of <0>1,000</0> People Tested)",
  "Contar pessoas em vez de usar porcentagens ajuda estudantes de medicina a acertar mais rápido (Binder et al., 2021)":
    "Counting people instead of using percentages helps medical students get the right answer faster (Binder et al., 2021)",
  "Grade de 100 pontos":
    "Grid of 100 dots",
  "<0></0> Verdadeiro +":
    "<0></0> True +",
  "Doentes com sinal":
    "Disease, with sign",
  "<0></0> Falso + (Alarme)":
    "<0></0> False + (Alarm)",
  "Sem a doença, c/ sinal":
    "No disease, with sign",
  "<0></0> Falso - (Perdido)":
    "<0></0> False - (Missed)",
  "Doentes sem sinal":
    "Disease, without sign",
  "<0></0> Verdadeiro -":
    "<0></0> True -",
  "Sem a doença, s/ sinal":
    "No disease, without sign",
  "5. Curva de Bayes: Pré-Teste vs. Pós-Teste":
    "5. Bayes Curve: Pre-Test vs. Post-Test",
  "Quanto mais próxima da linha diagonal tracejada (LR = 1,0), menos o achado muda a probabilidade.":
    "The closer to the dashed diagonal line (LR = 1.0), the less the finding changes the probability.",
  "O ponto azul marca o cenário atual. Repare na curvatura: quando a probabilidade pré-teste está muito próxima de 0% (rastreio sem indicação) ou de 100%, até exames com boa acurácia geram valores preditivos que surpreendem.":
    "The blue dot marks the current scenario. Notice the curvature: when the pre-test probability is very close to 0% (screening without an indication) or to 100%, even tests with good accuracy produce surprising predictive values.",
  "Odds, razão de verossimilhança e sinais clínicos (5 questões)":
    "Odds, likelihood ratios and clinical signs (5 questions)",
  "Use o simulador acima para conferir as contas. Cada resposta errada explica o erro mais comum por trás dela.":
    "Use the simulator above to check the calculations. Each wrong answer explains the most common mistake behind it.",
  "Evidência vs. Dogma Histórico":
    "Evidence vs. Historical Dogma",
  "Catálogo da Semiologia Romantizada &amp; Exames Clínicos":
    "Catalog of Romanticized Semiology &amp; Clinical Tests",
  "Tema inspirado em <em>Romanticised semiology</em> (de Alencar, da Silva &amp; Borin, <em>BMJ EBM</em>, um comentário curto). Os números vêm das fontes primárias citadas em cada card (estudos clínicos e revisões da série <em>JAMA Rational Clinical Examination</em>). Quando um valor foi <strong>suposto para fins didáticos</strong>, o card avisa. Clique em qualquer card para simular seu efeito no Nomograma de Fagan.":
    "Theme inspired by <em>Romanticised semiology</em> (de Alencar, da Silva &amp; Borin, <em>BMJ EBM</em>, a short commentary). The numbers come from the primary sources cited on each card (clinical studies and reviews from the <em>JAMA Rational Clinical Examination</em> series). When a value was <strong>assumed for teaching purposes</strong>, the card says so. Click any card to simulate its effect on the Fagan nomogram.",
  "Todos (14)":
    "All (14)",
  "LR ≈ 1,0 / Sem Utilidade Demonstrada":
    "LR ≈ 1.0 / No Demonstrated Usefulness",
  "Tradição Supervalorizada":
    "Overrated Tradition",
  "Dependentes do Contexto":
    "Context-Dependent",
  "O Ponto Cego da Semiologia: Concordância Interobservador (Estatística Kappa)":
    "The Blind Spot of Semiology: Interobserver Agreement (Kappa Statistic)",
  "Lok et al., Chest 1998; McGee via Cleve Clin J Med 2017":
    "Lok et al., Chest 1998; McGee via Cleve Clin J Med 2017",
  "Para que uma Razão de Verossimilhança funcione, dois médicos diferentes examinando o mesmo paciente precisam concordar se o sinal está presente ou ausente. O <strong>Kappa (κ)</strong> mede essa concordância além do acaso: 0 = igual ao acaso, 1 = concordância perfeita. No estudo de Lok et al. (1998), com 46 pacientes, 8 examinadores e fonocardiograma como padrão-ouro, a concordância foi de <strong>κ = 0,18 para B3 (S3)</strong> e de apenas <strong>κ = 0,05 para B4 (S4)</strong>, \"pouco melhor que o acaso\", e não melhorou com a experiência do examinador. Outros estudos relatam valores de κ para B3 muito variáveis (de −0,17 a 0,84, segundo McGee), o que por si só mostra quanto esse achado é instável.":
    "For a likelihood ratio to work, two different physicians examining the same patient need to agree on whether the sign is present or absent. <strong>Kappa (κ)</strong> measures this agreement beyond chance: 0 = same as chance, 1 = perfect agreement. In the study by Lok et al. (1998), with 46 patients, 8 examiners and phonocardiography as the gold standard, agreement was <strong>κ = 0.18 for S3</strong> and only <strong>κ = 0.05 for S4</strong>, \"little better than chance\", and it did not improve with examiner experience. Other studies report highly variable κ values for S3 (from −0.17 to 0.84, according to McGee), which in itself shows how unstable this finding is.",
  "Lendo a evidência dos sinais clássicos (5 questões)":
    "Reading the evidence on classic signs (5 questions)",
  "Use os cartões acima, incluindo as barras de intervalo de confiança, para responder.":
    "Use the cards above, including the confidence interval bars, to answer.",
  "Raciocínio Clínico Sequencial":
    "Sequential Clinical Reasoning",
  "Jornadas Diagnósticas Interativas: Como os Sinais Modificam (ou Não) a Conduta":
    "Interactive Diagnostic Journeys: How Signs Change (or Do Not Change) Management",
  "Escolha um dos 4 cenários, baseados nos artigos da Seção 5, e adicione achados passo a passo para ver a probabilidade se deslocar entre o <strong>Limiar de Teste</strong> e o <strong>Limiar de Tratamento</strong>. Os limiares de cada caso são <em>ilustrativos</em>.":
    "Choose one of the 4 scenarios, based on the articles in Section 5, and add findings step by step to see the probability move between the <strong>Test Threshold</strong> and the <strong>Treatment Threshold</strong>. The thresholds in each case are <em>illustrative</em>.",
  "Caso 1 • Gonzaga et al. (2024)":
    "Case 1 • Gonzaga et al. (2024)",
  "O Dilema do FAN no Lúpus (LES)":
    "The ANA Dilemma in Lupus (SLE)",
  "Rastreio (0,05%) vs. Suspeita Clínica (30%)":
    "Screening (0.05%) vs. Clinical Suspicion (30%)",
  "Caso 2 • Nakao (2014) / de Alencar":
    "Case 2 • Nakao (2014) / de Alencar",
  "Suspeita de Meningite no PS":
    "Suspected Meningitis in the ED",
  "Por que Brudzinski e Kernig negativos não excluem nada":
    "Why negative Brudzinski's and Kernig's signs rule out nothing",
  "Caso 3 • Roy (2007) / Stolz (2017)":
    "Case 3 • Roy (2007) / Stolz (2017)",
  "Derrame Pericárdico &amp; A Ilusão da Tríade de Beck":
    "Pericardial Effusion &amp; The Illusion of Beck's Triad",
  "Por que o pulso paradoxal ajuda mais que a tríade":
    "Why pulsus paradoxus helps more than the triad",
  "Caso 4 • Lachs (1992) / Vaughn (2023)":
    "Case 4 • Lachs (1992) / Vaughn (2023)",
  "Bacteriúria &amp; Diagnostic Stewardship":
    "Bacteriuria &amp; Diagnostic Stewardship",
  "Efeito de espectro e por que não pedir o exame":
    "Spectrum effect and why not to order the test",
  "Decisão clínica com probabilidades (5 questões)":
    "Clinical decisions with probabilities (5 questions)",
  "Os números vêm dos casos acima. Confira as contas no simulador da Seção 2 se quiser.":
    "The numbers come from the cases above. Check the calculations in the Section 2 simulator if you like.",
  "Fundamentação Científica":
    "Scientific Foundation",
  "Artigos Base &amp; Literatura de Referência":
    "Core Articles &amp; Reference Literature",
  "Os números desta aplicação vêm das publicações abaixo. Quando uma fonte reporta apenas parte dos dados (por exemplo, só a sensibilidade, ou só o LR), o valor complementar usado nos simuladores é <strong>uma suposição didática</strong>, sinalizada no card correspondente da Seção 3. Para estudos pequenos, lembre que as estimativas têm intervalos de confiança largos.":
    "The numbers in this application come from the publications below. When a source reports only part of the data (for example, only the sensitivity, or only the LR), the complementary value used in the simulators is <strong>an assumption made for teaching purposes</strong>, flagged on the corresponding card in Section 3. For small studies, remember that the estimates have wide confidence intervals.",
  "BMJ Evidence-Based Medicine • 31(6):425–426 (comentário)":
    "BMJ Evidence-Based Medicine • 31(6):425–426 (commentary)",
  "Romanticised semiology":
    "Romanticised semiology",
  "<strong>Autores:</strong> José Nunes de Alencar, Pedro Henrique Brandão da Silva, Vitor Borin (Instituto Dante Pazzanese, UFF, HC-FMUSP). <0>doi:10.1136/bmjebm-2025-113664</0>":
    "<strong>Authors:</strong> José Nunes de Alencar, Pedro Henrique Brandão da Silva, Vitor Borin (Instituto Dante Pazzanese, UFF, HC-FMUSP). <0>doi:10.1136/bmjebm-2025-113664</0>",
  "Critica a transmissão acrítica de sinais históricos (Sinal de Cullen, Tríade de Beck, Sinal de Rovsing, Sinal de Brudzinski), mostra por que <0>Se + Sp = 100%</0> implica <1>LR+ = LR− = 1,0</1> (o achado não muda a probabilidade) e discute vieses cognitivos (representatividade, ancoragem, disponibilidade) e baixa concordância interobservador. É um texto de opinião curto: os dados vêm das fontes primárias listadas abaixo.":
    "Criticizes the uncritical transmission of historical signs (Cullen's sign, Beck's triad, Rovsing's sign, Brudzinski's sign), shows why <0>Se + Sp = 100%</0> implies <1>LR+ = LR− = 1.0</1> (the finding does not change the probability) and discusses cognitive biases (representativeness, anchoring, availability) and low interobserver agreement. It is a short opinion piece: the data come from the primary sources listed below.",
  "Journal of Evidence-Based Healthcare • 2024;6:e5903":
    "Journal of Evidence-Based Healthcare • 2024;6:e5903",
  "When math legitimizes knowledge: a step by step approach to Bayes’ rule in diagnostic reasoning":
    "When math legitimizes knowledge: a step by step approach to Bayes’ rule in diagnostic reasoning",
  "<strong>Autores:</strong> Yung Bruno de Mello Gonzaga, André Demambre Bacchi, Vitor Borin Pardo de Souza.":
    "<strong>Authors:</strong> Yung Bruno de Mello Gonzaga, André Demambre Bacchi, Vitor Borin Pardo de Souza.",
  "Demonstra passo a passo a derivação da Regra de Bayes para VPP e VPN, diferenciando probabilidade direta/dedutiva (<0>P(T+|D+)</0>) de probabilidade reversa/indutiva (<1>P(D+|T+)</1>). Ilustra com o teste FAN (título 1:160, Se 96%, Sp 86%) no Lúpus Eritematoso Sistêmico: em rastreio assintomático (prevalência 0,05%), o VPP é de apenas 0,3% (99,7% falso-positivo), enquanto em paciente com suspeita clínica (pré-teste 30%), o VPP salta para 74,6% e o VPN para 98%.":
    "Demonstrates step by step the derivation of Bayes' rule for PPV and NPV, distinguishing direct/deductive probability (<0>P(T+|D+)</0>) from inverse/inductive probability (<1>P(D+|T+)</1>). It illustrates this with the ANA test (titer 1:160, Se 96%, Sp 86%) in systemic lupus erythematosus: in asymptomatic screening (prevalence 0.05%), the PPV is only 0.3% (99.7% false positives), whereas in a patient with clinical suspicion (pre-test 30%), the PPV jumps to 74.6% and the NPV to 98%.",
  "Journal of Hospital Medicine • 2024;19(7):644–647 (editorial)":
    "Journal of Hospital Medicine • 2024;19(7):644–647 (editorial)",
  "Diagnostic stewardship: Improving use of diagnostic tests for better quality and value in hospital medicine":
    "Diagnostic stewardship: Improving use of diagnostic tests for better quality and value in hospital medicine",
  "<strong>Autores:</strong> Valerie M. Vaughn, Daniel J. Morgan (University of Utah, University of Maryland). <0>doi:10.1002/jhm.13321</0>":
    "<strong>Authors:</strong> Valerie M. Vaughn, Daniel J. Morgan (University of Utah, University of Maryland). <0>doi:10.1002/jhm.13321</0>",
  "Explica como mais de 14 bilhões de testes anuais nos EUA geram cascatas diagnósticas e <em>overdiagnosis</em> quando solicitados em populações de baixa probabilidade pré-teste. Destaca o <strong>viés de ação</strong> (<em>action bias</em>) diante de resultados positivos e defende intervenções pré-analíticas de <em>diagnostic stewardship</em>. O estudo primário dos 46 hospitais é Vaughn et al., JAMA Intern Med 2023 (abaixo).":
    "Explains how more than 14 billion tests a year in the US generate diagnostic cascades and <em>overdiagnosis</em> when ordered in populations with a low pre-test probability. It highlights the <strong>bias toward action</strong> (<em>action bias</em>) in the face of positive results and argues for pre-analytical <em>diagnostic stewardship</em> interventions. The primary study of the 46 hospitals is Vaughn et al., JAMA Intern Med 2023 (below).",
  "Journal of Clinical Epidemiology • 2009;62:5–12":
    "Journal of Clinical Epidemiology • 2009;62:5–12",
  "Diagnostic test accuracy may vary with prevalence: implications for evidence-based diagnosis":
    "Diagnostic test accuracy may vary with prevalence: implications for evidence-based diagnosis",
  "<strong>Autores:</strong> Mariska M.G. Leeflang, Patrick M.M. Bossuyt, Les Irwig (University of Amsterdam, University of Sydney).":
    "<strong>Authors:</strong> Mariska M.G. Leeflang, Patrick M.M. Bossuyt, Les Irwig (University of Amsterdam, University of Sydney).",
  "Desmistifica a crença de que Sensibilidade e Especificidade são propriedades fixas e imutáveis: mecanismos clínicos (espectro de pacientes, filtro de referência, expectativa do leitor) e artefatuais (viés de verificação, padrão-ouro imperfeito) fazem a acurácia variar conforme a prevalência (ex.: fita reagente de urina com sensibilidade de 56% em pacientes com baixa suspeita clínica, ≤ 50%, vs. 92% nos de alta suspeita, &gt; 50%; Lachs et al., 1992).":
    "Dispels the belief that sensitivity and specificity are fixed, immutable properties: clinical mechanisms (patient spectrum, referral filter, reader expectation) and artifactual ones (verification bias, imperfect gold standard) make accuracy vary with prevalence (e.g., a urine dipstick with a sensitivity of 56% in patients with low clinical suspicion, ≤ 50%, vs. 92% in those with high suspicion, &gt; 50%; Lachs et al., 1992).",
  "Fontes Primárias Utilizadas nos Simuladores":
    "Primary Sources Used in the Simulators",
  "<strong>Nakao JH, Jafri FN, Shah K, Newman DH.</strong> <em>Jolt accentuation of headache and other clinical signs: poor predictors of meningitis in adults.</em> Am J Emerg Med. 2014;32(1):24–8. Coorte prospectiva, 2 prontos-socorros, n = 230, dos quais 47 (20%) com pleocitose (só 3 com cultura positiva). Contagens da Tabela 2 (com / sem pleocitose): Brudzinski 1/47 e 4/182; Kernig 1/47 e 5/182; rigidez de nuca 6/47 e 37/182; <em>jolt</em> 9/43 e 28/154 (só em quem tinha cefaleia). Com 1 paciente em 47, o IC 95% da Se vai de ≈ 0,4% a 11% (Wilson). Os IC de sensibilidade da Tabela 3 do artigo (ex.: Kernig 2% [0–4]) só se reproduzem usando o n total (229) no lugar dos 47 doentes, por isso parecem estreitos demais. O resumo fala em \"valor preditivo positivo moderado\" para Kernig, Brudzinski e rigidez, mas a Tabela 3 mostra LR+ de 0,8, 1,0 e 0,6 para pleocitose; LR+ maiores (2,9 e 3,6) aparecem só para pleocitose moderada (Tabela 4, com 15 pacientes). <0>doi:10.1016/j.ajem.2013.09.012</0>":
    "<strong>Nakao JH, Jafri FN, Shah K, Newman DH.</strong> <em>Jolt accentuation of headache and other clinical signs: poor predictors of meningitis in adults.</em> Am J Emerg Med. 2014;32(1):24–8. Prospective cohort, 2 emergency departments, n = 230, of whom 47 (20%) had pleocytosis (only 3 with a positive culture). Counts from Table 2 (with / without pleocytosis): Brudzinski 1/47 and 4/182; Kernig 1/47 and 5/182; nuchal rigidity 6/47 and 37/182; <em>jolt</em> 9/43 and 28/154 (only in those with headache). With 1 patient in 47, the 95% CI of the Se runs from ≈ 0.4% to 11% (Wilson). The sensitivity CIs in Table 3 of the article (e.g., Kernig 2% [0–4]) can only be reproduced by using the total n (229) instead of the 47 patients with pleocytosis, which is why they look too narrow. The abstract speaks of a \"moderate positive\" predictive value for Kernig, Brudzinski and nuchal rigidity, but Table 3 shows LR+ values of 0.8, 1.0 and 0.6 for pleocytosis; higher LR+ values (2.9 and 3.6) appear only for moderate pleocytosis (Table 4, with 15 patients). <0>doi:10.1016/j.ajem.2013.09.012</0>",
  "<strong>Lok CE, Morgan CD, Ranganathan N.</strong> <em>The accuracy and interobserver agreement in detecting the \"gallop sounds\" by cardiac auscultation.</em> Chest. 1998;114(5):1283–8. κ de S4 = 0,05; κ de S3 = 0,18. <0>doi:10.1378/chest.114.5.1283</0>":
    "<strong>Lok CE, Morgan CD, Ranganathan N.</strong> <em>The accuracy and interobserver agreement in detecting the \"gallop sounds\" by cardiac auscultation.</em> Chest. 1998;114(5):1283–8. κ for S4 = 0.05; κ for S3 = 0.18. <0>doi:10.1378/chest.114.5.1283</0>",
  "<strong>Roy CL, Minor MA, Brookhart MA, Choudhry NK.</strong> <em>Does this patient with a pericardial effusion have cardiac tamponade?</em> JAMA. 2007;297(16):1810–8. Sensibilidades: hipotensão 26%, bulhas abafadas 28%, pressão venosa jugular elevada 76%. A revisão não reporta especificidades para esses achados. <0>doi:10.1001/jama.297.16.1810</0>":
    "<strong>Roy CL, Minor MA, Brookhart MA, Choudhry NK.</strong> <em>Does this patient with a pericardial effusion have cardiac tamponade?</em> JAMA. 2007;297(16):1810–8. Sensitivities: hypotension 26%, muffled heart sounds 28%, elevated jugular venous pressure 76%. The review does not report specificities for these findings. <0>doi:10.1001/jama.297.16.1810</0>",
  "<strong>Stolz L, Valenzuela J, Situ-LaCasse E, et al.</strong> <em>Clinical and historical features of emergency department patients with pericardial effusions.</em> World J Emerg Med. 2017;8(1):29–33. Estudo retrospectivo com 153 pacientes com derrame; nenhum tinha a tríade de Beck completa. Sensibilidade da tríade para tamponamento: 0% (IC 95% 0–19,4%). <0>doi:10.5847/wjem.j.1920-8642.2017.01.005</0>":
    "<strong>Stolz L, Valenzuela J, Situ-LaCasse E, et al.</strong> <em>Clinical and historical features of emergency department patients with pericardial effusions.</em> World J Emerg Med. 2017;8(1):29–33. Retrospective study of 153 patients with effusion; none had the complete Beck's triad. Sensitivity of the triad for tamponade: 0% (95% CI 0–19.4%). <0>doi:10.5847/wjem.j.1920-8642.2017.01.005</0>",
  "<strong>Trowbridge RL, Rutkowski NK, Shojania KG.</strong> <em>Does this patient have acute cholecystitis?</em> JAMA. 2003;289(1):80–6. Sinal de Murphy: LR+ 2,8 (IC 95% 0,8–8,6). <0>doi:10.1001/jama.289.1.80</0>":
    "<strong>Trowbridge RL, Rutkowski NK, Shojania KG.</strong> <em>Does this patient have acute cholecystitis?</em> JAMA. 2003;289(1):80–6. Murphy's sign: LR+ 2.8 (95% CI 0.8–8.6). <0>doi:10.1001/jama.289.1.80</0>",
  "<strong>D’Arcy CA, McGee S.</strong> <em>Does this patient have carpal tunnel syndrome?</em> JAMA. 2000;283(23):3110–7. Phalen e Tinel com pouco ou nenhum valor diagnóstico; hipoalgesia no território do mediano LR 3,1. <0>doi:10.1001/jama.283.23.3110</0>":
    "<strong>D’Arcy CA, McGee S.</strong> <em>Does this patient have carpal tunnel syndrome?</em> JAMA. 2000;283(23):3110–7. Phalen and Tinel signs with little or no diagnostic value; hypalgesia in the median nerve territory LR 3.1. <0>doi:10.1001/jama.283.23.3110</0>",
  "<strong>Leuchten N, Hoyer A, Brinks R, et al.</strong> <em>Performance of antinuclear antibodies for classifying systemic lupus erythematosus.</em> Arthritis Care Res. 2018;70(3):428–38. FAN 1:160: Se 95,8%, Sp 86,2%. <0>doi:10.1002/acr.23292</0>":
    "<strong>Leuchten N, Hoyer A, Brinks R, et al.</strong> <em>Performance of antinuclear antibodies for classifying systemic lupus erythematosus.</em> Arthritis Care Res. 2018;70(3):428–38. ANA 1:160: Se 95.8%, Sp 86.2%. <0>doi:10.1002/acr.23292</0>",
  "<strong>Lachs MS, Nachamkin I, Edelstein PH, et al.</strong> <em>Spectrum bias in the evaluation of diagnostic tests: lessons from the rapid dipstick test for urinary tract infection.</em> Ann Intern Med. 1992;117(2):135–40. Padrão-ouro: urocultura &gt; 10⁵ UFC/mL. Sensibilidade de 92% com probabilidade clínica &gt; 50% (n = 107) e de 56% com ≤ 50% (n = 259). <0>doi:10.7326/0003-4819-117-2-135</0>":
    "<strong>Lachs MS, Nachamkin I, Edelstein PH, et al.</strong> <em>Spectrum bias in the evaluation of diagnostic tests: lessons from the rapid dipstick test for urinary tract infection.</em> Ann Intern Med. 1992;117(2):135–40. Gold standard: urine culture &gt; 10⁵ CFU/mL. Sensitivity of 92% with a clinical probability &gt; 50% (n = 107) and of 56% with ≤ 50% (n = 259). <0>doi:10.7326/0003-4819-117-2-135</0>",
  "<strong>Vaughn VM, Gupta A, Petty LA, et al.</strong> <em>A statewide quality initiative to reduce unnecessary antibiotic treatment of asymptomatic bacteriuria.</em> JAMA Intern Med. 2023;183(9):933–41. 46 hospitais de Michigan: o uso de antibiótico relacionado à bacteriúria assintomática caiu de 29,1% para 17,1%, associado à redução de uroculturas desnecessárias. <0>doi:10.1001/jamainternmed.2023.2749</0>":
    "<strong>Vaughn VM, Gupta A, Petty LA, et al.</strong> <em>A statewide quality initiative to reduce unnecessary antibiotic treatment of asymptomatic bacteriuria.</em> JAMA Intern Med. 2023;183(9):933–41. 46 Michigan hospitals: antibiotic use related to asymptomatic bacteriuria fell from 29.1% to 17.1%, associated with a reduction in unnecessary urine cultures. <0>doi:10.1001/jamainternmed.2023.2749</0>",
  "<strong>Diehr P, Wood RW, Bushyhead J, et al.</strong> <em>Prediction of pneumonia in outpatients with acute cough.</em> J Chronic Dis. 1984;37(3):215–25. 1.819 pacientes ambulatoriais com tosse; 2,6% com pneumonia. <0>doi:10.1016/0021-9681(84)90149-8</0>":
    "<strong>Diehr P, Wood RW, Bushyhead J, et al.</strong> <em>Prediction of pneumonia in outpatients with acute cough.</em> J Chronic Dis. 1984;37(3):215–25. 1,819 outpatients with cough; 2.6% with pneumonia. <0>doi:10.1016/0021-9681(84)90149-8</0>",
  "<strong>Shellenberger RA, Balakrishnan B, Avula S, et al.</strong> <em>Diagnostic value of the physical examination in patients with dyspnea.</em> Cleve Clin J Med. 2017;84(12):943. Expansão torácica assimétrica LR+ 44,1 e κ 0,85; refluxo abdominojugular LR+ 8,0, LR− 0,3 e κ 0,92 (citando McGee). <0>https://www.ccjm.org/content/84/12/943</0>":
    "<strong>Shellenberger RA, Balakrishnan B, Avula S, et al.</strong> <em>Diagnostic value of the physical examination in patients with dyspnea.</em> Cleve Clin J Med. 2017;84(12):943. Asymmetric chest expansion LR+ 44.1 and κ 0.85; abdominojugular reflux LR+ 8.0, LR− 0.3 and κ 0.92 (citing McGee). <0>https://www.ccjm.org/content/84/12/943</0>",
  "<strong>Ambesh P, Obiagwu C, Shetty V.</strong> <em>Homan’s sign for deep vein thrombosis: a grain of salt?</em> Indian Heart J. 2017 (carta). O sinal aparece em ~1/3 dos pacientes com TVP confirmada e em 21% dos sem TVP. <0>https://pmc.ncbi.nlm.nih.gov/articles/PMC5485383</0>":
    "<strong>Ambesh P, Obiagwu C, Shetty V.</strong> <em>Homan’s sign for deep vein thrombosis: a grain of salt?</em> Indian Heart J. 2017 (letter). The sign appears in ~1/3 of patients with confirmed DVT and in 21% of those without DVT. <0>https://pmc.ncbi.nlm.nih.gov/articles/PMC5485383</0>",
  "<strong>McGee S.</strong> <em>Simplifying likelihood ratios.</em> J Gen Intern Med. 2002;17(8):646–9. Regra de bolso para pré-teste entre 10% e 90%: LR 2/5/10 → +15/+30/+45 pontos; LR 0,5/0,2/0,1 → −15/−30/−45.":
    "<strong>McGee S.</strong> <em>Simplifying likelihood ratios.</em> J Gen Intern Med. 2002;17(8):646–9. Rule of thumb for pre-test probabilities between 10% and 90%: LR 2/5/10 → +15/+30/+45 points; LR 0.5/0.2/0.1 → −15/−30/−45.",
  "<strong>Fagan TJ.</strong> <em>Nomogram for Bayes’s theorem.</em> N Engl J Med. 1975;293(5):257. <0>doi:10.1056/NEJM197507312930513</0>":
    "<strong>Fagan TJ.</strong> <em>Nomogram for Bayes’s theorem.</em> N Engl J Med. 1975;293(5):257. <0>doi:10.1056/NEJM197507312930513</0>",
  "<strong>Pauker SG, Kassirer JP.</strong> <em>The threshold approach to clinical decision making.</em> N Engl J Med. 1980;302(20):1109–17. <0>doi:10.1056/NEJM198005153022003</0>":
    "<strong>Pauker SG, Kassirer JP.</strong> <em>The threshold approach to clinical decision making.</em> N Engl J Med. 1980;302(20):1109–17. <0>doi:10.1056/NEJM198005153022003</0>",
  "<strong>Binder K, Krauss S, Schmidmaier R, Braun LT.</strong> <em>Natural frequency trees improve diagnostic efficiency in Bayesian reasoning.</em> Adv Health Sci Educ. 2021;26(3):847–63. <0>doi:10.1007/s10459-020-10025-8</0>":
    "<strong>Binder K, Krauss S, Schmidmaier R, Braun LT.</strong> <em>Natural frequency trees improve diagnostic efficiency in Bayesian reasoning.</em> Adv Health Sci Educ. 2021;26(3):847–63. <0>doi:10.1007/s10459-020-10025-8</0>",
  "<strong>Wright WF.</strong> <em>Cullen sign and Grey Turner sign revisited.</em> J Am Osteopath Assoc. 2016;116(6):398–401. Os sinais são raros (≈ 1% ou menos nas séries citadas) e ocorrem em várias causas de hemorragia retroperitoneal.":
    "<strong>Wright WF.</strong> <em>Cullen sign and Grey Turner sign revisited.</em> J Am Osteopath Assoc. 2016;116(6):398–401. The signs are rare (≈ 1% or less in the series cited) and occur in several causes of retroperitoneal hemorrhage.",
  "<strong>Gigerenzer G, Hoffrage U.</strong> <em>How to improve Bayesian reasoning without instruction: frequency formats.</em> Psychol Rev. 1995;102(4):684–704. Estudo original sobre frequências naturais. <0>doi:10.1037/0033-295X.102.4.684</0>":
    "<strong>Gigerenzer G, Hoffrage U.</strong> <em>How to improve Bayesian reasoning without instruction: frequency formats.</em> Psychol Rev. 1995;102(4):684–704. Original study on natural frequencies. <0>doi:10.1037/0033-295X.102.4.684</0>",
  "<strong>McDowell M, Jacobs P.</strong> <em>Meta-analysis of the effect of natural frequencies on Bayesian reasoning.</em> Psychol Bull. 2017;143(12):1273–312. 35 artigos, 226 estimativas. <0>doi:10.1037/bul0000126</0>":
    "<strong>McDowell M, Jacobs P.</strong> <em>Meta-analysis of the effect of natural frequencies on Bayesian reasoning.</em> Psychol Bull. 2017;143(12):1273–312. 35 articles, 226 estimates. <0>doi:10.1037/bul0000126</0>",
  "<strong>Weber P, Binder K, Krauss S.</strong> <em>Why can only 24% solve Bayesian reasoning problems in natural frequencies.</em> Front Psychol. 2018;9:1833. Resume a meta-análise acima: ≈ 24% de acerto com frequências naturais vs. ≈ 4% com probabilidades. <0>doi:10.3389/fpsyg.2018.01833</0>":
    "<strong>Weber P, Binder K, Krauss S.</strong> <em>Why can only 24% solve Bayesian reasoning problems in natural frequencies.</em> Front Psychol. 2018;9:1833. Summarizes the meta-analysis above: ≈ 24% correct with natural frequencies vs. ≈ 4% with probabilities. <0>doi:10.3389/fpsyg.2018.01833</0>",
  "<strong>Hoffrage U, Lindsey S, Hertwig R, Gigerenzer G.</strong> <em>Communicating statistical information.</em> Science. 2000;290(5500):2261–2. <0>doi:10.1126/science.290.5500.2261</0>":
    "<strong>Hoffrage U, Lindsey S, Hertwig R, Gigerenzer G.</strong> <em>Communicating statistical information.</em> Science. 2000;290(5500):2261–2. <0>doi:10.1126/science.290.5500.2261</0>",
  "<strong>Galesic M, Garcia-Retamero R, Gigerenzer G.</strong> <em>Using icon arrays to communicate medical risks: overcoming low numeracy.</em> Health Psychol. 2009;28(2):210–6. <0>doi:10.1037/a0014474</0>":
    "<strong>Galesic M, Garcia-Retamero R, Gigerenzer G.</strong> <em>Using icon arrays to communicate medical risks: overcoming low numeracy.</em> Health Psychol. 2009;28(2):210–6. <0>doi:10.1037/a0014474</0>",
  "<strong>Richland LE, Kornell N, Kao LS.</strong> <em>The pretesting effect: do unsuccessful retrieval attempts enhance learning?</em> J Exp Psychol Appl. 2009;15(3):243–57. <0>doi:10.1037/a0016496</0>":
    "<strong>Richland LE, Kornell N, Kao LS.</strong> <em>The pretesting effect: do unsuccessful retrieval attempts enhance learning?</em> J Exp Psychol Appl. 2009;15(3):243–57. <0>doi:10.1037/a0016496</0>",
  "<strong>Roediger HL, Karpicke JD.</strong> <em>Test-enhanced learning: taking memory tests improves long-term retention.</em> Psychol Sci. 2006;17(3):249–55. <0>doi:10.1111/j.1467-9280.2006.01693.x</0>":
    "<strong>Roediger HL, Karpicke JD.</strong> <em>Test-enhanced learning: taking memory tests improves long-term retention.</em> Psychol Sci. 2006;17(3):249–55. <0>doi:10.1111/j.1467-9280.2006.01693.x</0>",
  "<strong>Nada é Patognomônico</strong> • Projeto Educativo de Raciocínio Clínico Probabilístico &amp; Medicina Baseada em Evidências":
    "<strong>Nothing Is Pathognomonic</strong> • Educational Project on Probabilistic Clinical Reasoning &amp; Evidence-Based Medicine",
  "Material educativo; não substitui julgamento clínico. Encontrou um erro? Abra uma <em>issue</em> no repositório.":
    "Educational material; it does not replace clinical judgment. Found a mistake? Open an <em>issue</em> in the repository.",
  // ---- js/app.js: t() calls ----
  "Modo Intuitivo (Geral & Estudantes)":
    "Intuitive Mode (General & Students)",
  "Explicações diretas sem jargão pesado, usando exemplos com grupos de pessoas para mostrar por que nenhum sinal ou exame fecha diagnóstico sozinho.":
    "Direct explanations without heavy jargon, using examples with groups of people to show why no sign or test clinches a diagnosis on its own.",
  "Modo Clínico & Epidemiológico (Médicos)":
    "Clinical & Epidemiological Mode (Physicians)",
  "Linguagem técnica (probabilidade condicional, fórmula de Bayes) e exibição dos vieses cognitivos associados a cada sinal na Seção 3.":
    "Technical language (conditional probability, Bayes' formula) and display of the cognitive biases associated with each sign in Section 3.",
  "Direção da Pesquisa (Causas → Efeitos)":
    "Direction of Research (Causes → Effects)",
  "Sensibilidade = P(T+ | D+)":
    "Sensitivity = P(T+ | D+)",
  "Imagine que você já sabe que 100 pessoas têm Lúpus e faz o exame FAN nelas: <strong>96 dão positivo</strong> (Sensibilidade de 96%). É um raciocínio fácil, mas no consultório você <em>não sabe</em> de antemão quem tem a doença!":
    "Imagine you already know that 100 people have lupus and you run the ANA test on them: <strong>96 test positive</strong> (Sensitivity of 96%). It is easy reasoning, but in the clinic you <em>do not know</em> beforehand who has the disease!",
  "No estudo de validação diagnóstica, parte-se de indivíduos sabidamente doentes pelo padrão-ouro (<0>D+</0>) para medir a proporção de testes positivos (<1>P(T+|D+)</1>). É uma probabilidade direta (dedutiva), que não responde à dúvida clínica real diante de um paciente com status desconhecido.":
    "In a diagnostic validation study, you start from individuals known to be diseased according to the gold standard (<0>D+</0>) and measure the proportion of positive tests (<1>P(T+|D+)</1>). It is a direct (deductive) probability, which does not answer the real clinical question when facing a patient whose disease status is unknown.",
  "Pergunta respondida: \"Se o paciente já tem a doença, qual a chance de o sinal estar presente?\"":
    "Question answered: \"If the patient already has the disease, what is the chance that the sign is present?\"",
  "Direção da Clínica Real (Efeitos → Causas)":
    "Direction of Real Clinical Practice (Effects → Causes)",
  "VPP = P(D+ | T+)":
    "PPV = P(D+ | T+)",
  "Na vida real, o paciente chega com o exame positivo e pergunta: <strong>\"Doutor, eu tenho a doença?\"</strong>. Se a doença é rara (5 em 10.000 pessoas) e o exame dá positivo em 14% de quem <em>não</em> tem a doença, então em 10.000 pessoas haverá ~5 positivos verdadeiros e ~1.400 alarmes falsos, ou seja, <strong>~290 alarmes falsos para cada doente</strong>. A chance real de estar doente é de apenas <strong>~0,34%</strong>.":
    "In real life, the patient arrives with a positive test and asks: <strong>\"Doctor, do I have the disease?\"</strong>. If the disease is rare (5 in 10,000 people) and the test is positive in 14% of those who do <em>not</em> have the disease, then in 10,000 people there will be ~5 true positives and ~1,400 false alarms, that is, <strong>~290 false alarms for each diseased person</strong>. The actual chance of being diseased is only <strong>~0.34%</strong>.",
  "Na prática clínica, raciocinamos no sentido inverso (indutivo / probabilidade reversa): dado o efeito observado (<0>T+</0>), qual a probabilidade da causa (<1>D+</1>)? Pela Regra de Bayes: <2>P(D+|T+) = [P(D+) × Se] / [P(D+) × Se + (1 - P(D+)) × (1 - Sp)]</2>.":
    "In clinical practice, we reason in the opposite direction (inductive / inverse probability): given the observed effect (<0>T+</0>), what is the probability of the cause (<1>D+</1>)? By Bayes' rule: <2>P(D+|T+) = [P(D+) × Se] / [P(D+) × Se + (1 - P(D+)) × (1 - Sp)]</2>.",
  "Pergunta respondida: \"Dado que o sinal/teste veio positivo neste paciente, qual a probabilidade dele realmente ter a doença?\"":
    "Question answered: \"Given that the sign/test came back positive in this patient, what is the probability that they really have the disease?\"",
  "<0>Sinal sem poder discriminativo (LR ≈ 1):</0> O sinal aparece em <strong>{se}% de quem tem a doença</strong> e em <strong>{fpr}% de quem não tem</strong> (100% − {sp}%). Como a frequência é praticamente igual nos dois grupos, encontrar (ou não encontrar) esse sinal quase não muda a probabilidade da doença.":
    "<0>Sign with no discriminating power (LR ≈ 1):</0> The sign appears in <strong>{se}% of those who have the disease</strong> and in <strong>{fpr}% of those who do not</strong> (100% − {sp}%). Since the frequency is practically the same in both groups, finding (or not finding) this sign barely changes the probability of disease.",
  "<0>Se + Sp = {sum}% &lt; 100%:</0> Nestes números, o sinal ocorre mais em quem <em>não</em> tem a doença ({fpr}%) do que em quem tem ({se}%), então <1>LR+ = {lrPos} &lt; 1</1>: matematicamente, a presença do sinal <strong>reduziria</strong> a probabilidade. <2>Cuidado: em estudos pequenos (como os de sinais meníngeos, com ~47 doentes), esse resultado costuma estar dentro da margem de erro. Isso significa \"o sinal não ajudou\", não \"o sinal engana\".</2>":
    "<0>Se + Sp = {sum}% &lt; 100%:</0> With these numbers, the sign occurs more often in those who do <em>not</em> have the disease ({fpr}%) than in those who do ({se}%), so <1>LR+ = {lrPos} &lt; 1</1>: mathematically, the presence of the sign <strong>would reduce</strong> the probability. <2>Caution: in small studies (such as those on meningeal signs, with ~47 diseased patients), this result is usually within the margin of error. That means \"the sign did not help\", not \"the sign misleads\".</2>",
  "<0>Sinal Informativo (Se + Sp = {sum}% &gt; 100%):</0> O sinal ocorre em <strong>{se}% de quem tem a doença</strong> contra <strong>{fpr}% de quem não tem</strong>, gerando <1>LR+ = {lrPos}</1> (multiplica a chance da doença quando presente) e <2>LR− = {lrNeg}</2> (reduz a chance quando ausente).":
    "<0>Informative Sign (Se + Sp = {sum}% &gt; 100%):</0> The sign occurs in <strong>{se}% of those who have the disease</strong> versus <strong>{fpr}% of those who do not</strong>, giving <1>LR+ = {lrPos}</1> (multiplies the odds of disease when present) and <2>LR− = {lrNeg}</2> (reduces the odds when absent).",
  "⚙️ Personalizado (Ajuste Livre nos Sliders)":
    "⚙️ Custom (Adjust Freely with the Sliders)",
  "Nota sobre os dados:":
    "Note on the data:",
  "Simulação Personalizada":
    "Custom Simulation",
  "Ajuste livremente a Probabilidade Pré-Teste, a Sensibilidade e a Especificidade para testar qualquer manobra semiológica ou exame complementar.":
    "Freely adjust the Pre-Test Probability, Sensitivity and Specificity to try out any physical examination maneuver or diagnostic test.",
  "Cálculo exato via Teorema de Bayes":
    "Exact calculation via Bayes' Theorem",
  "Pouco Útil (LR ≈ 1)":
    "Barely Useful (LR ≈ 1)",
  "Alta Utilidade Diagnóstica":
    "High Diagnostic Usefulness",
  "Modificação Modesta":
    "Modest Change",
  "Equação via Odds (Sinal Presente):":
    "Odds Equation (Sign Present):",
  "Equação via Odds (Sinal Ausente):":
    "Odds Equation (Sign Absent):",
  "Odds = chance a favor ÷ chance contra. Ex.: 20% vira 20 ÷ 80 = 0,25 (“1 para 4”).":
    "Odds = chance in favor ÷ chance against. E.g.: 20% becomes 20 ÷ 80 = 0.25 (“1 to 4”).",
  "Odds Pré":
    "Pre-Test Odds",
  "(≈ 1 para {n})":
    "(≈ 1 to {n})",
  "Odds Pós":
    "Post-Test Odds",
  "Prob. Pós-Teste = Odds Pós ÷ (1 + Odds Pós)":
    "Post-Test Prob. = Post-Test Odds ÷ (1 + Post-Test Odds)",
  "Positivos que são alarme falso: {pct}":
    "Positives that are false alarms: {pct}",
  "VPN (negativos que estão corretos): {pct}":
    "NPV (negatives that are correct): {pct}",
  "Deslocamento (Positivo): {delta} pontos percentuais":
    "Shift (Positive): {delta} percentage points",
  "Deslocamento (Negativo): {delta} pontos percentuais":
    "Shift (Negative): {delta} percentage points",
  "<0>Interpretação:</0> Com o sinal presente, a probabilidade vai de <strong>{pre}</strong> para <strong>{post}</strong>. Na prática, esse achado não move a agulha diagnóstica, e confiar nele isoladamente é cair na armadilha da semiologia romantizada.":
    "<0>Interpretation:</0> With the sign present, the probability goes from <strong>{pre}</strong> to <strong>{post}</strong>. In practice, this finding does not move the diagnostic needle, and relying on it in isolation means falling into the trap of romanticized semiology.",
  "<0>Interpretação:</0> Com o sinal ausente, a probabilidade vai de <strong>{pre}</strong> para <strong>{post}</strong>. Na prática, esse achado não move a agulha diagnóstica, e confiar nele isoladamente é cair na armadilha da semiologia romantizada.":
    "<0>Interpretation:</0> With the sign absent, the probability goes from <strong>{pre}</strong> to <strong>{post}</strong>. In practice, this finding does not move the diagnostic needle, and relying on it in isolation means falling into the trap of romanticized semiology.",
  "<0>Alerta de alarme falso:</0> Mesmo com o resultado <strong>POSITIVO</strong>, a probabilidade da doença é de apenas <strong>{post}</strong>. Ou seja, <strong>{notDiseased}</strong> das pessoas com esse resultado <em>não</em> têm a doença, por causa da baixa probabilidade pré-teste.":
    "<0>False alarm warning:</0> Even with a <strong>POSITIVE</strong> result, the probability of disease is only <strong>{post}</strong>. In other words, <strong>{notDiseased}</strong> of the people with this result do <em>not</em> have the disease, because of the low pre-test probability.",
  "<0>Interpretação:</0> O resultado positivo desloca a probabilidade de <strong>{pre}</strong> para <strong>{post}</strong> ({delta} pontos percentuais), mostrando como a evidência interage com a probabilidade pré-teste.":
    "<0>Interpretation:</0> The positive result shifts the probability from <strong>{pre}</strong> to <strong>{post}</strong> ({delta} percentage points), showing how the evidence interacts with the pre-test probability.",
  "<0>Interpretação:</0> O resultado negativo desloca a probabilidade de <strong>{pre}</strong> para <strong>{post}</strong> ({delta} pontos percentuais), mostrando como a evidência interage com a probabilidade pré-teste.":
    "<0>Interpretation:</0> The negative result shifts the probability from <strong>{pre}</strong> to <strong>{post}</strong> ({delta} percentage points), showing how the evidence interacts with the pre-test probability.",
  "Pré-Teste (%)":
    "Pre-Test (%)",
  "Razão de Verossimilhança (LR)":
    "Likelihood Ratio (LR)",
  "Pós-Teste (%)":
    "Post-Test (%)",
  "Imagine <strong>100 pessoas com resultado POSITIVO</strong>: <0>verdes têm a doença</0>, <1>vermelhas são alarme falso</1>.":
    "Imagine <strong>100 people with a POSITIVE result</strong>: <0>green ones have the disease</0>, <1>red ones are false alarms</1>.",
  "(O valor real é menos de 1 em 100; mostramos 1 ponto para ficar visível.)":
    "(The actual value is less than 1 in 100; we show 1 dot so that it is visible.)",
  "Imagine <strong>100 pessoas com resultado NEGATIVO</strong>: <0>cinzas realmente não têm a doença</0>, <1>amarelas têm a doença e o teste deixou passar</1>.":
    "Imagine <strong>100 people with a NEGATIVE result</strong>: <0>gray ones really do not have the disease</0>, <1>yellow ones have the disease and the test missed it</1>.",
  "De 100 pessoas com resultado positivo, cerca de {right} têm a doença e {wrong} não têm.":
    "Out of 100 people with a positive result, about {right} have the disease and {wrong} do not.",
  "De 100 pessoas com resultado negativo, cerca de {right} não têm a doença e {wrong} têm.":
    "Out of 100 people with a negative result, about {right} do not have the disease and {wrong} do.",
  "Verdadeiro-positivo (tem a doença)":
    "True positive (has the disease)",
  "Falso-positivo (não tem a doença)":
    "False positive (does not have the disease)",
  "Verdadeiro-negativo (não tem a doença)":
    "True negative (does not have the disease)",
  "Falso-negativo (tem a doença)":
    "False negative (has the disease)",
  "Passo a passo com frequências naturais (Gonzaga et al., 2024):":
    "Step by step with natural frequencies (Gonzaga et al., 2024):",
  "De {total} pessoas, {diseased} têm a doença ({pre}) e {healthy} não têm.":
    "Out of {total} people, {diseased} have the disease ({pre}) and {healthy} do not.",
  "Total de positivos = VP ({tp}) + FP ({fp})":
    "Total positives = TP ({tp}) + FP ({fp})",
  "<strong>VPP = P(D+|T+)</strong> = VP ÷ (VP + FP)":
    "<strong>PPV = P(D+|T+)</strong> = TP ÷ (TP + FP)",
  "<strong>VPN = P(D−|T−)</strong> = VN ÷ (VN + FN)":
    "<strong>NPV = P(D−|T−)</strong> = TN ÷ (TN + FN)",
  "(Pequenas diferenças em relação ao cálculo exato, de {ppv} e {npv}, vêm do arredondamento para pessoas inteiras.)":
    "(Small differences from the exact calculation, {ppv} and {npv}, come from rounding to whole people.)",
  "Sinal Presente (LR+ = {lr})":
    "Sign Present (LR+ = {lr})",
  "Sinal Ausente (LR− = {lr})":
    "Sign Absent (LR− = {lr})",
  "Linha de Inutilidade (LR = 1)":
    "No-Information Line (LR = 1)",
  "Cenário atual":
    "Current scenario",
  "pré {pre} → pós {post}":
    "pre {pre} → post {post}",
  "Probabilidade Pré-Teste (%)":
    "Pre-Test Probability (%)",
  "Probabilidade Pós-Teste (%)":
    "Post-Test Probability (%)",
  "{label}: estimativa {est}, intervalo de confiança de 95% de {lo} a {hi}":
    "{label}: estimate {est}, 95% confidence interval from {lo} to {hi}",
  "O intervalo inclui 1":
    "The interval includes 1",
  "LR = 1 (não muda nada)":
    "LR = 1 (changes nothing)",
  "Intervalo de confiança: não disponível.":
    "Confidence interval: not available.",
  "LR+ (escala log)":
    "LR+ (log scale)",
  "Contagens usadas: Se {se}; Sp {sp}.":
    "Counts used: Se {se}; Sp {sp}.",
  "Intervalo de confiança de 95%":
    "95% confidence interval",
  "Quanto mais larga a barra, menos certeza temos do valor.":
    "The wider the bar, the less certain we are of the value.",
  "Valor com nota sobre os dados":
    "Value with a note on the data",
  "O Mito Romantizado:":
    "The Romanticized Myth:",
  "O Que a Evidência Mostra:":
    "What the Evidence Shows:",
  "Viés Cognitivo Associado:":
    "Associated Cognitive Bias:",
  "Simular no Fagan ({pre} → {post}) →":
    "Simulate on Fagan ({pre} → {post}) →",
  "Escolha o Contexto Pré-Teste (Prevalência / Suspeita):":
    "Choose the Pre-Test Context (Prevalence / Suspicion):",
  "✓ Aplicado (Remover)":
    "✓ Applied (Remove)",
  "+ Aplicar Achado":
    "+ Apply Finding",
  "Zona Intermediária (Testar / Continuar Investigando)":
    "Intermediate Zone (Test / Keep Investigating)",
  "Abaixo do Limiar de Teste (Não Testar, Não Tratar)":
    "Below the Test Threshold (Do Not Test, Do Not Treat)",
  "Acima do Limiar de Tratamento":
    "Above the Treatment Threshold",
  "Clique para Adicionar/Remover Sinais ou Exames:":
    "Click to Add/Remove Signs or Tests:",
  "Resetar passos":
    "Reset steps",
  "Lição de stewardship:":
    "Stewardship lesson:",
  "Painel de Decisão de Pauker &amp; Kassirer":
    "Pauker &amp; Kassirer Decision Panel",
  "Pré-Teste Inicial":
    "Initial Pre-Test",
  "LR Combinada":
    "Combined LR",
  "Pós-Teste Atual":
    "Current Post-Test",
  "Limiar Teste ({pct}%)*":
    "Test Threshold ({pct}%)*",
  "Limiar Tratamento ({pct}%)*":
    "Treatment Threshold ({pct}%)*",
  "* Limiares ilustrativos. Na prática dependem dos riscos e benefícios do teste e do tratamento (Pauker &amp; Kassirer, 1980).":
    "* Illustrative thresholds. In practice they depend on the risks and benefits of the test and of the treatment (Pauker &amp; Kassirer, 1980).",
  "Lição Clínica do Caso:":
    "Clinical Lesson of the Case:",
  "Clique em <strong>\"+ Aplicar Achado\"</strong> ao lado para observar como a probabilidade se comporta após adicionar o sinal físico ou resultado laboratorial.":
    "Click <strong>\"+ Apply Finding\"</strong> in the list to see how the probability behaves after adding the physical sign or laboratory result.",
  "Com os achados selecionados (LR combinada = <0>{lr}</0>), a probabilidade foi de <strong>{pre}</strong> para <strong>{post}</strong>.":
    "With the selected findings (combined LR = <0>{lr}</0>), the probability went from <strong>{pre}</strong> to <strong>{post}</strong>.",
  "Pré-Teste: {pct}":
    "Pre-Test: {pct}",
  "<0>Por que não fecha o diagnóstico?</0> Mesmo com um sinal altamente reprodutível (<1>κ = {kappa}</1>) e <2>LR+ = {lr}</2>, partir de um pré-teste de <strong>{pre}</strong> leva a uma probabilidade pós-teste de apenas <strong>{post}</strong>. Ainda há <strong>{fp}</strong> de chance de o paciente <em>não</em> ter a doença.":
    "<0>Why doesn't it clinch the diagnosis?</0> Even with a highly reproducible sign (<1>κ = {kappa}</1>) and <2>LR+ = {lr}</2>, starting from a pre-test probability of <strong>{pre}</strong> leads to a post-test probability of only <strong>{post}</strong>. There is still a <strong>{fp}</strong> chance that the patient does <em>not</em> have the disease.",
  "<0>O Poder do Contexto Clínico:</0> Quando o mesmo sinal (<1>LR+ = {lr}</1>, <2>κ = {kappa}</2>) é pesquisado num paciente com história compatível (pré-teste de <strong>{pre}</strong>), a probabilidade pós-teste sobe para <strong>{post}</strong>.":
    "<0>The Power of Clinical Context:</0> When the same sign (<1>LR+ = {lr}</1>, <2>κ = {kappa}</2>) is sought in a patient with a compatible history (pre-test probability of <strong>{pre}</strong>), the post-test probability rises to <strong>{post}</strong>.",
  "AULA {n} / {total}":
    "LESSON {n} / {total}",
  "▶ Avançar Automaticamente":
    "▶ Advance Automatically",
  "Aula Concluída ({n}/{total})":
    "Lesson Completed ({n}/{total})",
  "Modo Manual: use \"Próximo\" no seu ritmo":
    "Manual Mode: use \"Next\" at your own pace",
  "Avanço automático ligado":
    "Auto-advance on",
  "Grade com 1.000 pessoas.":
    "Grid of 1,000 people.",
  "Os grupos selecionados aparecem destacados.":
    "The selected groups are highlighted.",
  "Seu chute foi <0>{g}%</0>.":
    "Your guess was <0>{g}%</0>.",
  "Muito perto! Poucas pessoas acertam isso de primeira.":
    "Very close! Few people get this right the first time.",
  "Você superestimou em {n} pontos. É um erro muito comum: a intuição se prende ao \"90% de acerto\" do cão e esquece os 980 inocentes.":
    "You overestimated by {n} points. It is a very common mistake: intuition latches onto the dog's \"90% success rate\" and forgets the 980 innocent people.",
  "Você subestimou em {n} pontos. Lembre que o cão é bom: dos 20 culpados ele encontra 18.":
    "You underestimated by {n} points. Remember that the dog is good: of the 20 guilty people, it finds 18.",
  "1.000 passageiros":
    "1,000 passengers",
  "<p>Num aeroporto, <strong>1.000 passageiros</strong> passam pela fiscalização num dia. Pela experiência dos fiscais, cerca de <strong>2%</strong> levam algo proibido: são <0>20 pessoas</0> (pontos vermelhos). As outras <strong>980</strong> são inocentes (pontos cinza).</p> <1>Guarde esse número: 20 em 1.000. É a proporção <em>antes</em> de qualquer teste.</1>":
    "<p>At an airport, <strong>1,000 passengers</strong> go through inspection in one day. In the officers' experience, about <strong>2%</strong> carry something forbidden: that is <0>20 people</0> (red dots). The other <strong>980</strong> are innocent (gray dots).</p> <1>Keep this number in mind: 20 in 1,000. It is the proportion <em>before</em> any test.</1>",
  "O cão é bom...":
    "The dog is good...",
  "<p>Um cão treinado cheira todo mundo. Dos 20 que levam algo, ele senta ao lado de <0>18</0>. Só 2 escapam (círculos vazados).</p> <p>Ou seja, ele encontra <strong>9 em cada 10 culpados (90%)</strong>.</p>":
    "<p>A trained dog sniffs everyone. Of the 20 who carry something, it sits next to <0>18</0>. Only 2 slip through (hollow circles).</p> <p>In other words, it finds <strong>9 out of 10 guilty people (90%)</strong>.</p>",
  "...mas também se engana":
    "...but it also makes mistakes",
  "<p>Às vezes o cão senta ao lado de quem não leva nada (um cheiro parecido, uma distração). Isso acontece com <strong>5% dos inocentes</strong>.</p> <p>Parece pouco, mas 5% de 980 são <0>49 pessoas</0> (quadrados amarelos). Os outros 931 inocentes passam sem problema: o cão deixa em paz <strong>95 de cada 100 inocentes</strong>.</p>":
    "<p>Sometimes the dog sits next to someone who is carrying nothing (a similar smell, a distraction). This happens with <strong>5% of the innocent people</strong>.</p> <p>It sounds like little, but 5% of 980 is <0>49 people</0> (yellow squares). The other 931 innocent people go through without a problem: the dog leaves <strong>95 out of every 100 innocent people</strong> alone.</p>",
  "Sua vez: chute antes de ver":
    "Your turn: guess before you see",
  "<p>O cão acabou de sentar ao lado de um passageiro.</p> <p>Ele encontra 90% dos culpados e só se engana com 5% dos inocentes. <strong>Qual a chance de essa pessoa realmente levar algo proibido?</strong></p> <0>Use a intuição, sem fazer conta. Depois de confirmar, o próximo passo mostra a resposta.</0>":
    "<p>The dog has just sat down next to a passenger.</p> <p>It finds 90% of the guilty and is wrong about only 5% of the innocent. <strong>What is the chance that this person is really carrying something forbidden?</strong></p> <0>Use your intuition, without calculating. After you confirm, the next step shows the answer.</0>",
  "A resposta: cerca de 27%":
    "The answer: about 27%",
  "<p>O cão sentou ao lado de 18 + 49 = <strong>67 pessoas</strong> (destacadas). Dessas, só <0>18</0> levam algo.</p> <1>18 ÷ 67 ≈ 27%</1> {guessComment} <p>Por que tão pouco? Porque os inocentes são muitos: 5% de 980 (49 alarmes falsos) é <em>mais</em> que 90% de 20 (18 culpados). Esquecer a proporção inicial é um erro tão comum que tem nome: <strong>negligência da taxa-base</strong>.</p>":
    "<p>The dog sat next to 18 + 49 = <strong>67 people</strong> (highlighted). Of these, only <0>18</0> are carrying something.</p> <1>18 ÷ 67 ≈ 27%</1> {guessComment} <p>Why so low? Because there are so many innocent people: 5% of 980 (49 false alarms) is <em>more</em> than 90% of 20 (18 guilty people). Forgetting the initial proportion is such a common mistake that it has a name: <strong>base-rate neglect</strong>.</p>",
  "Mesmo cão, outro grupo":
    "Same dog, different group",
  "<p>Agora o cão só cheira passageiros que vieram de uma denúncia. Nesse grupo, <strong>30%</strong> levam algo (300 de 1.000).</p> <p>O cão é o mesmo: senta ao lado de 270 dos 300 culpados e de 35 dos 700 inocentes. Quando ele senta:</p> <0>270 ÷ (270 + 35) ≈ 89%</0> <p>O cão não mudou. Mudou <strong>quem foi testado</strong>. O mesmo resultado vale coisas diferentes em grupos diferentes.</p>":
    "<p>Now the dog only sniffs passengers who were flagged by a tip-off. In this group, <strong>30%</strong> carry something (300 in 1,000).</p> <p>The dog is the same: it sits next to 270 of the 300 guilty people and 35 of the 700 innocent ones. When it sits:</p> <0>270 ÷ (270 + 35) ≈ 89%</0> <p>The dog has not changed. What changed is <strong>who was tested</strong>. The same result means different things in different groups.</p>",
  "Agora, os nomes técnicos":
    "Now, the technical names",
  "<p>Troque <em>passageiro</em> por <strong>paciente</strong>, <em>cão</em> por <strong>exame</strong> (ou sinal do exame físico) e <em>levar algo proibido</em> por <strong>ter a doença</strong>:</p> <0> <li>2% (ou 30%) antes do cão → <1>probabilidade pré-teste</1> (ou prevalência)</li> <li>90% dos culpados encontrados → <2>sensibilidade</2></li> <li>95% dos inocentes deixados em paz → <3>especificidade</3></li> <li>27% (ou 89%) quando o cão senta → <4>valor preditivo positivo (VPP)</4>, ou probabilidade pós-teste</li> </0> <p>Sensibilidade pergunta: <em>\"de quem TEM, quantos o teste acha?\"</em>. VPP pergunta: <em>\"de quem deu POSITIVO, quantos têm?\"</em>. São perguntas diferentes, com respostas diferentes.</p>":
    "<p>Replace <em>passenger</em> with <strong>patient</strong>, <em>dog</em> with <strong>test</strong> (or physical examination sign) and <em>carrying something forbidden</em> with <strong>having the disease</strong>:</p> <0> <li>2% (or 30%) before the dog → <1>pre-test probability</1> (or prevalence)</li> <li>90% of the guilty people found → <2>sensitivity</2></li> <li>95% of the innocent people left alone → <3>specificity</3></li> <li>27% (or 89%) when the dog sits → <4>positive predictive value (PPV)</4>, or post-test probability</li> </0> <p>Sensitivity asks: <em>\"of those who HAVE it, how many does the test find?\"</em>. PPV asks: <em>\"of those who tested POSITIVE, how many have it?\"</em>. They are different questions, with different answers.</p>",
  "Passo {n} / {total}":
    "Step {n} / {total}",
  "Chute primeiro ↑":
    "Guess first ↑",
  "Ir para o passo {n}: {title}":
    "Go to step {n}: {title}",
  "total {n}":
    "total {n}",
  "Clique numa caixa ou num total. Sugestão: comece pela linha <0>\"{tpos}\"</0>, que responde à pergunta que mais importa na prática.":
    "Click a box or a total. Suggestion: start with the row <0>\"{tpos}\"</0>, which answers the question that matters most in practice.",
  "<0>Coluna \"{pos}\"</0>: são {bColPos} pessoas. O teste acerta {bTp} delas.<br><1>Sensibilidade = {tp} ÷ {colPos} ≈ {se}</1><br>Pergunta que responde: <em>\"de quem TEM, quantos o teste encontra?\"</em>":
    "<0>Column \"{pos}\"</0>: {bColPos} people. The test gets {bTp} of them right.<br><1>Sensitivity = {tp} ÷ {colPos} ≈ {se}</1><br>Question it answers: <em>\"of those who HAVE it, how many does the test find?\"</em>",
  "<strong>Coluna \"{neg}\"</strong>: são {bColNeg} pessoas. O teste deixa em paz {bTn} delas.<br><0>Especificidade = {tn} ÷ {colNeg} ≈ {sp}</0><br>Pergunta que responde: <em>\"de quem NÃO tem, quantos o teste deixa em paz?\"</em>":
    "<strong>Column \"{neg}\"</strong>: {bColNeg} people. The test leaves {bTn} of them alone.<br><0>Specificity = {tn} ÷ {colNeg} ≈ {sp}</0><br>Question it answers: <em>\"of those who do NOT have it, how many does the test leave alone?\"</em>",
  "<0>Linha \"{tpos}\"</0>: são {bRowPos} pessoas, mas só {bTp} {have}.<br><1>VPP = {tp} ÷ {rowPos} ≈ {ppv}</1><br>Pergunta que responde: <em>\"{question}; qual a chance de ser verdade?\"</em> Repare que os {fp} alarmes falsos entram no denominador. Mude o primeiro slider e veja o VPP mudar sem que o teste mude.":
    "<0>Row \"{tpos}\"</0>: {bRowPos} people, but only {bTp} {have}.<br><1>PPV = {tp} ÷ {rowPos} ≈ {ppv}</1><br>Question it answers: <em>\"{question}; what is the chance that it is true?\"</em> Notice that the {fp} false alarms are part of the denominator. Move the first slider and watch the PPV change without the test changing.",
  "<strong>Linha \"{tneg}\"</strong>: são {bRowNeg} pessoas; {bTn} realmente estão livres.<br><0>VPN = {tn} ÷ {rowNeg} ≈ {npv}</0><br>Pergunta que responde: <em>\"deu negativo; qual a chance de estar realmente livre?\"</em>":
    "<strong>Row \"{tneg}\"</strong>: {bRowNeg} people; {bTn} are really in the clear.<br><0>NPV = {tn} ÷ {rowNeg} ≈ {npv}</0><br>Question it answers: <em>\"it was negative; what is the chance of really being in the clear?\"</em>",
  "{bTp} pessoas {dTp}: os acertos que todo mundo lembra.":
    "{bTp} of the 1,000 people {dTp}: the hits that everyone remembers.",
  "{bFp} pessoas {dFp}: alarmes falsos. Quando o grupo \"{neg}\" é grande, até uma especificidade alta gera muitos alarmes falsos.":
    "{bFp} of the 1,000 people {dFp}: false alarms. When the \"{neg}\" group is large, even a high specificity produces many false alarms.",
  "{bFn} pessoas {dFn}. É o que a sensibilidade mede: quanto menor ela, mais gente escapa.":
    "{bFn} of the 1,000 people {dFn}. This is what sensitivity measures: the lower it is, the more people are missed.",
  "{bTn} pessoas {dTn}. É o que a especificidade mede.":
    "{bTn} of the 1,000 people {dTn}. This is what specificity measures.",
  "Imagine {total} pessoas. {bD} delas têm a doença. Dessas {d}, {tp} dão positivo no exame. Das {nd} que não têm a doença, {fp} também dão positivo.":
    "Imagine {total} people. {bD} of them have the disease. Of those {d}, {tp} test positive. Of the {nd} who do not have the disease, {fp} also test positive.",
  "A doença atinge {prev} das pessoas. Se a pessoa tem a doença, o exame dá positivo em {se} das vezes. Se não tem, o exame dá positivo (alarme falso) em {fpr} das vezes.":
    "The disease affects {prev} of people. If a person has the disease, the test is positive {se} of the time. If they do not, the test is positive (false alarm) {fpr} of the time.",
  "Uma pessoa deu positivo. <strong>Qual a chance de ela ter a doença?</strong>":
    "A person tested positive. <strong>What is the chance that they have the disease?</strong>",
  "Na mosca (ou quase)!":
    "Spot on (or almost)!",
  "Perto.":
    "Close.",
  "Longe, mas é assim que se aprende.":
    "Far off, but that is how we learn.",
  "Você superestimou. É um erro muito comum: a intuição se prende ao \"{se}% de acerto\" e esquece que as {nd} pessoas sem a doença geram {fp} alarmes falsos.":
    "You overestimated. It is a very common mistake: intuition latches onto the \"{se}% success rate\" and forgets that the {nd} people without the disease produce {fp} false alarms.",
  "Você subestimou. Aqui a doença não é tão rara ({prev}%), então boa parte dos positivos é verdadeira.":
    "You underestimated. Here the disease is not that rare ({prev}%), so a good share of the positives are true.",
  "Seu chute:":
    "Your guess:",
  "Resposta:":
    "Answer:",
  "Em 10.000 pessoas: {tp} positivos verdadeiros + {fp} alarmes falsos = {pos} positivos.":
    "In 10,000 people: {tp} true positives + {fp} false alarms = {pos} positives.",
  "Rodadas: {n} · erro médio: {err} pontos · superestimou em {over} de {n}.":
    "Rounds: {n} · mean error: {err} points · overestimated in {over} of {n}.",
  "1 rodada":
    "1 round",
  "{n} rodadas":
    "{n} rounds",
  "Erro médio com pessoas: {freq} ({freqRounds}) · com porcentagens: {pct} ({pctRounds}). Com poucas rodadas, a diferença pode ser só sorte.":
    "Mean error with people: {freq} ({freqRounds}) · with percentages: {pct} ({pctRounds}). With few rounds, the difference may be just luck.",
  "Correto.":
    "Correct.",
  "Ainda não.":
    "Not yet.",
  "Tente outra alternativa.":
    "Try another option.",
  "Questão {n}":
    "Question {n}",
  "Acertos de primeira: {right} de {answered} respondidas (total: {total}).":
    "Right on the first try: {right} of {answered} answered (total: {total}).",
  "Definição completa no Glossário (Seção 0).":
    "Full definition in the Glossary (Section 0).",
  // ---- js/data.js: signs and tests (Sections 1 to 3) ----
  "Sinal de Brudzinski (Meningite em Adultos)":
    "Brudzinski's Sign (Meningitis in Adults)",
  "Meningite (Pleocitose no LCR)":
    "Meningitis (CSF Pleocytosis)",
  "Sem Utilidade Demonstrada (LR ≈ 1)":
    "No Demonstrated Usefulness (LR ≈ 1)",
  "Nakao et al., Am J Emerg Med 2014 (n=230; 47 com pleocitose)":
    "Nakao et al., Am J Emerg Med 2014 (n=230; 47 with pleocytosis)",
  "Descrito em 1909 como sinal clássico de irritação meníngea; muitos estudantes acreditam que sua especificidade de 98% \"confirma\" meningite.":
    "Described in 1909 as a classic sign of meningeal irritation; many students believe that its 98% specificity \"confirms\" meningitis.",
  "Em 229 adultos lúcidos puncionados no pronto-socorro, o sinal apareceu em 1 de 47 com pleocitose (2,1%) e em 4 de 182 sem pleocitose (2,2%): praticamente a mesma proporção, então LR+ ≈ LR− ≈ 1,0. Mas com 1 paciente o IC 95% da sensibilidade vai de ~0,4% a ~11%, e o do LR+ de ~0,1 a ~8,5. A conclusão honesta é que não há evidência de que o sinal ajude e que, com certeza, sua ausência não exclui meningite.":
    "In 229 alert adults who underwent lumbar puncture in the emergency department, the sign appeared in 1 of 47 with pleocytosis (2.1%) and in 4 of 182 without pleocytosis (2.2%): practically the same proportion, so LR+ ≈ LR− ≈ 1.0. But with 1 patient, the 95% CI of the sensitivity runs from ~0.4% to ~11%, and that of the LR+ from ~0.1 to ~8.5. The honest conclusion is that there is no evidence that the sign helps and that, for certain, its absence does not rule out meningitis.",
  "Ilusão da especificidade isolada: ignorar que a proporção de positivos entre os doentes (2%) é a mesma que entre quem não tem a doença (2%).":
    "The illusion of specificity in isolation: ignoring that the proportion of positives among those with the disease (2%) is the same as among those without it (2%).",
  "Rigidez de Nuca Isolada (Coorte de Emergência)":
    "Isolated Nuchal Rigidity (Emergency Department Cohort)",
  "Não Ajudou Nesta Coorte (IC inclui 1)":
    "Did Not Help in This Cohort (CI includes 1)",
  "Considerada quase obrigatória antes de cogitar punção lombar na emergência.":
    "Considered almost mandatory before thinking of a lumbar puncture in the emergency department.",
  "Na coorte de Nakao et al. (2014), a rigidez apareceu em 6 de 47 com pleocitose (Se 13%) e em 37 de 182 sem pleocitose (Sp 80%), ou seja, LR+ ≈ 0,63 e LR− ≈ 1,09. Atenção: são só 6 pacientes, e o IC 95% do LR+ vai de ~0,3 a ~1,4, incluindo o 1. Isso NÃO prova que o sinal \"diminui\" a chance de meningite; mostra que, nessa população (adultos lúcidos no PS), ele não ajudou. Em quadros graves de meningite bacteriana o sinal é mais frequente (efeito de espectro).":
    "In the cohort of Nakao et al. (2014), rigidity appeared in 6 of 47 with pleocytosis (Se 13%) and in 37 of 182 without pleocytosis (Sp 80%), that is, LR+ ≈ 0.63 and LR− ≈ 1.09. Caution: these are only 6 patients, and the 95% CI of the LR+ runs from ~0.3 to ~1.4, which includes 1. This does NOT prove that the sign \"lowers\" the chance of meningitis; it shows that, in this population (alert adults in the ED), it did not help. In severe bacterial meningitis the sign is more frequent (spectrum effect).",
  "Viés de disponibilidade: lembrar apenas dos casos graves e tardios com opistótono.":
    "Availability bias: remembering only the severe, late cases with opisthotonos.",
  "Sinal de Kernig (Meningite em Adultos)":
    "Kernig's Sign (Meningitis in Adults)",
  "Sensibilidade Muito Baixa (~2%)":
    "Very Low Sensitivity (~2%)",
  "Descrito por Kernig no fim do século XIX; memorizado obrigatoriamente em todas as provas práticas de semiologia neurológica.":
    "Described by Kernig at the end of the 19th century; compulsory memorization for every practical exam in neurological semiology.",
  "No estudo prospectivo de Nakao et al. (2014), o sinal apareceu em 1 de 47 com pleocitose (Se 2%) e em 5 de 182 sem pleocitose (Sp 97%), ou seja, LR+ ≈ 0,77 (IC 95% ~0,1 a ~6,5) e LR− ≈ 1,01. O ponto mais importante é que quase todos os pacientes com meningite NÃO tinham o sinal: sua ausência não reduz a suspeita.":
    "In the prospective study by Nakao et al. (2014), the sign appeared in 1 of 47 with pleocytosis (Se 2%) and in 5 of 182 without pleocytosis (Sp 97%), that is, LR+ ≈ 0.77 (95% CI ~0.1 to ~6.5) and LR− ≈ 1.01. The most important point is that almost all the patients with meningitis did NOT have the sign: its absence does not reduce suspicion.",
  "Falsa segurança: descartar punção lombar porque os sinais meníngeos clássicos estão ausentes.":
    "False reassurance: dismissing lumbar puncture because the classic meningeal signs are absent.",
  "Hipotensão na Tríade de Beck (Tamponamento Cardíaco)":
    "Hypotension in Beck's Triad (Cardiac Tamponade)",
  "Tamponamento Cardíaco":
    "Cardiac Tamponade",
  "Baixa Sensibilidade (26%)":
    "Low Sensitivity (26%)",
  "A especificidade de 85% é uma SUPOSIÇÃO DIDÁTICA: a revisão de Roy et al. (2007) incluiu apenas pacientes com tamponamento conhecido ou já encaminhados para pericardiocentese, por isso só reporta sensibilidades.":
    "The 85% specificity is an ASSUMPTION MADE FOR TEACHING PURPOSES: the review by Roy et al. (2007) included only patients with known tamponade or already referred for pericardiocentesis, so it reports only sensitivities.",
  "Roy et al., JAMA 2007; Stolz et al., World J Emerg Med 2017":
    "Roy et al., JAMA 2007; Stolz et al., World J Emerg Med 2017",
  "Descrita por Claude Beck em 1935 (hipotensão, bulhas abafadas e estase jugular); frequentemente tratada como regra diagnóstica de tamponamento.":
    "Described by Claude Beck in 1935 (hypotension, muffled heart sounds and jugular venous distension); often treated as a diagnostic rule for tamponade.",
  "Na revisão sistemática do JAMA (Roy et al., 2007), a sensibilidade da hipotensão foi de apenas 26% e a das bulhas abafadas, de 28%. No estudo retrospectivo de Stolz et al. (2017), nenhum dos 153 pacientes com derrame pericárdico tinha a tríade completa, e a sensibilidade da tríade para tamponamento foi de 0% (IC 95% 0–19%). O achado com dado útil na mesma revisão é o pulso paradoxal (veja o Caso 3).":
    "In the JAMA systematic review (Roy et al., 2007), the sensitivity of hypotension was only 26% and that of muffled heart sounds, 28%. In the retrospective study by Stolz et al. (2017), none of the 153 patients with pericardial effusion had the complete triad, and the sensitivity of the triad for tamponade was 0% (95% CI 0–19%). The finding with useful data in the same review is pulsus paradoxus (see Case 3).",
  "Viés de representatividade: confundir choque cardiogênico (que também cursa com hipotensão e estase jugular) com choque obstrutivo.":
    "Representativeness bias: confusing cardiogenic shock (which also presents with hypotension and jugular venous distension) with obstructive shock.",
  "Bulhas Cardíacas Abafadas (Tríade de Beck)":
    "Muffled Heart Sounds (Beck's Triad)",
  "Baixa Sensibilidade (28%) & Subjetivo":
    "Low Sensitivity (28%) & Subjective",
  "A especificidade de 82% é uma SUPOSIÇÃO DIDÁTICA: Roy et al. (2007) só reportam a sensibilidade (28%).":
    "The 82% specificity is an ASSUMPTION MADE FOR TEACHING PURPOSES: Roy et al. (2007) report only the sensitivity (28%).",
  "Roy et al., JAMA 2007":
    "Roy et al., JAMA 2007",
  "Considerado um pilar clássico da ausculta no tamponamento pericárdico.":
    "Considered a classic pillar of auscultation in pericardial tamponade.",
  "Sensibilidade de apenas 28% na revisão sistemática do JAMA: mais de 70% dos pacientes com tamponamento não tinham bulhas abafadas. Por ser um achado auscultatório subjetivo, também está sujeito a variação entre examinadores e a interferências (obesidade, DPOC, ambiente ruidoso).":
    "Sensitivity of only 28% in the JAMA systematic review: more than 70% of patients with tamponade did not have muffled heart sounds. Because it is a subjective auscultatory finding, it is also subject to variation between examiners and to interference (obesity, COPD, noisy environment).",
  "Ancoragem em achado auscultatório altamente subjetivo.":
    "Anchoring on a highly subjective auscultatory finding.",
  "Sinal de Rovsing (Apendicite Aguda)":
    "Rovsing's Sign (Acute Appendicitis)",
  "Apendicite Aguda":
    "Acute Appendicitis",
  "Mudança Modesta (LR+ ≈ 2,4)":
    "Modest Change (LR+ ≈ 2.4)",
  "Não conseguimos verificar a fonte original destes valores (Se 29% / Sp 88%); trate-os como aproximados.":
    "We were unable to verify the original source of these values (Se 29% / Sp 88%); treat them as approximate.",
  "de Alencar et al., BMJ EBM; Am J Surg (referência não verificada)":
    "de Alencar et al., BMJ EBM; Am J Surg (reference not verified)",
  "Dor no quadrante inferior direito ao comprimir o quadrante inferior esquerdo, descrita por Niels Rovsing em 1907.":
    "Pain in the right lower quadrant when the left lower quadrant is pressed, described by Niels Rovsing in 1907.",
  "Com sensibilidade de ~29% e especificidade de ~88% (LR+ ≈ 2,4; LR− ≈ 0,81), o sinal está ausente na maioria das apendicites e, quando presente, eleva uma probabilidade pré-teste de 30% para cerca de 51%.":
    "With a sensitivity of ~29% and a specificity of ~88% (LR+ ≈ 2.4; LR− ≈ 0.81), the sign is absent in most cases of appendicitis and, when present, raises a pre-test probability of 30% to about 51%.",
  "Supervalorização de epônimos históricos em detrimento de escores estruturados e imagem.":
    "Overvaluing historical eponyms at the expense of structured scores and imaging.",
  "Sinal de Homans (Trombose Venosa Profunda)":
    "Homans' Sign (Deep Vein Thrombosis)",
  "Trombose Venosa Profunda (TVP)":
    "Deep Vein Thrombosis (DVT)",
  "Pouco Útil (LR+ ≈ 1,6)":
    "Barely Useful (LR+ ≈ 1.6)",
  "Homans, 1941; Ambesh et al., Indian Heart J 2017 (carta, PMC5485383)":
    "Homans, 1941; Ambesh et al., Indian Heart J 2017 (letter, PMC5485383)",
  "Dor na panturrilha à dorsiflexão forçada do pé; durante décadas foi a principal manobra física ensinada para TVP.":
    "Calf pain on forced dorsiflexion of the foot; for decades it was the main physical maneuver taught for DVT.",
  "Presente em apenas ~1/3 (33%) dos pacientes com TVP confirmada e em 21% dos pacientes sem TVP (Sp 79%), resultando em LR+ ≈ 1,57 e LR− ≈ 0,85. Outras causas de dor na panturrilha (cisto de Baker roto, lesão muscular, celulite) também produzem o sinal.":
    "Present in only ~1/3 (33%) of patients with confirmed DVT and in 21% of patients without DVT (Sp 79%), resulting in LR+ ≈ 1.57 and LR− ≈ 0.85. Other causes of calf pain (ruptured Baker's cyst, muscle injury, cellulitis) also produce the sign.",
  "Persistência pedagógica pela facilidade de demonstrar a manobra em enfermaria.":
    "Persistence in teaching because the maneuver is easy to demonstrate on the ward.",
  "Sinais de Cullen e Grey Turner (Pancreatite / Ectópica)":
    "Cullen's and Grey Turner's Signs (Pancreatitis / Ectopic Pregnancy)",
  "Pancreatite Aguda Grave / Ectópica Rota":
    "Severe Acute Pancreatitis / Ruptured Ectopic Pregnancy",
  "Raríssimos: a Ausência Não Exclui":
    "Extremely Rare: Absence Does Not Rule Out",
  "A especificidade de 99,9% é uma SUPOSIÇÃO DIDÁTICA: não há estudo com grupo de comparação. Como a equimose periumbilical/em flancos é raríssima sem hemorragia retroperitoneal, a especificidade provavelmente é altíssima; por isso o LR+ pode ser alto mesmo com sensibilidade ínfima.":
    "The 99.9% specificity is an ASSUMPTION MADE FOR TEACHING PURPOSES: there is no study with a comparison group. Since periumbilical/flank ecchymosis is extremely rare without retroperitoneal hemorrhage, the specificity is probably very high; that is why the LR+ may be high even with a tiny sensitivity.",
  "Wright, J Am Osteopath Assoc 2016;116:398–401":
    "Wright, J Am Osteopath Assoc 2016;116:398–401",
  "Descritos em 1918 (Cullen, em gravidez ectópica rota) e 1920 (Grey Turner); citados em todos os tratados como sinais clássicos de pancreatite necro-hemorrágica.":
    "Described in 1918 (Cullen, in ruptured ectopic pregnancy) and 1920 (Grey Turner); cited in every textbook as classic signs of necrotizing hemorrhagic pancreatitis.",
  "Segundo a revisão de Wright (2016), esses sinais aparecem em ~1% ou menos dos casos, e também em outras causas de sangramento retroperitoneal (ruptura esplênica, aneurisma, etc.). O problema não é que \"não mudam nada\" quando presentes (podem até ter LR+ alto); é que quase nunca estão presentes. Sua AUSÊNCIA praticamente não muda a probabilidade (LR− ≈ 0,99), e esperar por eles atrasa o diagnóstico.":
    "According to the review by Wright (2016), these signs appear in ~1% of cases or fewer, and also in other causes of retroperitoneal bleeding (splenic rupture, aneurysm, etc.). The problem is not that they \"change nothing\" when present (they may even have a high LR+); it is that they are almost never present. Their ABSENCE practically does not change the probability (LR− ≈ 0.99), and waiting for them delays the diagnosis.",
  "Viés de disponibilidade e apelo estético/memorável de achados visuais raros.":
    "Availability bias and the aesthetic/memorable appeal of rare visual findings.",
  "Sinais de Tinel e Phalen Isolados (Túnel do Carpo)":
    "Isolated Tinel and Phalen Signs (Carpal Tunnel)",
  "Síndrome do Túnel do Carpo (STC)":
    "Carpal Tunnel Syndrome (CTS)",
  "Baixo Poder Discriminativo (LR+ ~ 1,3)":
    "Low Discriminating Power (LR+ ~ 1.3)",
  "Se/Sp ilustrativos, escolhidos para gerar LR+ ≈ 1,3, compatível com a conclusão da revisão (\"pouco ou nenhum valor diagnóstico\").":
    "Illustrative Se/Sp, chosen to yield an LR+ ≈ 1.3, consistent with the conclusion of the review (\"little or no diagnostic value\").",
  "D’Arcy & McGee, JAMA 2000;283:3110–7 (Rational Clinical Examination)":
    "D’Arcy & McGee, JAMA 2000;283:3110–7 (Rational Clinical Examination)",
  "Manobras de percussão (Tinel) e flexão do punho (Phalen) são tratadas como definidoras da Síndrome do Túnel do Carpo no exame físico.":
    "Percussion (Tinel) and wrist flexion (Phalen) maneuvers are treated as defining Carpal Tunnel Syndrome on physical examination.",
  "A revisão sistemática do JAMA (12 estudos comparados à eletroneuromiografia) concluiu que Tinel e Phalen têm pouco ou nenhum valor diagnóstico isolado, enquanto o diagrama da mão de Katz (LR 2,4) e a hipoalgesia no território do mediano (LR 3,1) ajudam mais.":
    "The JAMA systematic review (12 studies compared with electrodiagnostic testing) concluded that Tinel and Phalen have little or no diagnostic value in isolation, whereas the Katz hand diagram (LR 2.4) and hypalgesia in the median nerve territory (LR 3.1) help more.",
  "Persistência de manobras epônimas apesar de evidência sistemática contrária.":
    "Persistence of eponymous maneuvers despite systematic evidence to the contrary.",
  "Sinal de Murphy (Colecistite Aguda)":
    "Murphy's Sign (Acute Cholecystitis)",
  "Colecistite Aguda":
    "Acute Cholecystitis",
  "LR+ Modesto (2,8) com IC Amplo":
    "Modest LR+ (2.8) with a Wide CI",
  "Se 65% / Sp 77% foram escolhidos para reproduzir o LR+ combinado de 2,8 da meta-análise. Em meta-análises, o LR combinado não precisa coincidir com o calculado a partir da Se e da Sp combinadas.":
    "Se 65% / Sp 77% were chosen to reproduce the pooled LR+ of 2.8 from the meta-analysis. In meta-analyses, the pooled LR does not have to match the one calculated from the pooled Se and Sp.",
  "Trowbridge et al., JAMA 2003;289:80–6 (Rational Clinical Examination)":
    "Trowbridge et al., JAMA 2003;289:80–6 (Rational Clinical Examination)",
  "Frequentemente considerado suficiente à beira-leito para confirmar colecistite aguda.":
    "Often considered sufficient at the bedside to confirm acute cholecystitis.",
  "Na revisão sistemática do JAMA, o Sinal de Murphy teve LR+ = 2,8, mas com IC 95% de 0,8 a 8,6, ou seja, o intervalo inclui o 1,0. Os autores concluem que nenhum achado clínico isolado confirma ou exclui colecistite sem exame adicional (ex.: ultrassom).":
    "In the JAMA systematic review, Murphy's sign had an LR+ = 2.8, but with a 95% CI of 0.8 to 8.6, that is, the interval includes 1.0. The authors conclude that no isolated clinical finding confirms or rules out cholecystitis without further testing (e.g., ultrasound).",
  "Tratar um sinal de impacto moderado (LR+ ~2,8, cerca de +18 pontos percentuais partindo de 15%) como se fosse definitivo.":
    "Treating a sign of moderate impact (LR+ ~2.8, about +18 percentage points starting from 15%) as if it were definitive.",
  "FAN 1:160 em Check-up Assintomático (Armadilha do Rastreio)":
    "ANA 1:160 in an Asymptomatic Check-up (The Screening Trap)",
  "Lúpus Eritematoso Sistêmico (LES)":
    "Systemic Lupus Erythematosus (SLE)",
  "~99,7% dos Positivos São Alarme Falso":
    "~99.7% of Positives Are False Alarms",
  "Gonzaga, Bacchi & Souza, 2024; Leuchten et al., Arthritis Care Res 2018":
    "Gonzaga, Bacchi & Souza, 2024; Leuchten et al., Arthritis Care Res 2018",
  "\"O FAN deu positivo 1:160 e tem 96% de sensibilidade, então a paciente provavelmente tem Lúpus.\"":
    "\"The ANA came back positive at 1:160 and has 96% sensitivity, so the patient probably has lupus.\"",
  "O FAN 1:160 tem sensibilidade de ~96% e especificidade de ~86% (LR+ ≈ 6,9; Leuchten et al., 2018). Mas, com prevalência de LES de ~50 por 100.000 (0,05%), o VPP é de apenas ~0,34%: cerca de 997 em cada 1.000 resultados positivos são alarmes falsos.":
    "ANA 1:160 has a sensitivity of ~96% and a specificity of ~86% (LR+ ≈ 6.9; Leuchten et al., 2018). But with an SLE prevalence of ~50 per 100,000 (0.05%), the PPV is only ~0.34%: about 997 in every 1,000 positive results are false alarms.",
  "Negligência da taxa-base (base-rate neglect) e confusão entre Sensibilidade P(T+|D+) e VPP P(D+|T+).":
    "Base-rate neglect and confusion between Sensitivity P(T+|D+) and PPV P(D+|T+).",
  "Expansão Torácica Assimétrica (LR+ 44,1 | κ 0,85) em Pré-Teste Muito Baixo":
    "Asymmetric Chest Expansion (LR+ 44.1 | κ 0.85) at a Very Low Pre-Test Probability",
  "Pneumonia":
    "Pneumonia",
  "Altíssimo LR+ (44,1) e κ = 0,85":
    "Very High LR+ (44.1) and κ = 0.85",
  "A Se de 4,3% vem de um estudo com Sp de 100% citado pela CCJM; usamos Sp 99,9% para evitar divisão por zero (LR+ resultante ≈ 43). O pré-teste de 0,1% é uma extrapolação ilustrativa: o LR foi medido em adultos com tosse aguda.":
    "The Se of 4.3% comes from a study with an Sp of 100% cited by CCJM; we use an Sp of 99.9% to avoid division by zero (resulting LR+ ≈ 43). The pre-test probability of 0.1% is an illustrative extrapolation: the LR was measured in adults with acute cough.",
  "Diehr et al., 1984 (n=1.819); McGee; Shellenberger et al., Cleve Clin J Med 2017;84:943":
    "Diehr et al., 1984 (n=1,819); McGee; Shellenberger et al., Cleve Clin J Med 2017;84:943",
  "Achar que um sinal com LR+ altíssimo (44,1) e concordância interobservador excelente (κ = 0,85, maior que a leitura de infiltrado no RX de tórax, κ = 0,38) fecha o diagnóstico em qualquer pessoa.":
    "Thinking that a sign with a very high LR+ (44.1) and excellent interobserver agreement (κ = 0.85, higher than for reading an infiltrate on a chest X-ray, κ = 0.38) clinches the diagnosis in anyone.",
  "O LR foi derivado em adultos com tosse aguda (prevalência de pneumonia de 2,6% em Diehr et al.). Nesse contexto, um sinal positivo leva a probabilidade para ~54%. Num pré-teste ilustrativo de 0,1%, o mesmo sinal leva a apenas ~4%. O sinal é específico, mas raro (sensibilidade de ~5%), então sua ausência não exclui pneumonia (LR− ≈ 1).":
    "The LR was derived in adults with acute cough (pneumonia prevalence of 2.6% in Diehr et al.). In that context, a positive sign takes the probability to ~54%. At an illustrative pre-test probability of 0.1%, the same sign takes it to only ~4%. The sign is specific but rare (sensitivity of ~5%), so its absence does not rule out pneumonia (LR− ≈ 1).",
  "Ignorar que o LR+ multiplica a odds pré-teste: quando a odds inicial é minúscula (0,001), mesmo multiplicada por 44 continua pequena.":
    "Ignoring that the LR+ multiplies the pre-test odds: when the initial odds are tiny (0.001), they remain small even when multiplied by 44.",
  "Refluxo Abdominojugular Positivo (LR+ 8,0 | κ 0,92) em Pré-Teste Baixo":
    "Positive Abdominojugular Reflux (LR+ 8.0 | κ 0.92) at a Low Pre-Test Probability",
  "Insuficiência Cardíaca (Pressão de Enchimento do VE Elevada)":
    "Heart Failure (Elevated LV Filling Pressure)",
  "Alto LR+ (8,0) e Kappa Quase Perfeito (0,92)":
    "High LR+ (8.0) and Almost Perfect Kappa (0.92)",
  "A fonte reporta LR+ 8,0 e LR− 0,3; Se 72% / Sp 91% foram escolhidos para reproduzir esses LRs. O pré-teste de 0,5% é ilustrativo.":
    "The source reports LR+ 8.0 and LR− 0.3; Se 72% / Sp 91% were chosen to reproduce these LRs. The pre-test probability of 0.5% is illustrative.",
  "Shellenberger et al., Cleve Clin J Med 2017;84:943 (citando McGee)":
    "Shellenberger et al., Cleve Clin J Med 2017;84:943 (citing McGee)",
  "Por ter concordância interobservador quase perfeita (κ = 0,92, muito superior à ausculta de B3, κ = 0,18, e de B4, κ = 0,05) e LR+ = 8,0, muitos pensam que sua presença isolada confirma insuficiência cardíaca.":
    "Because it has almost perfect interobserver agreement (κ = 0.92, far better than auscultation of S3, κ = 0.18, and of S4, κ = 0.05) and LR+ = 8.0, many people think that its presence alone confirms heart failure.",
  "Num cenário ilustrativo de probabilidade muito baixa (0,5%, ex.: check-up sem dispneia), a probabilidade pós-teste vai de 0,5% para apenas ~3,9%. Já num paciente com dispneia e pré-teste de 30%, salta para ~77%.":
    "In an illustrative scenario of very low probability (0.5%, e.g., a check-up without dyspnea), the post-test probability goes from 0.5% to only ~3.9%. In a patient with dyspnea and a pre-test probability of 30%, however, it jumps to ~77%.",
  "Confundir alta reprodutibilidade (κ = 0,92) e alto LR+ (8,0) com certeza diagnóstica independente do contexto.":
    "Mistaking high reproducibility (κ = 0.92) and a high LR+ (8.0) for diagnostic certainty regardless of context.",
  "FAN 1:160 em Suspeita Clínica Fundamentada (Pré-Teste 30%)":
    "ANA 1:160 with Well-Founded Clinical Suspicion (Pre-Test 30%)",
  "Alto Valor Contextual (VPP ~75% / VPN ~98%)":
    "High Contextual Value (PPV ~75% / NPV ~98%)",
  "Gonzaga, Bacchi & Souza, 2024; Leuchten et al., 2018":
    "Gonzaga, Bacchi & Souza, 2024; Leuchten et al., 2018",
  "Mesmo exame do item anterior, mas agora precedido por anamnese e exame físico criteriosos.":
    "The same test as in the previous item, but now preceded by a careful history and physical examination.",
  "Em mulher jovem com fadiga, artralgia e lesões cutâneas (probabilidade pré-teste estimada em 30%), o mesmo FAN positivo eleva a probabilidade pós-teste (VPP) para ~74,6%, e um FAN negativo reduz a chance de LES para ~2,0% (VPN ≈ 98%).":
    "In a young woman with fatigue, arthralgia and skin lesions (pre-test probability estimated at 30%), the same positive ANA raises the post-test probability (PPV) to ~74.6%, and a negative ANA reduces the chance of SLE to ~2.0% (NPV ≈ 98%).",
  "Demonstra a tese central de Gonzaga et al. (2024): o valor de um exame depende diretamente da qualidade do raciocínio clínico que motivou o pedido.":
    "Demonstrates the central thesis of Gonzaga et al. (2024): the value of a test depends directly on the quality of the clinical reasoning that prompted the order.",
  // ---- js/data.js: clinical cases (Section 4) ----
  "Caso 1: O Dilema do FAN no Lúpus — Rastreio vs. Suspeita Clínica":
    "Case 1: The ANA Dilemma in Lupus — Screening vs. Clinical Suspicion",
  "Gonzaga YBM, Bacchi AD, Souza VBP, 2024; Leuchten et al., 2018":
    "Gonzaga YBM, Bacchi AD, Souza VBP, 2024; Leuchten et al., 2018",
  "Compare dois cenários do mesmo exame laboratorial (FAN título 1:160, Sensibilidade ~96%, Especificidade ~86%, LR+ ≈ 6,9, LR− ≈ 0,047). Veja por que o raciocínio pré-teste define se o exame ajuda ou se fabrica \"overdiagnosis\".":
    "Compare two scenarios for the same laboratory test (ANA titer 1:160, Sensitivity ~96%, Specificity ~86%, LR+ ≈ 6.9, LR− ≈ 0.047). See why pre-test reasoning determines whether the test helps or manufactures \"overdiagnosis\".",
  "Os resultados \"positivo\" e \"negativo\" são alternativas: aplicar um desmarca o outro.":
    "The \"positive\" and \"negative\" results are alternatives: applying one deselects the other.",
  "Cenário A: Rastreio Assintomático (Prevalência 0,05%)":
    "Scenario A: Asymptomatic Screening (Prevalence 0.05%)",
  "Paciente assintomática solicita \"bateria completa de exames\" em check-up. Prevalência de LES ≈ 50 por 100.000 habitantes (0,05%).":
    "An asymptomatic patient requests a \"full battery of tests\" at a check-up. SLE prevalence ≈ 50 per 100,000 inhabitants (0.05%).",
  "Cenário B: Mulher jovem c/ artralgia, fadiga e rash (Pré-teste 30%)":
    "Scenario B: Young woman with arthralgia, fatigue and rash (Pre-test 30%)",
  "Mulher jovem com história clínica estruturada de fadiga, artralgia inflamatória e lesões cutâneas. O clínico estima probabilidade pré-teste de 30%.":
    "A young woman with a structured clinical history of fatigue, inflammatory arthralgia and skin lesions. The clinician estimates a pre-test probability of 30%.",
  "Resultado: FAN Reagente (Título ≥ 1:160)":
    "Result: Positive ANA (Titer ≥ 1:160)",
  "Sensibilidade ~96%, Especificidade ~86% → LR+ ≈ 6,9 (Leuchten et al., 2018)":
    "Sensitivity ~96%, Specificity ~86% → LR+ ≈ 6.9 (Leuchten et al., 2018)",
  "No Cenário A (pré-teste 0,05%), a probabilidade pós-teste sobe para apenas ~0,34%: cerca de 997 de cada 1.000 positivos são alarmes falsos. Já no Cenário B (pré-teste 30%), a probabilidade salta para ~74,6%, o que justifica investigação confirmatória específica (anti-dsDNA, anti-Sm, complemento).":
    "In Scenario A (pre-test 0.05%), the post-test probability rises to only ~0.34%: about 997 of every 1,000 positives are false alarms. In Scenario B (pre-test 30%), however, the probability jumps to ~74.6%, which justifies specific confirmatory testing (anti-dsDNA, anti-Sm, complement).",
  "Alternativa: Resultado FAN Não-Reagente (−)":
    "Alternative: Negative ANA Result (−)",
  "LR− = (1 − 0,96) / 0,86 ≈ 0,047":
    "LR− = (1 − 0.96) / 0.86 ≈ 0.047",
  "No Cenário B (pré-teste 30%), um FAN negativo derruba a probabilidade de Lúpus de 30% para ~2,0% (VPN ≈ 98%), o que permite considerar LES improvável e investigar outros diagnósticos.":
    "In Scenario B (pre-test 30%), a negative ANA brings the probability of lupus down from 30% to ~2.0% (NPV ≈ 98%), which makes it reasonable to consider SLE unlikely and investigate other diagnoses.",
  "Caso 2: Suspeita de Meningite no Pronto-Socorro":
    "Case 2: Suspected Meningitis in the Emergency Department",
  "Nakao et al., Am J Emerg Med 2014 (n=230); de Alencar et al., BMJ EBM":
    "Nakao et al., Am J Emerg Med 2014 (n=230); de Alencar et al., BMJ EBM",
  "Paciente adulto, lúcido, chega ao pronto-socorro com cefaleia e febre. Na coorte prospectiva de Nakao et al. (2014), 20% (47/230) dos adultos submetidos à punção lombar tinham pleocitose no líquor. O que acontece quando você pesquisa os famosos sinais meníngeos?":
    "An alert adult patient arrives at the emergency department with headache and fever. In the prospective cohort of Nakao et al. (2014), 20% (47/230) of the adults who underwent lumbar puncture had pleocytosis in the cerebrospinal fluid. What happens when you look for the famous meningeal signs?",
  "⚠️ Multiplicar LRs em sequência só é válido se os achados forem independentes entre si. Brudzinski, Kernig e jolt medem a mesma coisa (irritação meníngea), então essa multiplicação é uma simplificação. Aqui o efeito é desprezível porque todos os LRs estão perto de 1, mas com sinais mais fortes o erro pode ser grande. Além disso, os LRs vêm de estimativas com intervalos de confiança largos (1 paciente em 47 com Brudzinski/Kernig).":
    "⚠️ Multiplying LRs in sequence is only valid if the findings are independent of each other. Brudzinski, Kernig and jolt measure the same thing (meningeal irritation), so this multiplication is a simplification. Here the effect is negligible because all the LRs are close to 1, but with stronger signs the error can be large. In addition, the LRs come from estimates with wide confidence intervals (1 patient in 47 with Brudzinski/Kernig).",
  "Coorte de Emergência (Pré-teste = 20%)":
    "Emergency Department Cohort (Pre-test = 20%)",
  "Prevalência de pleocitose (≥ 5 células) nos 230 adultos avaliados com punção lombar em 2 prontos-socorros acadêmicos.":
    "Prevalence of pleocytosis (≥ 5 cells) in the 230 adults evaluated with lumbar puncture in 2 academic emergency departments.",
  "1. Sinal de Brudzinski AUSENTE (−)":
    "1. Brudzinski's Sign ABSENT (−)",
  "Se = 1/47 (2,1%), Sp = 178/182 (97,8%) → LR− = 0,979 / 0,978 ≈ 1,00":
    "Se = 1/47 (2.1%), Sp = 178/182 (97.8%) → LR− = 0.979 / 0.978 ≈ 1.00",
  "Impacto praticamente nulo (20% → 20%). Como o sinal só apareceu em ~2% dos pacientes com meningite, sua ausência não reduz o risco.":
    "Practically no impact (20% → 20%). Since the sign appeared in only ~2% of the patients with meningitis, its absence does not reduce the risk.",
  "2. Sinal de Kernig AUSENTE (−)":
    "2. Kernig's Sign ABSENT (−)",
  "Se = 1/47 (2,1%), Sp = 177/182 (97,3%) → LR− = 0,979 / 0,973 ≈ 1,01":
    "Se = 1/47 (2.1%), Sp = 177/182 (97.3%) → LR− = 0.979 / 0.973 ≈ 1.01",
  "A probabilidade permanece em ~20%. Descartar meningite porque \"Brudzinski e Kernig são negativos\" é um erro induzido pela semiologia romantizada.":
    "The probability stays at ~20%. Ruling out meningitis because \"Brudzinski and Kernig are negative\" is an error induced by romanticized semiology.",
  "3. Jolt Accentuation of Headache AUSENTE (−)":
    "3. Jolt Accentuation of Headache ABSENT (−)",
  "Se = 9/43 (20,9%), Sp = 126/154 (81,8%) → LR− = 0,791 / 0,818 ≈ 0,97 (avaliado só nos 197 com cefaleia)":
    "Se = 9/43 (20.9%), Sp = 126/154 (81.8%) → LR− = 0.791 / 0.818 ≈ 0.97 (assessed only in the 197 with headache)",
  "Mesmo com a manobra de jolt negativa, a probabilidade continua em ~19,6%, muito acima de um limiar razoável para realizar a punção lombar.":
    "Even with a negative jolt maneuver, the probability is still ~19.6%, well above a reasonable threshold for performing a lumbar puncture.",
  "Caso 3: Derrame Pericárdico, a Ilusão da Tríade de Beck e o Pulso Paradoxal":
    "Case 3: Pericardial Effusion, the Illusion of Beck's Triad and Pulsus Paradoxus",
  "Paciente com dispneia e taquicardia, com derrame pericárdico visto no ultrassom à beira-leito (POCUS). A pergunta é: há tamponamento? A tradição manda procurar a Tríade de Beck (1935): hipotensão, bulhas abafadas e estase jugular. A revisão do JAMA mostra que o achado com dado útil é outro.":
    "A patient with dyspnea and tachycardia, with a pericardial effusion seen on point-of-care ultrasound (POCUS). The question is: is there tamponade? Tradition says to look for Beck's triad (1935): hypotension, muffled heart sounds and jugular venous distension. The JAMA review shows that the finding with useful data is another one.",
  "O pré-teste de 25% e o LR do passo 1 são ilustrativos (Roy et al. não reportam especificidades para hipotensão nem para bulhas abafadas). Os LRs do pulso paradoxal vêm de 1 estudo citado por Roy et al. Os passos 2 e 3 são alternativas: aplicar um desmarca o outro.":
    "The pre-test probability of 25% and the LR in step 1 are illustrative (Roy et al. do not report specificities for hypotension or for muffled heart sounds). The LRs for pulsus paradoxus come from 1 study cited by Roy et al. Steps 2 and 3 are alternatives: applying one deselects the other.",
  "Derrame pericárdico conhecido, suspeita de tamponamento (25%, ilustrativo)":
    "Known pericardial effusion, suspected tamponade (25%, illustrative)",
  "Paciente no pronto-socorro com dispneia e derrame pericárdico ao POCUS.":
    "Patient in the emergency department with dyspnea and pericardial effusion on POCUS.",
  "1. Pressão arterial normal e bulhas audíveis (Beck \"negativa\")":
    "1. Normal blood pressure and audible heart sounds (\"negative\" Beck)",
  "Sensibilidade da hipotensão = 26%; das bulhas abafadas = 28% (Roy et al., 2007). LR− ilustrativo ≈ 0,87":
    "Sensitivity of hypotension = 26%; of muffled heart sounds = 28% (Roy et al., 2007). Illustrative LR− ≈ 0.87",
  "Mais de 70% dos pacientes com tamponamento não têm hipotensão nem bulhas abafadas, e no estudo de Stolz et al. (2017) nenhum paciente com derrame tinha a tríade completa. A ausência da tríade quase não muda a probabilidade.":
    "More than 70% of patients with tamponade do not have hypotension, the same goes for muffled heart sounds, and in the study by Stolz et al. (2017) no patient with an effusion had the complete triad. The absence of the triad barely changes the probability.",
  "2. Pulso paradoxal > 10 mmHg (+)":
    "2. Pulsus paradoxus > 10 mm Hg (+)",
  "LR+ = 3,3 (IC 95% 1,8–6,3), 1 estudo citado por Roy et al. (2007)":
    "LR+ = 3.3 (95% CI 1.8–6.3), 1 study cited by Roy et al. (2007)",
  "Em paciente com derrame, pulso paradoxal > 10 mmHg aumenta a chance de tamponamento. Mesmo assim, a confirmação exige avaliação adicional (ecocardiograma com sinais de colapso de câmaras).":
    "In a patient with an effusion, pulsus paradoxus > 10 mm Hg increases the chance of tamponade. Even so, confirmation requires further evaluation (echocardiogram with signs of chamber collapse).",
  "3. Alternativa: Pulso paradoxal ≤ 10 mmHg (−)":
    "3. Alternative: Pulsus paradoxus ≤ 10 mm Hg (−)",
  "LR− = 0,03 (IC 95% 0,01–0,24), 1 estudo citado por Roy et al. (2007)":
    "LR− = 0.03 (95% CI 0.01–0.24), 1 study cited by Roy et al. (2007)",
  "Um pulso paradoxal ≤ 10 mmHg reduz muito a probabilidade de tamponamento. Ironicamente, esse é um achado clássico muitas vezes esquecido em favor da tríade de Beck.":
    "Pulsus paradoxus ≤ 10 mm Hg greatly reduces the probability of tamponade. Ironically, this is a classic finding that is often forgotten in favor of Beck's triad.",
  "Caso 4: Fita Urinária, Efeito de Espectro e Por Que Não Pedir o Exame":
    "Case 4: Urine Dipstick, Spectrum Effect and Why Not to Order the Test",
  "Lachs et al., Ann Intern Med 1992; Leeflang et al., J Clin Epidemiol 2009; Vaughn et al., JAMA Intern Med 2023":
    "Lachs et al., Ann Intern Med 1992; Leeflang et al., J Clin Epidemiol 2009; Vaughn et al., JAMA Intern Med 2023",
  "Duas lições. (1) Efeito de espectro: a mesma fita reagente (esterase leucocitária ou nitrito) tem desempenho diferente conforme o quadro clínico do paciente. Em Lachs et al. (1992), o padrão-ouro foi a urocultura (bacteriúria), não a \"infecção clínica\". (2) Diagnostic stewardship: em quem não tem sintomas urinários, uma cultura positiva costuma ser bacteriúria assintomática real, que na maioria das situações não deve ser tratada.":
    "Two lessons. (1) Spectrum effect: the same dipstick (leukocyte esterase or nitrite) performs differently depending on the patient's clinical picture. In Lachs et al. (1992), the gold standard was the urine culture (bacteriuria), not \"clinical infection\". (2) Diagnostic stewardship: in people without urinary symptoms, a positive culture is usually true asymptomatic bacteriuria, which in most situations should not be treated.",
  "Os pré-testes de 5% e 60% são ilustrativos. Em Lachs et al., os grupos foram definidos pela probabilidade estimada pelo clínico (≤ 50% vs. > 50%), não por uma prevalência fixa. As especificidades (78% e 42%) seguem a forma como Leeflang et al. (2009) citam o estudo.":
    "The pre-test probabilities of 5% and 60% are illustrative. In Lachs et al., the groups were defined by the probability estimated by the clinician (≤ 50% vs. > 50%), not by a fixed prevalence. The specificities (78% and 42%) follow the way Leeflang et al. (2009) cite the study.",
  "Baixa suspeita clínica (pré-teste ilustrativo 5%)":
    "Low clinical suspicion (illustrative pre-test 5%)",
  "Paciente sem disúria, febre ou dor lombar. No grupo de baixa suspeita de Lachs et al., a fita teve Se 56% e Sp ~78% (LR+ ≈ 2,5).":
    "Patient without dysuria, fever or flank pain. In the low-suspicion group of Lachs et al., the dipstick had Se 56% and Sp ~78% (LR+ ≈ 2.5).",
  "Alta suspeita clínica (pré-teste ilustrativo 60%)":
    "High clinical suspicion (illustrative pre-test 60%)",
  "Paciente com disúria aguda e polaciúria. No grupo de alta suspeita, a sensibilidade subiu para 92% e a especificidade caiu para ~42% (LR+ ≈ 1,6; LR− ≈ 0,19).":
    "Patient with acute dysuria and urinary frequency. In the high-suspicion group, the sensitivity rose to 92% and the specificity fell to ~42% (LR+ ≈ 1.6; LR− ≈ 0.19).",
  "1. Fita Reagente Urinária Positiva (+)":
    "1. Positive Urine Dipstick (+)",
  "Grupo de baixa suspeita: Se 56%, Sp ~78% → LR+ ≈ 2,5":
    "Low-suspicion group: Se 56%, Sp ~78% → LR+ ≈ 2.5",
  "Grupo de alta suspeita: Se 92%, Sp ~42% → LR+ ≈ 1,6":
    "High-suspicion group: Se 92%, Sp ~42% → LR+ ≈ 1.6",
  "Repare que o LR+ muda com o grupo (efeito de espectro): a fita é mais sensível e menos específica nos pacientes muito sintomáticos. Na baixa suspeita, um resultado positivo leva a probabilidade de bacteriúria de 5% para ~12%. Como explicam Vaughn & Morgan (2024), um resultado positivo dispara um forte viés de ação: é psicologicamente difícil não tratar.":
    "Notice that the LR+ changes with the group (spectrum effect): the dipstick is more sensitive and less specific in highly symptomatic patients. With low suspicion, a positive result takes the probability of bacteriuria from 5% to ~12%. As Vaughn & Morgan (2024) explain, a positive result triggers a strong action bias: it is psychologically hard not to treat.",
  "2. Alternativa: Fita Reagente Negativa (−)":
    "2. Alternative: Negative Dipstick (−)",
  "Grupo de baixa suspeita: LR− = 0,44 / 0,78 ≈ 0,56":
    "Low-suspicion group: LR− = 0.44 / 0.78 ≈ 0.56",
  "Grupo de alta suspeita: LR− = 0,08 / 0,42 ≈ 0,19":
    "High-suspicion group: LR− = 0.08 / 0.42 ≈ 0.19",
  "Na alta suspeita, uma fita negativa reduz bastante a probabilidade (LR− ≈ 0,19). Na baixa suspeita, ela muda pouco (LR− ≈ 0,56). O mesmo exame tem \"poder\" diferente conforme o paciente.":
    "With high suspicion, a negative dipstick reduces the probability considerably (LR− ≈ 0.19). With low suspicion, it changes little (LR− ≈ 0.56). The same test has different \"power\" depending on the patient.",
  "Diagnostic stewardship na prática: num estudo com 46 hospitais de Michigan (Vaughn et al., JAMA Intern Med 2023), o uso de antibiótico relacionado à bacteriúria assintomática caiu de 29,1% para 17,1%, associado principalmente à redução de uroculturas desnecessárias. A proporção de pacientes com bacteriúria assintomática que recebiam antibiótico mudou pouco (82% → 76%). Moral: a forma mais eficaz de não tratar um resultado positivo irrelevante é não pedir o exame sem indicação.":
    "Diagnostic stewardship in practice: in a study of 46 Michigan hospitals (Vaughn et al., JAMA Intern Med 2023), antibiotic use related to asymptomatic bacteriuria fell from 29.1% to 17.1%, mainly associated with a reduction in unnecessary urine cultures. The proportion of patients with asymptomatic bacteriuria who received antibiotics changed little (82% → 76%). The moral: the most effective way not to treat an irrelevant positive result is not to order the test without an indication.",
  // ---- js/data.js: high-kappa signs (Section 1) ----
  "Expansão Torácica Assimétrica (Pneumonia)":
    "Asymmetric Chest Expansion (Pneumonia)",
  "Diehr et al., 1984 (n=1.819); McGee; Shellenberger et al., Cleve Clin J Med 2017":
    "Diehr et al., 1984 (n=1,819); McGee; Shellenberger et al., Cleve Clin J Med 2017",
  "Teste do Refluxo Abdominojugular (Insuficiência Cardíaca)":
    "Abdominojugular Reflux Test (Heart Failure)",
  "Shellenberger et al., Cleve Clin J Med 2017 (citando McGee)":
    "Shellenberger et al., Cleve Clin J Med 2017 (citing McGee)",
  // ---- js/data.js: confidence interval notes ----
  "Nakao et al., 2014":
    "Nakao et al., 2014",
  "Contagens exatas da Tabela 2 do artigo (sinais anotados em 229 pacientes: 47 com pleocitose, 182 sem); IC de Wilson calculado aqui. Atenção: os IC de sensibilidade da Tabela 3 do artigo são mais estreitos porque parecem ter sido calculados com o n total (229), e não com os 47 doentes.":
    "Exact counts from Table 2 of the article (signs recorded in 229 patients: 47 with pleocytosis, 182 without); Wilson CI calculated here. Caution: the sensitivity CIs in Table 3 of the article are narrower because they seem to have been calculated with the total n (229), not with the 47 patients with the disease.",
  "Leuchten et al., 2018 (meta-regressão, título 1:160)":
    "Leuchten et al., 2018 (meta-regression, titer 1:160)",
  "IC 95% reportados no resumo da meta-regressão.":
    "95% CIs reported in the abstract of the meta-regression.",
  "Trowbridge et al., 2003":
    "Trowbridge et al., 2003",
  "A revisão reporta o IC do LR+ combinado, não de Se/Sp. O intervalo inclui 1: o sinal pode não mudar nada.":
    "The review reports the CI of the pooled LR+, not of Se/Sp. The interval includes 1: the sign may change nothing.",
  "A revisão de Roy et al. (2007) não reporta IC para este achado, e a especificidade aqui é uma suposição didática.":
    "The review by Roy et al. (2007) does not report a CI for this finding, and the specificity here is an assumption made for teaching purposes.",
  "Fonte original não verificada; não sabemos o tamanho da amostra.":
    "Original source not verified; we do not know the sample size.",
  "Não verificamos os denominadores das fontes (carta que resume estudos antigos); sem eles não dá para calcular o IC.":
    "We have not verified the denominators of the sources (a letter summarizing older studies); without them, the CI cannot be calculated.",
  "Não há estudo com grupo de comparação; a especificidade é uma suposição didática.":
    "There is no study with a comparison group; the specificity is an assumption made for teaching purposes.",
  "Se/Sp ilustrativos, escolhidos para reproduzir a conclusão da revisão.":
    "Illustrative Se/Sp, chosen to reproduce the conclusion of the review.",
  "Não verificamos os denominadores do estudo original; a especificidade foi ajustada para evitar divisão por zero.":
    "We have not verified the denominators of the original study; the specificity was adjusted to avoid division by zero.",
  "Se/Sp escolhidos para reproduzir os LRs publicados; a fonte secundária não traz IC.":
    "Se/Sp chosen to reproduce the published LRs; the secondary source gives no CI.",
  // ---- js/data.js: glossary ----
  "Probabilidade pré-teste":
    "Pre-test probability",
  "Quão provável é a doença antes do exame, considerando quem é o paciente e o que ele sente.":
    "How likely the disease is before the test, considering who the patient is and what they feel.",
  "Quão provável é a doença <em>antes</em> do exame, considerando quem é o paciente e o que ele sente. Num check-up, Lúpus é raríssimo (~5 em 10.000); numa jovem com artrite e manchas na pele, bem mais provável.":
    "How likely the disease is <em>before</em> the test, considering who the patient is and what they feel. At a check-up, lupus is extremely rare (~5 in 10,000); in a young woman with arthritis and skin rashes, it is far more likely.",
  "Sensibilidade (Se)":
    "Sensitivity (Se)",
  "De 100 pessoas que TÊM a doença, quantas o exame acerta (dá positivo).":
    "Out of 100 people who HAVE the disease, how many the test gets right (positive result).",
  "De 100 pessoas <strong>que têm</strong> a doença, quantas o exame acerta (dá positivo)? FAN: 96 de 100. Exame muito sensível raramente \"deixa passar\" um doente.":
    "Out of 100 people <strong>who have</strong> the disease, how many does the test get right (positive result)? ANA: 96 out of 100. A very sensitive test rarely \"misses\" someone with the disease.",
  "Especificidade (Sp)":
    "Specificity (Sp)",
  "De 100 pessoas que NÃO têm a doença, quantas o exame acerta (dá negativo). As outras são falsos-positivos.":
    "Out of 100 people who do NOT have the disease, how many the test gets right (negative result). The others are false positives.",
  "De 100 pessoas <strong>que não têm</strong> a doença (não quer dizer \"saudáveis\"), quantas o exame acerta (dá negativo)? FAN: 86 de 100. As outras 14 são <em>falsos-positivos</em>.":
    "Out of 100 people <strong>who do not have</strong> the disease (which does not mean \"healthy\"), how many does the test get right (negative result)? ANA: 86 out of 100. The other 14 are <em>false positives</em>.",
  "Valor preditivo positivo (VPP)":
    "Positive predictive value (PPV)",
  "\"Deu positivo, qual a chance de eu ter?\" Depende muito da probabilidade pré-teste.":
    "\"It came back positive; what is the chance that I have it?\" It depends heavily on the pre-test probability.",
  "A pergunta do paciente: \"deu positivo, então qual a chance de eu ter?\". Depende muito da probabilidade pré-teste. FAN no check-up: ~0,3%. Na suspeita clínica forte: ~75%.":
    "The patient's question: \"it came back positive, so what is the chance that I have it?\". It depends heavily on the pre-test probability. ANA at a check-up: ~0.3%. With strong clinical suspicion: ~75%.",
  "Odds (chance a favor : contra)":
    "Odds (chance in favor : against)",
  "Probabilidade escrita como nas apostas: 20% = \"1 para 4\". Com odds, Bayes vira uma multiplicação.":
    "Probability written the way bettors do: 20% = \"1 to 4\". With odds, Bayes becomes a multiplication.",
  "Outra forma de escrever probabilidade, como nas apostas: 20% = \"1 para 4\" (20 ÷ 80 = 0,25). É útil porque com odds a regra de Bayes vira uma multiplicação simples.":
    "Another way of writing probability, as in betting: 20% = \"1 to 4\" (20 ÷ 80 = 0.25). It is useful because with odds Bayes' rule becomes a simple multiplication.",
  "Razão de verossimilhança (LR)":
    "Likelihood ratio (LR)",
  "Quantas vezes o achado é mais comum em quem tem a doença do que em quem não tem. Odds depois = odds antes × LR. LR = 1 não muda nada.":
    "How many times more common the finding is in those who have the disease than in those who do not. Odds after = odds before × LR. LR = 1 changes nothing.",
  "Quantas vezes o achado é mais comum em quem tem a doença do que em quem não tem. LR+ = Se ÷ (1 − Sp). <strong>Odds depois = odds antes × LR.</strong> LR = 1: não muda nada. LR &gt; 10 ou &lt; 0,1: muda muito.":
    "How many times more common the finding is in those who have the disease than in those who do not. LR+ = Se ÷ (1 − Sp). <strong>Odds after = odds before × LR.</strong> LR = 1: changes nothing. LR &gt; 10 or &lt; 0.1: changes a lot.",
  "Kappa (κ)":
    "Kappa (κ)",
  "Quanto dois examinadores concordam além do acaso. 0 = como jogar moeda; 1 = concordância perfeita.":
    "How much two examiners agree beyond chance. 0 = like flipping a coin; 1 = perfect agreement.",
  "Quanto dois examinadores concordam além do que concordariam por sorte. 0 = como jogar moeda; 1 = concordância perfeita. Um sinal em que os médicos não concordam não pode ser confiável.":
    "How much two examiners agree beyond what they would agree by luck. 0 = like flipping a coin; 1 = perfect agreement. A sign that physicians do not agree on cannot be reliable.",
  "Intervalo de confiança (IC 95%)":
    "Confidence interval (95% CI)",
  "A faixa de valores compatíveis com os dados. Estudos pequenos dão faixas largas.":
    "The range of values compatible with the data. Small studies give wide ranges.",
  "A faixa de valores compatíveis com os dados. Se um estudo viu o sinal em 1 de 47 doentes, a sensibilidade \"2%\" pode ser de 0,4% a 11%. Estudos pequenos dão faixas largas.":
    "The range of values compatible with the data. If a study saw the sign in 1 of 47 patients with the disease, the \"2%\" sensitivity could be anywhere from 0.4% to 11%. Small studies give wide ranges.",
  "Efeito de espectro":
    "Spectrum effect",
  "O mesmo exame pode ter Se e Sp diferentes em pacientes mais ou menos graves, ou em outro local.":
    "The same test can have a different Se and Sp in more or less severely ill patients, or in another setting.",
  "O mesmo exame pode ter Se e Sp diferentes em pacientes mais ou menos graves, ou em outro local (PS vs. ambulatório). Por isso, números de um estudo nem sempre valem para o seu paciente.":
    "The same test can have a different Se and Sp in more or less severely ill patients, or in another setting (ED vs. outpatient clinic). That is why the numbers from a study do not always apply to your patient.",
  "Probabilidade pós-teste":
    "Post-test probability",
  "A probabilidade da doença depois de conhecer o resultado: pré-teste combinada com a razão de verossimilhança.":
    "The probability of the disease after learning the result: the pre-test probability combined with the likelihood ratio.",
  "A probabilidade da doença <em>depois</em> de conhecer o resultado do exame ou do sinal: a pré-teste combinada com a razão de verossimilhança. FAN positivo num check-up: de ~0,05% para ~0,3%.":
    "The probability of the disease <em>after</em> learning the result of the test or sign: the pre-test probability combined with the likelihood ratio. Positive ANA at a check-up: from ~0.05% to ~0.3%.",
  "Valor preditivo negativo (VPN)":
    "Negative predictive value (NPV)",
  "\"Deu negativo, qual a chance de eu realmente não ter?\" Também depende da probabilidade pré-teste.":
    "\"It came back negative; what is the chance that I really do not have it?\" It also depends on the pre-test probability.",
  "A pergunta inversa: \"deu negativo, qual a chance de eu realmente não ter?\". Também depende da probabilidade pré-teste: quanto mais rara a doença, mais alto o VPN, mesmo com um exame fraco.":
    "The opposite question: \"it came back negative; what is the chance that I really do not have it?\". It also depends on the pre-test probability: the rarer the disease, the higher the NPV, even with a weak test.",
  "Falso-positivo":
    "False positive",
  "Resultado positivo em quem não tem a doença. Quando a doença é rara, são a maioria dos positivos.":
    "A positive result in someone who does not have the disease. When the disease is rare, they are the majority of the positives.",
  "Resultado positivo em quem <strong>não</strong> tem a doença. Com especificidade de 86%, 14 de cada 100 pessoas sem Lúpus têm FAN positivo. Num check-up, elas são a imensa maioria dos positivos (~99,7%).":
    "A positive result in someone who does <strong>not</strong> have the disease. With a specificity of 86%, 14 out of every 100 people without lupus have a positive ANA. At a check-up, they are the vast majority of the positives (~99.7%).",
  "Prevalência (taxa-base)":
    "Prevalence (base rate)",
  "Quantas pessoas de um grupo têm a doença. É o ponto de partida da probabilidade pré-teste.":
    "How many people in a group have the disease. It is the starting point for the pre-test probability.",
  "Quantas pessoas de um grupo têm a doença num dado momento. É o ponto de partida da probabilidade pré-teste: o mesmo exame significa coisas diferentes num check-up e num ambulatório especializado.":
    "How many people in a group have the disease at a given time. It is the starting point for the pre-test probability: the same test means different things at a check-up and in a specialist clinic.",
  "Patognomônico":
    "Pathognomonic",
  "Sinal que, sozinho, garantiria o diagnóstico. Quase nenhum achado tem especificidade de 100%.":
    "A sign that, on its own, would guarantee the diagnosis. Almost no finding has a specificity of 100%.",
  "Diz-se de um sinal que, sozinho, garantiria o diagnóstico (só apareceria nessa doença). Na prática, quase nenhum achado tem especificidade de 100%, por isso este site trata a palavra com desconfiança.":
    "Said of a sign that, on its own, would guarantee the diagnosis (it would appear only in that disease). In practice, almost no finding has a specificity of 100%, which is why this site treats the word with suspicion.",
  // ---- js/data.js: exercises, Section 0 ----
  "Um teste tem sensibilidade de 90%. O que isso quer dizer?":
    "A test has a sensitivity of 90%. What does that mean?",
  "De cada 100 pessoas que dão positivo, 90 têm a doença.":
    "Out of every 100 people who test positive, 90 have the disease.",
  "Essa é a pergunta \"reversa\": o valor preditivo positivo (VPP). Confundir sensibilidade com VPP é um erro muito comum, e é o tema deste site.":
    "That is the \"reverse\" question: the positive predictive value (PPV). Confusing sensitivity with PPV is a very common mistake, and it is the theme of this site.",
  "De cada 100 pessoas que têm a doença, 90 dão positivo.":
    "Out of every 100 people who have the disease, 90 test positive.",
  "Isso. A sensibilidade parte de quem TEM a doença e pergunta quantos o teste encontra (no cão: 18 de 20).":
    "That's it. Sensitivity starts from those who HAVE the disease and asks how many the test finds (for the dog: 18 out of 20).",
  "De cada 100 pessoas sem a doença, 90 dão negativo.":
    "Out of every 100 people without the disease, 90 test negative.",
  "Isso é a especificidade: ela olha para quem NÃO tem a doença.":
    "That is specificity: it looks at those who do NOT have the disease.",
  "O teste acerta 90% de todas as vezes.":
    "The test is right 90% of the time overall.",
  "Essa seria a \"acurácia global\", que mistura doentes e não doentes e muda conforme a proporção de doentes. A sensibilidade olha só para quem tem a doença.":
    "That would be \"overall accuracy\", which mixes people with and without the disease and changes with the proportion of people who have it. Sensitivity looks only at those who have the disease.",
  "Uma doença atinge 1 em cada 100 pessoas. O teste encontra todos os doentes (sensibilidade 100%) e dá alarme falso em 10% de quem não tem (especificidade 90%). Uma pessoa sorteada deu positivo. Qual a chance aproximada de ela ter a doença?":
    "A disease affects 1 in every 100 people. The test finds everyone who has it (sensitivity 100%) and gives a false alarm in 10% of those who do not (specificity 90%). A randomly chosen person tested positive. What is the approximate chance that they have the disease?",
  "Cerca de 90%":
    "About 90%",
  "É um chute muito comum, mas ignora a taxa-base. Em 1.000 pessoas: 10 doentes (todos positivos) e 990 sem a doença, das quais 99 dão alarme falso. 10 ÷ 109 ≈ 9%.":
    "This is a very common guess, but it ignores the base rate. In 1,000 people: 10 with the disease (all positive) and 990 without it, 99 of whom give a false alarm. 10 ÷ 109 ≈ 9%.",
  "Cerca de 50%":
    "About 50%",
  "Não é cara ou coroa: conte as pessoas. Em 1.000: 10 positivos verdadeiros e 99 alarmes falsos. 10 ÷ 109 ≈ 9%.":
    "It is not heads or tails: count the people. In 1,000: 10 true positives and 99 false alarms. 10 ÷ 109 ≈ 9%.",
  "Cerca de 9%":
    "About 9%",
  "Isso. Em 1.000 pessoas: 10 doentes, todos positivos; 990 sem a doença, 99 com alarme falso. 10 ÷ (10 + 99) ≈ 9%. Mesmo com sensibilidade perfeita!":
    "That's it. In 1,000 people: 10 with the disease, all positive; 990 without it, 99 with a false alarm. 10 ÷ (10 + 99) ≈ 9%. Even with perfect sensitivity!",
  "Cerca de 1%":
    "About 1%",
  "Isso ignora o teste. O positivo aumentou a chance de 1% para cerca de 9%: ajudou bastante, só não \"confirmou\".":
    "That ignores the test. The positive result raised the chance from 1% to about 9%: it helped a lot, it just did not \"confirm\".",
  "O mesmo cão farejador é usado (a) em todos os passageiros e (b) só em passageiros denunciados. O que muda entre as duas situações?":
    "The same sniffer dog is used (a) on all passengers and (b) only on passengers flagged by a tip-off. What changes between the two situations?",
  "A sensibilidade do cão.":
    "The dog's sensitivity.",
  "O faro do cão é o mesmo. Em princípio, sensibilidade e especificidade não dependem do grupo (na vida real podem mudar um pouco: é o \"efeito de espectro\", visto mais adiante).":
    "The dog's nose is the same. In principle, sensitivity and specificity do not depend on the group (in real life they can change a little: this is the \"spectrum effect\", covered later on).",
  "A chance de quem o cão aponta realmente levar algo (VPP).":
    "The chance that the person the dog points to is really carrying something (PPV).",
  "Isso. Com mais culpados no grupo, uma parte maior dos alarmes é verdadeira: de ~27% para ~89% na história.":
    "That's it. With more guilty people in the group, a larger share of the alarms is true: from ~27% to ~89% in the story.",
  "Nada: o cão é o mesmo, então o alarme vale o mesmo.":
    "Nothing: the dog is the same, so the alarm is worth the same.",
  "Esse é exatamente o erro de ignorar a probabilidade pré-teste. O mesmo alarme vale 27% num grupo e 89% no outro.":
    "That is exactly the mistake of ignoring the pre-test probability. The same alarm is worth 27% in one group and 89% in the other.",
  "Só a especificidade.":
    "Only the specificity.",
  "A especificidade (95%) é a mesma nos dois grupos. O que muda é quantos culpados e inocentes existem em cada grupo.":
    "The specificity (95%) is the same in both groups. What changes is how many guilty and innocent people there are in each group.",
  "Um sinal aparece em 20% de quem tem a doença e em 20% de quem não tem. O paciente tem o sinal. A probabilidade da doença...":
    "A sign appears in 20% of those who have the disease and in 20% of those who do not. The patient has the sign. The probability of the disease...",
  "aumenta, porque o sinal está presente.":
    "increases, because the sign is present.",
  "A presença de um sinal só ajuda se ele for MAIS comum em quem tem a doença do que em quem não tem. Aqui é igual nos dois grupos.":
    "The presence of a sign only helps if it is MORE common in those who have the disease than in those who do not. Here it is the same in both groups.",
  "não muda.":
    "does not change.",
  "Isso. O sinal é igualmente comum nos dois grupos, então não separa ninguém. Na linguagem técnica: razão de verossimilhança (LR) = 20% ÷ 20% = 1.":
    "That's it. The sign is equally common in both groups, so it does not separate anyone. In technical language: likelihood ratio (LR) = 20% ÷ 20% = 1.",
  "diminui.":
    "decreases.",
  "Só diminuiria se o sinal fosse mais comum em quem NÃO tem a doença.":
    "It would only decrease if the sign were more common in those who do NOT have the disease.",
  "passa a ser 20%.":
    "becomes 20%.",
  "20% é a frequência do sinal em cada grupo, não a chance de doença. A chance continua igual à de antes.":
    "20% is the frequency of the sign in each group, not the chance of disease. The chance stays the same as before.",
  // ---- js/data.js: exercises, Section 2 ----
  "Uma probabilidade de 20%, escrita como odds (chance a favor : contra), é:":
    "A probability of 20%, written as odds (chance in favor : against), is:",
  "1 para 5 (0,20)":
    "1 to 5 (0.20)",
  "Erro clássico: \"1 em 5\" é probabilidade. Em odds, compara-se a favor com contra: 20 a favor e 80 contra = 20 : 80 = 1 para 4.":
    "Classic mistake: \"1 in 5\" is a probability. In odds, you compare for with against: 20 in favor and 80 against = 20 : 80 = 1 to 4.",
  "1 para 4 (0,25)":
    "1 to 4 (0.25)",
  "Isso. Odds = p ÷ (1 − p) = 0,20 ÷ 0,80 = 0,25, ou seja, 1 para 4.":
    "That's it. Odds = p ÷ (1 − p) = 0.20 ÷ 0.80 = 0.25, that is, 1 to 4.",
  "4 para 1 (4,0)":
    "4 to 1 (4.0)",
  "Invertido: 4 para 1 corresponde a 80%.":
    "Reversed: 4 to 1 corresponds to 80%.",
  "1 para 2 (0,50)":
    "1 to 2 (0.50)",
  "1 para 2 corresponde a cerca de 33%. Para 20%: 20 a favor, 80 contra = 1 para 4.":
    "1 to 2 corresponds to about 33%. For 20%: 20 in favor, 80 against = 1 to 4.",
  "Probabilidade pré-teste de 50% e um achado com LR+ = 4. Qual a probabilidade pós-teste?":
    "Pre-test probability of 50% and a finding with LR+ = 4. What is the post-test probability?",
  "Probabilidade nunca passa de 100%. O LR multiplica a ODDS, não a probabilidade.":
    "A probability never exceeds 100%. The LR multiplies the ODDS, not the probability.",
  "Isso. Odds antes = 50 : 50 = 1. Odds depois = 1 × 4 = 4 (4 para 1). Probabilidade = 4 ÷ (4 + 1) = 80%.":
    "That's it. Odds before = 50 : 50 = 1. Odds after = 1 × 4 = 4 (4 to 1). Probability = 4 ÷ (4 + 1) = 80%.",
  "Isso seria somar 4 pontos percentuais. O LR multiplica a odds: 1 × 4 = 4, que corresponde a 80%.":
    "That would be adding 4 percentage points. The LR multiplies the odds: 1 × 4 = 4, which corresponds to 80%.",
  "67% corresponde a odds 2 (LR 2). Com LR 4: odds 1 × 4 = 4 → 4 ÷ 5 = 80%.":
    "67% corresponds to odds of 2 (LR 2). With LR 4: odds 1 × 4 = 4 → 4 ÷ 5 = 80%.",
  "No estudo de Nakao (2014), o sinal de Brudzinski teve sensibilidade de ~2% e especificidade de ~98%. O sinal está AUSENTE. Dá para descartar meningite?":
    "In the study by Nakao (2014), Brudzinski's sign had a sensitivity of ~2% and a specificity of ~98%. The sign is ABSENT. Can you rule out meningitis?",
  "Sim: especificidade de 98% é altíssima.":
    "Yes: a specificity of 98% is very high.",
  "A especificidade importa quando o sinal está PRESENTE. Para descartar pela ausência, o que conta é o LR−, e aqui ele é ≈ 1.":
    "Specificity matters when the sign is PRESENT. To rule out based on absence, what counts is the LR−, and here it is ≈ 1.",
  "Não: LR− = (1 − 0,02) ÷ 0,98 ≈ 1,0; a ausência não muda nada.":
    "No: LR− = (1 − 0.02) ÷ 0.98 ≈ 1.0; its absence changes nothing.",
  "Isso. 98% de quem TEM meningite também não tem o sinal, então a ausência é o esperado nos dois grupos. E a estimativa de 2% vem de cerca de 1 paciente em 47, o que a torna muito imprecisa.":
    "That's it. 98% of those who HAVE meningitis do not have the sign either, so its absence is what you expect in both groups. And the 2% estimate comes from about 1 patient in 47, which makes it very imprecise.",
  "Sim, se o paciente também não tiver o sinal de Kernig.":
    "Yes, if the patient does not have Kernig's sign either.",
  "Kernig tem números parecidos (LR− ≈ 1). Somar duas ausências que não informam nada continua não informando nada. Além disso, sinais que medem a mesma coisa não podem ter os LRs simplesmente multiplicados.":
    "Kernig has similar numbers (LR− ≈ 1). Adding up two absences that say nothing still says nothing. Besides, signs that measure the same thing cannot simply have their LRs multiplied.",
  "Depende só da experiência do examinador.":
    "It depends only on the examiner's experience.",
  "A experiência afeta a concordância entre examinadores (kappa), mas não muda o fato de que o sinal quase nunca aparece, mesmo em quem tem a doença.":
    "Experience affects agreement between examiners (kappa), but it does not change the fact that the sign almost never appears, even in those who have the disease.",
  "Dois médicos examinam os mesmos 100 pacientes e concordam em 90 deles sobre a presença de um sopro. Isso prova que o sinal é reprodutível?":
    "Two physicians examine the same 100 patients and agree on 90 of them about the presence of a murmur. Does this prove that the sign is reproducible?",
  "Sim, 90% de concordância é excelente.":
    "Yes, 90% agreement is excellent.",
  "Se o sinal é raro, os dois dirão \"ausente\" quase sempre e concordarão muito só por acaso. É preciso descontar o acaso.":
    "If the sign is rare, both will say \"absent\" almost every time and will agree a lot just by chance. Chance has to be discounted.",
  "Não necessariamente: é preciso descontar a concordância esperada por acaso (kappa).":
    "Not necessarily: you have to discount the agreement expected by chance (kappa).",
  "Isso. Se cada um marca \"presente\" em 10% dos pacientes, só por acaso concordariam em 0,1 × 0,1 + 0,9 × 0,9 = 82%. O kappa fica (0,90 − 0,82) ÷ (1 − 0,82) ≈ 0,44: concordância apenas moderada.":
    "That's it. If each one marks \"present\" in 10% of the patients, by chance alone they would agree in 0.1 × 0.1 + 0.9 × 0.9 = 82%. Kappa is then (0.90 − 0.82) ÷ (1 − 0.82) ≈ 0.44: only moderate agreement.",
  "Não, porque seria preciso 100% de concordância.":
    "No, because 100% agreement would be needed.",
  "Nenhum sinal tem concordância perfeita. O problema não é ficar abaixo de 100%, é ignorar o acaso.":
    "No sign has perfect agreement. The problem is not falling short of 100%, it is ignoring chance.",
  "Sim, desde que os médicos sejam especialistas.":
    "Yes, as long as the physicians are specialists.",
  "Ser especialista não muda a conta: a concordância por acaso precisa ser descontada de qualquer forma.":
    "Being a specialist does not change the calculation: chance agreement has to be discounted anyway.",
  "Um paciente tem rigidez de nuca, sinal de Kernig e sinal de Brudzinski presentes. Para estimar a probabilidade de meningite, posso multiplicar os três LRs em sequência?":
    "A patient has nuchal rigidity, Kernig's sign and Brudzinski's sign, all present. To estimate the probability of meningitis, can I multiply the three LRs in sequence?",
  "Sim, é para isso que servem os LRs.":
    "Yes, that is what LRs are for.",
  "Só vale se os achados forem independentes entre si (dentro de quem tem e de quem não tem a doença). Esses três medem a mesma coisa (irritação meníngea).":
    "That is only valid if the findings are independent of each other (within those who have the disease and within those who do not). These three measure the same thing (meningeal irritation).",
  "Não: eles medem a mesma coisa, então multiplicar superestima o efeito.":
    "No: they measure the same thing, so multiplying overestimates the effect.",
  "Isso. Achados correlacionados \"contam a mesma informação\" várias vezes. O ideal é usar um LR estudado para a combinação, ou regras de decisão validadas.":
    "That's it. Correlated findings \"count the same information\" several times. Ideally, use an LR studied for the combination, or validated decision rules.",
  "Sim, mas só se todos os LRs forem maiores que 1.":
    "Yes, but only if all the LRs are greater than 1.",
  "O problema não é o tamanho do LR, é a dependência entre os achados.":
    "The problem is not the size of the LR, it is the dependence between the findings.",
  "Não, porque LRs só podem ser usados um de cada vez, nunca combinados.":
    "No, because LRs can only be used one at a time, never combined.",
  "LRs podem ser combinados quando os achados são (aproximadamente) independentes. O problema aqui é específico: os três sinais medem o mesmo fenômeno.":
    "LRs can be combined when the findings are (approximately) independent. The problem here is specific: the three signs measure the same phenomenon.",
  // ---- js/data.js: exercises, Section 1 ----
  "Um livro diz: \"90% dos pacientes com apendicite têm dor na fossa ilíaca direita\". Esse número é...":
    "A textbook says: \"90% of patients with appendicitis have pain in the right iliac fossa\". This number is...",
  "A chance de ter apendicite em quem tem dor na fossa ilíaca direita.":
    "The chance of having appendicitis in someone with pain in the right iliac fossa.",
  "Essa é a pergunta reversa, P(doença | sinal), o valor preditivo positivo. O livro respondeu outra pergunta: P(sinal | doença). Muita gente com essa dor não tem apendicite.":
    "That is the reverse question, P(disease | sign), the positive predictive value. The textbook answered another question: P(sign | disease). Many people with this pain do not have appendicitis.",
  "A sensibilidade da dor para apendicite.":
    "The sensitivity of the pain for appendicitis.",
  "Isso. Parte de quem TEM a doença e pergunta quantos têm o sinal: P(sinal | doença). Sozinho, não diz a chance de doença em quem tem o sinal.":
    "That's it. It starts from those who HAVE the disease and asks how many have the sign: P(sign | disease). On its own, it does not tell you the chance of disease in someone with the sign.",
  "A especificidade da dor para apendicite.":
    "The specificity of the pain for appendicitis.",
  "A especificidade olha para quem NÃO tem apendicite (quantos não têm a dor). O livro falou de quem tem a doença.":
    "Specificity looks at those who do NOT have appendicitis (how many do not have the pain). The textbook was talking about those who have the disease.",
  "A prova de que a dor é patognomônica de apendicite.":
    "Proof that the pain is pathognomonic of appendicitis.",
  "Patognomônico exigiria que o sinal quase nunca aparecesse em quem não tem a doença. O número fala só de quem tem.":
    "Pathognomonic would require the sign to almost never appear in those who do not have the disease. The number speaks only of those who do.",
  "Um sinal aparece em 30% de quem tem a doença e em 30% de quem não tem (Se 30%, Sp 70%). Quanto ele muda a probabilidade da doença quando está presente?":
    "A sign appears in 30% of those who have the disease and in 30% of those who do not (Se 30%, Sp 70%). How much does it change the probability of the disease when it is present?",
  "Aumenta cerca de 30 pontos percentuais.":
    "It increases it by about 30 percentage points.",
  "A sensibilidade sozinha não diz quanto a probabilidade muda. O que importa é comparar doentes e não doentes: 30% contra 30%.":
    "Sensitivity alone does not tell you how much the probability changes. What matters is comparing those with and without the disease: 30% versus 30%.",
  "Diminui, porque a sensibilidade é baixa.":
    "It decreases it, because the sensitivity is low.",
  "Sensibilidade baixa não faz um achado presente reduzir a probabilidade. Aqui ele é igualmente comum nos dois grupos.":
    "Low sensitivity does not make a finding that is present reduce the probability. Here it is equally common in both groups.",
  "Depende da especificidade: 70% é razoável, então aumenta um pouco.":
    "It depends on the specificity: 70% is reasonable, so it increases it a little.",
  "Olhar Se e Sp separados engana. LR+ = Se ÷ (1 − Sp) = 0,30 ÷ 0,30 = 1.":
    "Looking at Se and Sp separately is misleading. LR+ = Se ÷ (1 − Sp) = 0.30 ÷ 0.30 = 1.",
  "Não muda nada: LR+ = 0,30 ÷ 0,30 = 1.":
    "It changes nothing: LR+ = 0.30 ÷ 0.30 = 1.",
  "Isso. Se o sinal é tão comum em doentes quanto em não doentes, ele não traz informação. É o caso do Brudzinski na coorte de Nakao (2% vs. 2%).":
    "That's it. If the sign is as common in people with the disease as in people without it, it carries no information. This is the case of Brudzinski in the Nakao cohort (2% vs. 2%).",
  "Probabilidade pré-teste de 40% e um achado com LR+ = 5. Pela regra de bolso de McGee (LR 2/5/10 ≈ +15/+30/+45 pontos), a probabilidade pós-teste fica perto de...":
    "Pre-test probability of 40% and a finding with LR+ = 5. By McGee's rule of thumb (LR 2/5/10 ≈ +15/+30/+45 points), the post-test probability is close to...",
  "Probabilidade não passa de 100%. O LR multiplica as odds, não a probabilidade.":
    "A probability does not exceed 100%. The LR multiplies the odds, not the probability.",
  "70% (40% + 30 pontos).":
    "70% (40% + 30 points).",
  "Isso. A conta exata dá ≈ 77% (odds 0,67 × 5 = 3,33 → 3,33 ÷ 4,33). A regra de bolso erra alguns pontos, mas vale entre 10% e 90% de pré-teste.":
    "That's it. The exact calculation gives ≈ 77% (odds 0.67 × 5 = 3.33 → 3.33 ÷ 4.33). The rule of thumb is off by a few points, but it holds between 10% and 90% pre-test.",
  "45%, porque LR 5 é um achado fraco.":
    "45%, because LR 5 is a weak finding.",
  "LR 5 já é um achado de peso moderado: soma cerca de 30 pontos nessa faixa de pré-teste.":
    "LR 5 is already a finding of moderate weight: it adds about 30 points in this pre-test range.",
  "95%: LR > 1 confirma o diagnóstico.":
    "95%: LR > 1 confirms the diagnosis.",
  "LR > 1 aumenta a probabilidade, mas não a leva a 100%. Só LRs muito altos, partindo de pré-testes razoáveis, chegam perto disso.":
    "LR > 1 increases the probability, but does not take it to 100%. Only very high LRs, starting from reasonable pre-test probabilities, come close to that.",
  "A expansão torácica assimétrica tem LR+ ≈ 44 para pneumonia e ótima concordância entre médicos (κ = 0,85). Num paciente com probabilidade pré-teste de 0,1%, o sinal positivo leva a probabilidade para cerca de...":
    "Asymmetric chest expansion has an LR+ ≈ 44 for pneumonia and excellent agreement between physicians (κ = 0.85). In a patient with a pre-test probability of 0.1%, the positive sign takes the probability to about...",
  "Isso. Odds 1 : 999 × 44 ≈ 0,044 → ≈ 4,2%. Um LR enorme partindo de quase zero ainda dá uma probabilidade baixa. A regra de bolso de McGee não vale abaixo de 10%.":
    "That's it. Odds 1 : 999 × 44 ≈ 0.044 → ≈ 4.2%. A huge LR starting from almost zero still gives a low probability. McGee's rule of thumb does not hold below 10%.",
  "Isso seria somar ou multiplicar a probabilidade diretamente. O LR multiplica as odds: 0,001 × 44 ≈ 0,044 → ≈ 4%.":
    "That would be adding to or multiplying the probability directly. The LR multiplies the odds: 0.001 × 44 ≈ 0.044 → ≈ 4%.",
  "≈ 99%, porque LR+ > 10 confirma.":
    "≈ 99%, because LR+ > 10 confirms.",
  "LR > 10 \"muda muito\", mas o ponto de partida importa. De 0,1%, muito vira ≈ 4%.":
    "LR > 10 \"changes a lot\", but the starting point matters. From 0.1%, a lot becomes ≈ 4%.",
  "Continua 0,1%: com pré-teste tão baixo, nenhum sinal muda nada.":
    "It stays at 0.1%: with such a low pre-test probability, no sign changes anything.",
  "Muda, sim: de 0,1% para ≈ 4%, cerca de 40 vezes mais. Só não chega perto de confirmar.":
    "It does change: from 0.1% to ≈ 4%, about 40 times more. It just does not come close to confirming.",
  "A ausculta de B4 teve κ = 0,05 entre examinadores (Lok et al., 1998). O que isso significa?":
    "Auscultation of S4 had κ = 0.05 between examiners (Lok et al., 1998). What does this mean?",
  "Que só 5% dos médicos concordaram.":
    "That only 5% of the physicians agreed.",
  "Kappa não é uma porcentagem de médicos. Mede a concordância que sobra depois de descontar a que aconteceria por sorte.":
    "Kappa is not a percentage of physicians. It measures the agreement left over after discounting what would happen by luck.",
  "Que a sensibilidade da B4 é de 5%.":
    "That the sensitivity of S4 is 5%.",
  "Kappa mede reprodutibilidade entre examinadores, não sensibilidade.":
    "Kappa measures reproducibility between examiners, not sensitivity.",
  "Que a concordância foi pouco melhor que o acaso, então o sinal nem é reprodutível.":
    "That agreement was little better than chance, so the sign is not even reproducible.",
  "Isso. Antes de discutir LR, um sinal precisa ser visto do mesmo jeito por médicos diferentes. Com κ ≈ 0, um \"positivo\" diz mais sobre o examinador do que sobre o paciente.":
    "That's it. Before discussing LRs, a sign has to be perceived in the same way by different physicians. With κ ≈ 0, a \"positive\" says more about the examiner than about the patient.",
  "Que a concordância é boa, porque o kappa é positivo.":
    "That agreement is good, because kappa is positive.",
  "Positivo, mas quase zero. Na escala mais usada (Landis & Koch), valores até 0,20 indicam concordância apenas leve.":
    "Positive, but almost zero. On the most widely used scale (Landis & Koch), values up to 0.20 indicate only slight agreement.",
  // ---- js/data.js: exercises, Section 3 ----
  "Paciente com suspeita de pancreatite grave e SEM equimose periumbilical ou em flancos (sinais de Cullen e Grey Turner ausentes; Se ≈ 1%). O que concluir?":
    "A patient with suspected severe pancreatitis and WITHOUT periumbilical or flank ecchymosis (Cullen's and Grey Turner's signs absent; Se ≈ 1%). What do you conclude?",
  "A pancreatite grave está praticamente excluída.":
    "Severe pancreatitis is practically ruled out.",
  "Com sensibilidade de ~1%, 99 de cada 100 doentes também não têm o sinal. A ausência não exclui nada.":
    "With a sensitivity of ~1%, 99 out of every 100 people with the disease do not have the sign either. Its absence rules out nothing.",
  "A ausência quase não muda a probabilidade (LR− ≈ 0,99).":
    "The absence barely changes the probability (LR− ≈ 0.99).",
  "Isso. LR− = (1 − 0,01) ÷ Sp ≈ 0,99. Um sinal raríssimo pode pesar quando aparece, mas sua ausência não informa.":
    "That's it. LR− = (1 − 0.01) ÷ Sp ≈ 0.99. An extremely rare sign may carry weight when it appears, but its absence is not informative.",
  "A probabilidade cai pela metade.":
    "The probability falls by half.",
  "Para cair pela metade seria preciso LR− ≈ 0,5, o que exigiria uma sensibilidade muito maior.":
    "Falling by half would require an LR− ≈ 0.5, which would demand a much higher sensitivity.",
  "Depende só da especificidade, que é altíssima.":
    "It depends only on the specificity, which is very high.",
  "A especificidade alta ajuda quando o sinal está PRESENTE. Para a ausência, o que manda é a sensibilidade baixa.":
    "High specificity helps when the sign is PRESENT. For its absence, what matters is the low sensitivity.",
  "O Sinal de Murphy teve LR+ 2,8 com IC 95% de 0,8 a 8,6 (Trowbridge et al., 2003). O que o intervalo incluir 1 quer dizer?":
    "Murphy's sign had an LR+ of 2.8 with a 95% CI of 0.8 to 8.6 (Trowbridge et al., 2003). What does it mean that the interval includes 1?",
  "Que o sinal comprovadamente não muda nada (LR = 1).":
    "That the sign is proven to change nothing (LR = 1).",
  "Incluir 1 não prova que o LR é 1. Os dados são compatíveis com \"nada\", com \"pouco\" e com \"moderado\". É incerteza, não prova de inutilidade.":
    "Including 1 does not prove that the LR is 1. The data are compatible with \"nothing\", with \"a little\" and with \"moderate\". It is uncertainty, not proof of uselessness.",
  "Que o LR verdadeiro é exatamente 2,8.":
    "That the true LR is exactly 2.8.",
  "2,8 é a melhor estimativa, mas o intervalo mostra que o valor real pode ser bem diferente.":
    "2.8 is the best estimate, but the interval shows that the real value may be quite different.",
  "Que os dados são compatíveis tanto com um sinal sem efeito quanto com um sinal moderadamente útil.":
    "That the data are compatible both with a sign that has no effect and with a moderately useful sign.",
  "Isso. Com pré-teste de 15%, o pós-teste pode ficar entre ~12% e ~60%, uma faixa larga demais para decidir sem exame de imagem. Os autores concluem que nenhum achado isolado basta.":
    "That's it. With a pre-test probability of 15%, the post-test probability could lie between ~12% and ~60%, a range too wide to decide without imaging. The authors conclude that no isolated finding is enough.",
  "Que intervalos largos indicam um sinal forte.":
    "That wide intervals indicate a strong sign.",
  "É o contrário: intervalo largo significa estimativa imprecisa, em geral por poucos pacientes nos estudos.":
    "It is the opposite: a wide interval means an imprecise estimate, usually because of few patients in the studies.",
  "O Sinal de Homans (Se 33%, Sp 79%) é NEGATIVO num paciente com suspeita de trombose venosa profunda. O que fazer com essa informação?":
    "Homans' sign (Se 33%, Sp 79%) is NEGATIVE in a patient with suspected deep vein thrombosis. What should you do with this information?",
  "Descartar TVP, já que o sinal clássico não apareceu.":
    "Rule out DVT, since the classic sign did not appear.",
  "Dois em cada três pacientes com TVP também não têm o sinal (Se 33%). LR− ≈ 0,85: quase não muda.":
    "Two in every three patients with DVT do not have the sign either (Se 33%). LR− ≈ 0.85: it barely changes.",
  "Considerar que a probabilidade quase não mudou e seguir a avaliação validada.":
    "Consider that the probability has barely changed and proceed with the validated assessment.",
  "Isso. LR− = 0,67 ÷ 0,79 ≈ 0,85. A decisão deve vir da probabilidade clínica estruturada e de exames, não do Homans.":
    "That's it. LR− = 0.67 ÷ 0.79 ≈ 0.85. The decision should come from structured clinical probability and tests, not from Homans.",
  "Repetir a manobra até ficar positiva.":
    "Repeat the maneuver until it is positive.",
  "Repetir a manobra não muda as propriedades do sinal.":
    "Repeating the maneuver does not change the properties of the sign.",
  "Aumentar a suspeita, porque Sp 79% é alta.":
    "Increase the suspicion, because Sp 79% is high.",
  "Um sinal negativo não aumenta a probabilidade. E Sp 79% significa que ~1 em cada 5 pessoas sem TVP tem o sinal.":
    "A negative sign does not increase the probability. And Sp 79% means that ~1 in every 5 people without DVT has the sign.",
  "Na revisão de D’Arcy & McGee (JAMA 2000) sobre túnel do carpo, qual achado distinguiu melhor quem tinha a doença na eletroneuromiografia?":
    "In the review by D’Arcy & McGee (JAMA 2000) on carpal tunnel syndrome, which finding best distinguished those who had the disease on electrodiagnostic testing?",
  "Sinal de Tinel.":
    "Tinel sign.",
  "A revisão classificou Tinel como de pouco ou nenhum valor diagnóstico.":
    "The review classified Tinel as having little or no diagnostic value.",
  "Sinal de Phalen.":
    "Phalen sign.",
  "Phalen também ficou entre os achados de pouco ou nenhum valor.":
    "Phalen was also among the findings with little or no value.",
  "Tinel e Phalen juntos, que confirmam o diagnóstico.":
    "Tinel and Phalen together, which confirm the diagnosis.",
  "Juntar dois achados fracos (e correlacionados) não cria um achado forte.":
    "Putting together two weak (and correlated) findings does not create a strong finding.",
  "Hipoalgesia no território do nervo mediano (LR ≈ 3,1).":
    "Hypalgesia in the median nerve territory (LR ≈ 3.1).",
  "Isso: LR 3,1 (IC 95% 2,0–5,1). Mesmo assim é um efeito moderado, e os autores lembram que a própria eletroneuromiografia é um padrão-ouro imperfeito.":
    "That's it: LR 3.1 (95% CI 2.0–5.1). Even so, it is a moderate effect, and the authors point out that electrodiagnostic testing itself is an imperfect gold standard.",
  "Alguns cartões da galeria dizem que a especificidade é uma \"suposição didática\" e que não há intervalo de confiança disponível. Como usar esses números?":
    "Some cards in the gallery say that the specificity is an \"assumption made for teaching purposes\" and that no confidence interval is available. How should these numbers be used?",
  "Como valores exatos para decidir sobre pacientes reais.":
    "As exact values for deciding about real patients.",
  "Não. Eles foram escolhidos para ilustrar a conta quando o estudo não mediu aquele número.":
    "No. They were chosen to illustrate the calculation when the study did not measure that number.",
  "Para ilustrar o raciocínio, não para decisões clínicas.":
    "To illustrate the reasoning, not for clinical decisions.",
  "Isso. O site separa o que foi medido do que foi suposto, e diz quando não há intervalo. Ver a lacuna faz parte de ler evidência.":
    "That's it. The site separates what was measured from what was assumed, and says when there is no interval. Seeing the gap is part of reading evidence.",
  "Ignorar o cartão inteiro, porque sem IC nada vale.":
    "Ignore the whole card, because without a CI nothing is worth anything.",
  "A falta de um número não anula o resto. A sensibilidade medida, por exemplo, continua informativa.":
    "A missing number does not cancel out the rest. The measured sensitivity, for example, is still informative.",
  "Considerar o valor verdadeiro, porque \"didático\" quer dizer \"simplificado mas certo\".":
    "Consider it the true value, because \"for teaching purposes\" means \"simplified but correct\".",
  "Aqui \"suposição didática\" quer dizer que o número não vem de um estudo: foi escolhido para a conta ficar plausível.":
    "Here, \"assumption made for teaching purposes\" means that the number does not come from a study: it was chosen so that the calculation would be plausible.",
  // ---- js/data.js: exercises, Section 4 ----
  "Num check-up, a prevalência de Lúpus é ≈ 0,05%. O FAN (Se 96%, Sp 86%) vem positivo. Qual a probabilidade aproximada de Lúpus?":
    "At a check-up, the prevalence of lupus is ≈ 0.05%. The ANA (Se 96%, Sp 86%) comes back positive. What is the approximate probability of lupus?",
  "96%, a sensibilidade do exame.":
    "96%, the sensitivity of the test.",
  "Essa é P(positivo | Lúpus). A pergunta é a reversa: P(Lúpus | positivo).":
    "That is P(positive | lupus). The question is the reverse: P(lupus | positive).",
  "86%, a especificidade.":
    "86%, the specificity.",
  "A especificidade fala de quem não tem a doença e não responde à pergunta.":
    "Specificity is about those who do not have the disease and does not answer the question.",
  "≈ 0,3%.":
    "≈ 0.3%.",
  "Isso. Em 100.000 pessoas: ~48 positivos verdadeiros e ~14.000 falsos-positivos. Por isso pedir FAN sem suspeita clínica é um problema de diagnostic stewardship.":
    "That's it. In 100,000 people: ~48 true positives and ~14,000 false positives. That is why ordering an ANA without clinical suspicion is a diagnostic stewardship problem.",
  "14% é a taxa de falsos-positivos entre quem NÃO tem Lúpus, não a chance de ter Lúpus com o exame positivo.":
    "14% is the false-positive rate among those who do NOT have lupus, not the chance of having lupus with a positive test.",
  "Em Lachs et al. (1992), a fita urinária teve sensibilidade de 56% nos pacientes de baixa suspeita clínica e de 92% nos de alta suspeita. O que isso ensina?":
    "In Lachs et al. (1992), the urine dipstick had a sensitivity of 56% in patients with low clinical suspicion and of 92% in those with high suspicion. What does this teach?",
  "Que o estudo errou, porque a sensibilidade de um exame é sempre a mesma.":
    "That the study was wrong, because the sensitivity of a test is always the same.",
  "Não é. Se e Sp podem variar conforme a gravidade e o tipo de paciente.":
    "It is not. Se and Sp can vary with the severity and the type of patient.",
  "Que Se e Sp dependem do espectro de pacientes (efeito de espectro).":
    "That Se and Sp depend on the spectrum of patients (spectrum effect).",
  "Isso. Doentes com quadro mais florido são mais fáceis de detectar. Antes de usar um número de estudo, pergunte se os pacientes eram parecidos com o seu.":
    "That's it. People with more florid disease are easier to detect. Before using a number from a study, ask whether the patients were similar to yours.",
  "Que a fita deve ser usada só em quem tem baixa suspeita.":
    "That the dipstick should be used only in people with low suspicion.",
  "Lá a sensibilidade é menor. E em quem não tem sintomas o problema é outro: bacteriúria assintomática, que não deve ser tratada.":
    "Sensitivity is lower there. And in people without symptoms the problem is a different one: asymptomatic bacteriuria, which should not be treated.",
  "Que basta trocar a fita por outra marca.":
    "That all you need to do is switch to another brand of dipstick.",
  "O fenômeno não é da marca: acontece com muitos exames quando a população muda.":
    "The phenomenon has nothing to do with the brand: it happens with many tests when the population changes.",
  "Paciente sem sintomas urinários tem urocultura positiva. Pelo caso da Seção 4, qual a lição principal?":
    "A patient without urinary symptoms has a positive urine culture. Based on the case in Section 4, what is the main lesson?",
  "O exame deu um falso-positivo e deve ser repetido.":
    "The test gave a false positive and should be repeated.",
  "Em geral a bactéria está mesmo lá: é bacteriúria assintomática real. O resultado não é falso; o que falta é a indicação para pedir.":
    "Usually the bacteria really are there: it is true asymptomatic bacteriuria. The result is not false; what is missing is the indication for ordering the test.",
  "Deve-se tratar, porque a cultura é o padrão-ouro.":
    "It should be treated, because culture is the gold standard.",
  "Na maioria das situações, bacteriúria assintomática não deve ser tratada. Tratar expõe a efeitos adversos e resistência sem benefício.":
    "In most situations, asymptomatic bacteriuria should not be treated. Treating exposes the patient to adverse effects and resistance without benefit.",
  "A urocultura é um exame ruim.":
    "Urine culture is a bad test.",
  "O exame mede bem o que se propõe a medir. O problema está na pergunta clínica.":
    "The test does a good job of measuring what it sets out to measure. The problem lies in the clinical question.",
  "O problema foi pedir o exame sem indicação clínica (diagnostic stewardship).":
    "The problem was ordering the test without a clinical indication (diagnostic stewardship).",
  "Isso. No estudo de Vaughn et al. (2023), o uso de antibiótico por bacteriúria assintomática caiu sobretudo porque se pediram menos uroculturas desnecessárias.":
    "That's it. In the study by Vaughn et al. (2023), antibiotic use for asymptomatic bacteriuria fell mostly because fewer unnecessary urine cultures were ordered.",
  "Derrame pericárdico com probabilidade de tamponamento estimada em 30%. O pulso paradoxal é ≤ 10 mmHg (LR = 0,03; Roy et al., 2007). Qual a nova probabilidade?":
    "Pericardial effusion with a probability of tamponade estimated at 30%. Pulsus paradoxus is ≤ 10 mm Hg (LR = 0.03; Roy et al., 2007). What is the new probability?",
  "0%: tamponamento excluído.":
    "0%: tamponade ruled out.",
  "Probabilidades raramente chegam a zero. Cai muito, mas ainda sobra ≈ 1%.":
    "Probabilities rarely reach zero. It falls a lot, but ≈ 1% still remains.",
  "≈ 27% (30% − 3 pontos).":
    "≈ 27% (30% − 3 points).",
  "O LR não se subtrai da probabilidade. Ele multiplica as odds: 0,43 × 0,03 ≈ 0,013.":
    "The LR is not subtracted from the probability. It multiplies the odds: 0.43 × 0.03 ≈ 0.013.",
  "≈ 1,3%.":
    "≈ 1.3%.",
  "Isso. Odds 30 : 70 ≈ 0,43 × 0,03 ≈ 0,013 → ≈ 1,3%. Mas o IC do LR é largo (0,01–0,24) e vem de um único estudo. Com LR 0,24, o resultado seria ≈ 9%.":
    "That's it. Odds 30 : 70 ≈ 0.43 × 0.03 ≈ 0.013 → ≈ 1.3%. But the CI of the LR is wide (0.01–0.24) and comes from a single study. With LR 0.24, the result would be ≈ 9%.",
  "≈ 3%, porque LR 0,03 significa 3%.":
    "≈ 3%, because LR 0.03 means 3%.",
  "O LR não é uma probabilidade. Ele multiplica as odds.":
    "The LR is not a probability. It multiplies the odds.",
  "A probabilidade ficou ACIMA do limiar de teste e ABAIXO do limiar de tratamento (Pauker & Kassirer, 1980). O que o modelo sugere?":
    "The probability ended up ABOVE the test threshold and BELOW the treatment threshold (Pauker & Kassirer, 1980). What does the model suggest?",
  "Tratar já.":
    "Treat right away.",
  "Abaixo do limiar de tratamento, tratar sem mais informação ainda não é a escolha com melhor balanço esperado de riscos e benefícios.":
    "Below the treatment threshold, treating without more information is not yet the choice with the best expected balance of risks and benefits.",
  "Não fazer nada.":
    "Do nothing.",
  "Isso vale abaixo do limiar de teste. Aqui a dúvida ainda justifica investigar.":
    "That applies below the test threshold. Here the doubt still justifies investigating.",
  "Pedir mais testes: a informação ainda pode mudar a decisão.":
    "Order more tests: the information may still change the decision.",
  "Isso. Entre os dois limiares, um teste pode empurrar a probabilidade para um dos lados. Os limiares de cada doença dependem dos riscos e benefícios do teste e do tratamento.":
    "That's it. Between the two thresholds, a test can push the probability to one side or the other. The thresholds for each disease depend on the risks and benefits of the test and of the treatment.",
  "Repetir o mesmo exame até ele sair positivo.":
    "Repeat the same test until it comes back positive.",
  "Repetir até dar o resultado desejado é viés de confirmação, não um teste novo.":
    "Repeating until you get the result you want is confirmation bias, not a new test.",
  // ---- js/app.js: guided lesson ----
  "1. O Mito":
    "1. The Myth",
  "Passo 1: Por que nada é patognomônico na Medicina?":
    "Step 1: Why is nothing pathognomonic in medicine?",
  "Bem-vindo à aula guiada! Na medicina tradicional, aprendemos a decorar sinais físicos como se fossem \"patognomônicos\" (sinal presente = doença garantida). Porém, o diagnóstico médico nunca é binário: ele é um processo contínuo de atualização de probabilidades governado pela Regra de Bayes.":
    "Welcome to the guided lesson! In traditional medicine, we learn to memorize physical signs as if they were \"pathognomonic\" (sign present = disease guaranteed). However, medical diagnosis is never binary: it is a continuous process of updating probabilities governed by Bayes' rule.",
  "Conceito-chave: Todo sinal, sintoma ou exame apenas modifica uma probabilidade pré-teste em uma probabilidade pós-teste.":
    "Key concept: Every sign, symptom or test merely turns a pre-test probability into a post-test probability.",
  "Abriu a Seção 1 (O Mito do Patognomônico) e destacou os 3 pilares da Medicina Baseada em Evidências.":
    "Opened Section 1 (The Myth of the Pathognomonic) and highlighted the 3 pillars of Evidence-Based Medicine.",
  "2. Prob. Reversa":
    "2. Reverse Prob.",
  "Passo 2: A Confusão entre Sensibilidade e Valor Preditivo":
    "Step 2: The Confusion between Sensitivity and Predictive Value",
  "Por que tantos médicos superestimam exames positivos? Como explicam Gonzaga, Bacchi & Souza (2024), confundimos o caminho dedutivo — a chance de quem já tem a doença apresentar o sinal, P(T+|D+) — com o caminho indutivo reverso — a chance de quem tem o sinal realmente estar doente, P(D+|T+).":
    "Why do so many physicians overestimate positive tests? As Gonzaga, Bacchi & Souza (2024) explain, we confuse the deductive path — the chance that someone who already has the disease shows the sign, P(T+|D+) — with the reverse, inductive path — the chance that someone with the sign is really diseased, P(D+|T+).",
  "Conceito-chave: Sensibilidade de 96% NÃO significa 96% de chance de estar doente quando o exame dá positivo!":
    "Key concept: A sensitivity of 96% does NOT mean a 96% chance of being diseased when the test is positive!",
  "Alternou automaticamente o comparador para \"Caminho Indutivo (Probabilidade Reversa)\".":
    "Automatically switched the comparator to \"Inductive Path (Inverse Probability)\".",
  "3. Soma 100%":
    "3. Sum 100%",
  "Passo 3: A Armadilha da \"Alta Especificidade\" (Se + Sp = 100%)":
    "Step 3: The \"High Specificity\" Trap (Se + Sp = 100%)",
  "O exemplo clássico, lembrado em \"Romanticised semiology\" (de Alencar, da Silva & Borin, BMJ EBM), é o Sinal de Brudzinski na meningite. Numa coorte de pronto-socorro (Nakao et al., 2014), ele teve 98% de especificidade, o que parece ótimo, mas sensibilidade de apenas 2%. Ou seja, apareceu em ~2% de quem tinha meningite e em ~2% de quem não tinha (LR ≈ 1).":
    "The classic example, recalled in \"Romanticised semiology\" (de Alencar, da Silva & Borin, BMJ EBM), is Brudzinski's sign in meningitis. In an emergency department cohort (Nakao et al., 2014), it had 98% specificity, which sounds great, but a sensitivity of only 2%. In other words, it appeared in ~2% of those who had meningitis and in ~2% of those who did not (LR ≈ 1).",
  "Conceito-chave: Quando Sensibilidade + Especificidade = 100%, LR+ = LR− = 1: o sinal ocorre na mesma proporção com e sem a doença, e não muda a probabilidade.":
    "Key concept: When Sensitivity + Specificity = 100%, LR+ = LR− = 1: the sign occurs in the same proportion with and without the disease, and does not change the probability.",
  "Ajustou os sliders para o Sinal de Brudzinski (Se 2% + Sp 98% = 100% → LR+ = 1,00).":
    "Set the sliders to Brudzinski's sign (Se 2% + Sp 98% = 100% → LR+ = 1.00).",
  "4. Ruído ou Sinal?":
    "4. Noise or Signal?",
  "Passo 4: Quando Se + Sp < 100%, Cuidado com a Margem de Erro":
    "Step 4: When Se + Sp < 100%, Beware of the Margin of Error",
  "Na mesma coorte, a Rigidez de Nuca teve Se 13% e Sp 80% (soma 93%), o que dá LR+ ≈ 0,65. Pela matemática, o sinal \"diminuiria\" a chance de meningite. Mas 13% correspondem a ~6 de 47 pacientes, e o intervalo de confiança do LR+ (≈ 0,3 a 1,4) inclui o 1. A leitura honesta é: nessa população, o sinal não ajudou. Ler ruído estatístico como se fosse um efeito real é outro erro de raciocínio.":
    "In the same cohort, nuchal rigidity had Se 13% and Sp 80% (sum 93%), which gives LR+ ≈ 0.65. By the math, the sign \"would lower\" the chance of meningitis. But 13% corresponds to ~6 of 47 patients, and the confidence interval of the LR+ (≈ 0.3 to 1.4) includes 1. The honest reading is: in this population, the sign did not help. Reading statistical noise as if it were a real effect is another reasoning error.",
  "Conceito-chave: Toda Se, Sp e LR é uma estimativa com incerteza. Estudos pequenos pedem conclusões modestas.":
    "Key concept: Every Se, Sp and LR is an estimate with uncertainty. Small studies call for modest conclusions.",
  "Ajustou os sliders para Rigidez de Nuca (Se 13%, Sp 80% → Soma 93% → LR+ ≈ 0,65; IC 95% ≈ 0,3–1,4).":
    "Set the sliders to Nuchal Rigidity (Se 13%, Sp 80% → Sum 93% → LR+ ≈ 0.65; 95% CI ≈ 0.3–1.4).",
  "5. Alto LR+ e Kappa":
    "5. High LR+ and Kappa",
  "Passo 5: E um Sinal Excelente (Altíssimo LR+ e Alto Kappa) em Pré-Teste Baixa?":
    "Step 5: What About an Excellent Sign (Very High LR+ and High Kappa) at a Low Pre-Test Probability?",
  "E se usarmos os melhores sinais do exame físico, como a Expansão Torácica Assimétrica (LR+ = 44,1, Kappa = 0,85) ou o Refluxo Abdominojugular (LR+ = 8,0, Kappa = 0,92)? Veja no painel: num pré-teste ilustrativo muito baixo (0,1%), mesmo um LR+ de 44,1 leva a apenas ~4,2%; cerca de 96 em cada 100 positivos seriam alarme falso. Em adultos com tosse aguda (pré-teste ~2,6%), o mesmo sinal leva a ~54%.":
    "What if we use the best physical examination signs, such as Asymmetric Chest Expansion (LR+ = 44.1, Kappa = 0.85) or Abdominojugular Reflux (LR+ = 8.0, Kappa = 0.92)? Look at the panel: at a very low illustrative pre-test probability (0.1%), even an LR+ of 44.1 leads to only ~4.2%; about 96 in every 100 positives would be false alarms. In adults with acute cough (pre-test ~2.6%), the same sign leads to ~54%.",
  "Conceito-chave: LR alto e Kappa alto não bastam: o resultado final depende de onde você parte (a probabilidade pré-teste).":
    "Key concept: A high LR and a high Kappa are not enough: the final result depends on where you start (the pre-test probability).",
  "Selecionou Expansão Torácica Assimétrica (LR+ = 44,1, κ = 0,85) com Pré-Teste de 0,1% → Pós-Teste = 4,23%.":
    "Selected Asymmetric Chest Expansion (LR+ = 44.1, κ = 0.85) with a Pre-Test Probability of 0.1% → Post-Test = 4.23%.",
  "6. Nomograma Fagan":
    "6. Fagan Nomogram",
  "Passo 6: Visualizando no Nomograma de Fagan e em Frequências Naturais":
    "Step 6: Visualizing with the Fagan Nomogram and Natural Frequencies",
  "Agora entramos no Laboratório Bayesiano. Carregamos o Refluxo Abdominojugular positivo (LR+ = 8,0, κ = 0,92) num cenário ilustrativo sem suspeita clínica (pré-teste 0,5%). No Nomograma de Fagan, a linha verde sobe de 0,5% para apenas ~3,9%. Nas frequências naturais, de 10.000 pessoas testadas, ~36 positivos são verdadeiros e ~895 são alarmes falsos: cerca de 25 alarmes falsos para cada doente encontrado.":
    "Now we enter the Bayesian Laboratory. We loaded a positive Abdominojugular Reflux (LR+ = 8.0, κ = 0.92) in an illustrative scenario without clinical suspicion (pre-test 0.5%). On the Fagan nomogram, the green line rises from 0.5% to only ~3.9%. In natural frequencies, out of 10,000 people tested, ~36 positives are true and ~895 are false alarms: about 25 false alarms for each diseased person found.",
  "Conceito-chave: A árvore de frequências naturais mostra visualmente por que os falsos-positivos dominam quando a prevalência é baixa.":
    "Key concept: The natural frequency tree shows visually why false positives dominate when prevalence is low.",
  "Abriu o Simulador Bayesiano com Refluxo Abdominojugular (LR+ 8,0, κ = 0,92) e Pré-Teste de 0,5%.":
    "Opened the Bayesian Simulator with Abdominojugular Reflux (LR+ 8.0, κ = 0.92) and a Pre-Test Probability of 0.5%.",
  "7. Catálogo (14 Sinais)":
    "7. Catalog (14 Signs)",
  "Passo 7: Explorando a Galeria da Semiologia Romantizada":
    "Step 7: Exploring the Gallery of Romanticized Semiology",
  "Nesta galeria reunimos 14 sinais e testes: desde epônimos históricos supervalorizados (Sinal de Cullen presente em ~1% ou menos dos casos, Tríade de Beck completa ausente em todos os 153 pacientes com derrame de um estudo, Sinal de Homans com LR+ ≈ 1,6) até sinais de alta precisão que dependem do contexto. Os cards marcam com * os valores que são suposições didáticas.":
    "In this gallery we gathered 14 signs and tests: from overrated historical eponyms (Cullen's sign present in ~1% of cases or fewer, the complete Beck's triad absent in all 153 patients with effusion in one study, Homans' sign with LR+ ≈ 1.6) to high-precision signs that depend on context. The cards mark with * the values that are assumptions made for teaching purposes.",
  "Conceito-chave: Substituir o dogma histórico pelas Razões de Verossimilhança e pelo Kappa interobservador protege o paciente.":
    "Key concept: Replacing historical dogma with Likelihood Ratios and interobserver Kappa protects the patient.",
  "Abriu a Seção 3 (Catálogo de 14 Sinais Clínicos) exibindo métricas reais e vieses cognitivos.":
    "Opened Section 3 (Catalog of 14 Clinical Signs), showing real metrics and cognitive biases.",
  "8. Casos & Overdiagnosis":
    "8. Cases & Overdiagnosis",
  "Passo 8: A Lição Final — Raciocínio Clínico e Diagnostic Stewardship":
    "Step 8: The Final Lesson — Clinical Reasoning and Diagnostic Stewardship",
  "Por fim, veja nos Casos Clínicos o exemplo do FAN (Se 96%, Sp 86%) no Lúpus (Gonzaga et al., 2024): pedido como rastreio (pré-teste 0,05%), um FAN positivo tem 99,7% de chance de ser Falso-Positivo! Já em uma paciente com quadro clínico compatível (pré-teste 30%), o mesmo FAN positivo eleva a probabilidade para 74,6%. O valor do exame nasce da qualidade do raciocínio pré-teste!":
    "Finally, see in the Clinical Cases the example of ANA (Se 96%, Sp 86%) in lupus (Gonzaga et al., 2024): ordered as screening (pre-test 0.05%), a positive ANA has a 99.7% chance of being a false positive! In a patient with a compatible clinical picture (pre-test 30%), however, the same positive ANA raises the probability to 74.6%. The value of the test is born of the quality of the pre-test reasoning!",
  "Aula concluída! Agora explore livremente os simuladores e teste suas próprias hipóteses.":
    "Lesson completed! Now explore the simulators freely and test your own hypotheses.",
  "Abriu a Seção 4 (Casos Clínicos) no Caso 1 (Dilema do FAN no Lúpus) e aplicou o resultado positivo.":
    "Opened Section 4 (Clinical Cases) at Case 1 (The ANA Dilemma in Lupus) and applied the positive result.",
  // ---- js/app.js: grids, 2×2 table and simulator panels ----
  "Leva algo proibido":
    "Carrying something forbidden",
  "Inocente":
    "Innocent",
  "Leva algo e o cão sentou":
    "Carrying something and the dog sat",
  "Leva algo e escapou (cão não sentou)":
    "Carrying something and slipped through (dog did not sit)",
  "Inocente, mas o cão sentou (alarme falso)":
    "Innocent, but the dog sat (false alarm)",
  "Inocente e o cão não sentou":
    "Innocent and the dog did not sit",
  "Tem a doença":
    "Has the disease",
  "Não tem a doença":
    "Does not have the disease",
  "Tem a doença, exame positivo":
    "Has the disease, test positive",
  "Tem a doença, exame negativo (escapou)":
    "Has the disease, test negative (missed)",
  "Não tem, mas exame positivo (alarme falso)":
    "Does not have it, but test positive (false alarm)",
  "Não tem, exame negativo":
    "Does not have it, test negative",
  "Levam algo":
    "Carry something",
  "Inocentes":
    "Innocent",
  "Cão sentou":
    "Dog sat",
  "Cão não sentou":
    "Dog did not sit",
  "levam algo e o cão sentou":
    "carry something and the dog sat",
  "são inocentes, mas o cão sentou":
    "are innocent, but the dog sat",
  "levam algo e escaparam":
    "carry something and slipped through",
  "são inocentes e o cão não sentou":
    "are innocent and the dog did not sit",
  "levam algo":
    "carry something",
  "o cão sentou":
    "the dog sat",
  "Têm a doença":
    "Have the disease",
  "Não têm a doença":
    "Do not have the disease",
  "Exame positivo":
    "Test positive",
  "Exame negativo":
    "Test negative",
  "têm a doença e o exame deu positivo":
    "have the disease and tested positive",
  "não têm a doença, mas o exame deu positivo":
    "do not have the disease, but tested positive",
  "têm a doença, mas o exame deu negativo":
    "have the disease, but tested negative",
  "não têm a doença e o exame deu negativo":
    "do not have the disease and tested negative",
  "têm a doença":
    "have the disease",
  "o exame deu positivo":
    "the test was positive",
  "2. Impacto":
    "2. Impact",
  "Quanto a probabilidade muda?":
    "How much does the probability change?",
  "3. Fagan":
    "3. Fagan",
  "A mesma conta numa régua":
    "The same calculation on a ruler",
  "4. Pessoas":
    "4. People",
  "A mesma conta contando pessoas":
    "The same calculation by counting people",
  "5. Curva":
    "5. Curve",
  "Todos os pré-testes de uma vez":
    "Every pre-test probability at once"
};

// Same role as `patterns` in GLOSSARY (js/data.js), for the English text
const GLOSSARY_PATTERNS_EN = {
  pretest: ['pre-?test probabilit(?:y|ies)', 'pre-?test'],
  se: ['sensitivit(?:y|ies)'],
  sp: ['specificit(?:y|ies)'],
  vpp: ['positive predictive values?', 'PPV'],
  odds: ['odds'],
  lr: ['likelihood ratios?', 'LRs?'],
  kappa: ['kappa'],
  ic: ['confidence intervals?', 'CI'],
  spectrum: ['spectrum effect', 'spectrum bias'],
  posttest: ['post-?test probabilit(?:y|ies)', 'post-?test'],
  vpn: ['negative predictive values?', 'NPV'],
  fp: ['false[- ]positives?'],
  prevalence: ['prevalences?', 'base[- ]rates?'],
  patho: ['pathognomonic']
};

// Allow `require()` from the Node test suite; ignored by the browser.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { EN_TEXTS, GLOSSARY_PATTERNS_EN };
}
