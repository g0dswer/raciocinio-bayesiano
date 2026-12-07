// Data used by the site: clinical signs, cases, elite signs, exercises and Section 0 scenarios.
// Every number here is cited (or marked as illustrative) in the page; see Section 5.

// 1. Dataset of Clinical Signs & Diagnostic Tests (sources in Section 5)
const CLINICAL_SIGNS_DB = [
  {
    id: 'brudzinski',
    name: 'Sinal de Brudzinski (Meningite em Adultos)',
    condition: 'Meningite (Pleocitose no LCR)',
    category: 'useless',
    categoryLabel: 'Sem Utilidade Demonstrada (LR ≈ 1)',
    defaultPretest: 20.0,
    se: 2.13, // 1/47 (Tabela 2 de Nakao et al.)
    sp: 97.80, // 178/182
    citation: 'Nakao et al., Am J Emerg Med 2014 (n=230; 47 com pleocitose)',
    historicalMyth: 'Descrito em 1909 como sinal clássico de irritação meníngea; muitos estudantes acreditam que sua especificidade de 98% "confirma" meningite.',
    evidenceReality: 'Em 229 adultos lúcidos puncionados no pronto-socorro, o sinal apareceu em 1 de 47 com pleocitose (2,1%) e em 4 de 182 sem pleocitose (2,2%): praticamente a mesma proporção, então LR+ ≈ LR− ≈ 1,0. Mas com 1 paciente o IC 95% da sensibilidade vai de ~0,4% a ~11%, e o do LR+ de ~0,1 a ~8,5. A conclusão honesta é que não há evidência de que o sinal ajude e que, com certeza, sua ausência não exclui meningite.',
    cognitiveBias: 'Ilusão da especificidade isolada: ignorar que a proporção de positivos entre os doentes (2%) é a mesma que entre quem não tem a doença (2%).'
  },
  {
    id: 'rigidez_nuca',
    name: 'Rigidez de Nuca Isolada (Coorte de Emergência)',
    condition: 'Meningite (Pleocitose no LCR)',
    category: 'useless',
    categoryLabel: 'Não Ajudou Nesta Coorte (IC inclui 1)',
    defaultPretest: 20.0,
    se: 12.77, // 6/47 (Tabela 2 de Nakao et al.)
    sp: 79.67, // 145/182
    citation: 'Nakao et al., Am J Emerg Med 2014 (n=230; 47 com pleocitose)',
    historicalMyth: 'Considerada quase obrigatória antes de cogitar punção lombar na emergência.',
    evidenceReality: 'Na coorte de Nakao et al. (2014), a rigidez apareceu em 6 de 47 com pleocitose (Se 13%) e em 37 de 182 sem pleocitose (Sp 80%), ou seja, LR+ ≈ 0,63 e LR− ≈ 1,09. Atenção: são só 6 pacientes, e o IC 95% do LR+ vai de ~0,3 a ~1,4, incluindo o 1. Isso NÃO prova que o sinal "diminui" a chance de meningite; mostra que, nessa população (adultos lúcidos no PS), ele não ajudou. Em quadros graves de meningite bacteriana o sinal é mais frequente (efeito de espectro).',
    cognitiveBias: 'Viés de disponibilidade: lembrar apenas dos casos graves e tardios com opistótono.'
  },
  {
    id: 'kernig',
    name: 'Sinal de Kernig (Meningite em Adultos)',
    condition: 'Meningite (Pleocitose no LCR)',
    category: 'useless',
    categoryLabel: 'Sensibilidade Muito Baixa (~2%)',
    defaultPretest: 20.0,
    se: 2.13, // 1/47 (Tabela 2 de Nakao et al.)
    sp: 97.25, // 177/182
    citation: 'Nakao et al., Am J Emerg Med 2014 (n=230; 47 com pleocitose)',
    historicalMyth: 'Descrito por Kernig no fim do século XIX; memorizado obrigatoriamente em todas as provas práticas de semiologia neurológica.',
    evidenceReality: 'No estudo prospectivo de Nakao et al. (2014), o sinal apareceu em 1 de 47 com pleocitose (Se 2%) e em 5 de 182 sem pleocitose (Sp 97%), ou seja, LR+ ≈ 0,77 (IC 95% ~0,1 a ~6,5) e LR− ≈ 1,01. O ponto mais importante é que quase todos os pacientes com meningite NÃO tinham o sinal: sua ausência não reduz a suspeita.',
    cognitiveBias: 'Falsa segurança: descartar punção lombar porque os sinais meníngeos clássicos estão ausentes.'
  },
  {
    id: 'beck_hipotensao',
    name: 'Hipotensão na Tríade de Beck (Tamponamento Cardíaco)',
    condition: 'Tamponamento Cardíaco',
    category: 'romantic',
    categoryLabel: 'Baixa Sensibilidade (26%)',
    defaultPretest: 25.0,
    se: 26.0,
    sp: 85.0,
    dataNote: 'A especificidade de 85% é uma SUPOSIÇÃO DIDÁTICA: a revisão de Roy et al. (2007) incluiu apenas pacientes com tamponamento conhecido ou já encaminhados para pericardiocentese, por isso só reporta sensibilidades.',
    citation: 'Roy et al., JAMA 2007; Stolz et al., World J Emerg Med 2017',
    historicalMyth: 'Descrita por Claude Beck em 1935 (hipotensão, bulhas abafadas e estase jugular); frequentemente tratada como regra diagnóstica de tamponamento.',
    evidenceReality: 'Na revisão sistemática do JAMA (Roy et al., 2007), a sensibilidade da hipotensão foi de apenas 26% e a das bulhas abafadas, de 28%. No estudo retrospectivo de Stolz et al. (2017), nenhum dos 153 pacientes com derrame pericárdico tinha a tríade completa, e a sensibilidade da tríade para tamponamento foi de 0% (IC 95% 0–19%). O achado com dado útil na mesma revisão é o pulso paradoxal (veja o Caso 3).',
    cognitiveBias: 'Viés de representatividade: confundir choque cardiogênico (que também cursa com hipotensão e estase jugular) com choque obstrutivo.'
  },
  {
    id: 'beck_bulhas',
    name: 'Bulhas Cardíacas Abafadas (Tríade de Beck)',
    condition: 'Tamponamento Cardíaco',
    category: 'romantic',
    categoryLabel: 'Baixa Sensibilidade (28%) & Subjetivo',
    defaultPretest: 25.0,
    se: 28.0,
    sp: 82.0,
    dataNote: 'A especificidade de 82% é uma SUPOSIÇÃO DIDÁTICA: Roy et al. (2007) só reportam a sensibilidade (28%).',
    citation: 'Roy et al., JAMA 2007',
    historicalMyth: 'Considerado um pilar clássico da ausculta no tamponamento pericárdico.',
    evidenceReality: 'Sensibilidade de apenas 28% na revisão sistemática do JAMA: mais de 70% dos pacientes com tamponamento não tinham bulhas abafadas. Por ser um achado auscultatório subjetivo, também está sujeito a variação entre examinadores e a interferências (obesidade, DPOC, ambiente ruidoso).',
    cognitiveBias: 'Ancoragem em achado auscultatório altamente subjetivo.'
  },
  {
    id: 'rovsing',
    name: 'Sinal de Rovsing (Apendicite Aguda)',
    condition: 'Apendicite Aguda',
    category: 'romantic',
    categoryLabel: 'Mudança Modesta (LR+ ≈ 2,4)',
    defaultPretest: 30.0,
    se: 29.0,
    sp: 88.0,
    dataNote: 'Não conseguimos verificar a fonte original destes valores (Se 29% / Sp 88%); trate-os como aproximados.',
    citation: 'de Alencar et al., BMJ EBM; Am J Surg (referência não verificada)',
    historicalMyth: 'Dor no quadrante inferior direito ao comprimir o quadrante inferior esquerdo, descrita por Niels Rovsing em 1907.',
    evidenceReality: 'Com sensibilidade de ~29% e especificidade de ~88% (LR+ ≈ 2,4; LR− ≈ 0,81), o sinal está ausente na maioria das apendicites e, quando presente, eleva uma probabilidade pré-teste de 30% para cerca de 51%.',
    cognitiveBias: 'Supervalorização de epônimos históricos em detrimento de escores estruturados e imagem.'
  },
  {
    id: 'homans',
    name: 'Sinal de Homans (Trombose Venosa Profunda)',
    condition: 'Trombose Venosa Profunda (TVP)',
    category: 'romantic',
    categoryLabel: 'Pouco Útil (LR+ ≈ 1,6)',
    defaultPretest: 20.0,
    se: 33.0,
    sp: 79.0,
    citation: 'Homans, 1941; Ambesh et al., Indian Heart J 2017 (carta, PMC5485383)',
    historicalMyth: 'Dor na panturrilha à dorsiflexão forçada do pé; durante décadas foi a principal manobra física ensinada para TVP.',
    evidenceReality: 'Presente em apenas ~1/3 (33%) dos pacientes com TVP confirmada e em 21% dos pacientes sem TVP (Sp 79%), resultando em LR+ ≈ 1,57 e LR− ≈ 0,85. Outras causas de dor na panturrilha (cisto de Baker roto, lesão muscular, celulite) também produzem o sinal.',
    cognitiveBias: 'Persistência pedagógica pela facilidade de demonstrar a manobra em enfermaria.'
  },
  {
    id: 'cullen_grey_turner',
    name: 'Sinais de Cullen e Grey Turner (Pancreatite / Ectópica)',
    condition: 'Pancreatite Aguda Grave / Ectópica Rota',
    category: 'romantic',
    categoryLabel: 'Raríssimos: a Ausência Não Exclui',
    defaultPretest: 25.0,
    se: 1.0,
    sp: 99.9,
    dataNote: 'A especificidade de 99,9% é uma SUPOSIÇÃO DIDÁTICA: não há estudo com grupo de comparação. Como a equimose periumbilical/em flancos é raríssima sem hemorragia retroperitoneal, a especificidade provavelmente é altíssima; por isso o LR+ pode ser alto mesmo com sensibilidade ínfima.',
    citation: 'Wright, J Am Osteopath Assoc 2016;116:398–401',
    historicalMyth: 'Descritos em 1918 (Cullen, em gravidez ectópica rota) e 1920 (Grey Turner); citados em todos os tratados como sinais clássicos de pancreatite necro-hemorrágica.',
    evidenceReality: 'Segundo a revisão de Wright (2016), esses sinais aparecem em ~1% ou menos dos casos, e também em outras causas de sangramento retroperitoneal (ruptura esplênica, aneurisma, etc.). O problema não é que "não mudam nada" quando presentes (podem até ter LR+ alto); é que quase nunca estão presentes. Sua AUSÊNCIA praticamente não muda a probabilidade (LR− ≈ 0,99), e esperar por eles atrasa o diagnóstico.',
    cognitiveBias: 'Viés de disponibilidade e apelo estético/memorável de achados visuais raros.'
  },
  {
    id: 'tinel_phalen',
    name: 'Sinais de Tinel e Phalen Isolados (Túnel do Carpo)',
    condition: 'Síndrome do Túnel do Carpo (STC)',
    category: 'useless',
    categoryLabel: 'Baixo Poder Discriminativo (LR+ ~ 1,3)',
    defaultPretest: 35.0,
    se: 50.0,
    sp: 62.0,
    dataNote: 'Se/Sp ilustrativos, escolhidos para gerar LR+ ≈ 1,3, compatível com a conclusão da revisão ("pouco ou nenhum valor diagnóstico").',
    citation: 'D’Arcy & McGee, JAMA 2000;283:3110–7 (Rational Clinical Examination)',
    historicalMyth: 'Manobras de percussão (Tinel) e flexão do punho (Phalen) são tratadas como definidoras da Síndrome do Túnel do Carpo no exame físico.',
    evidenceReality: 'A revisão sistemática do JAMA (12 estudos comparados à eletroneuromiografia) concluiu que Tinel e Phalen têm pouco ou nenhum valor diagnóstico isolado, enquanto o diagrama da mão de Katz (LR 2,4) e a hipoalgesia no território do mediano (LR 3,1) ajudam mais.',
    cognitiveBias: 'Persistência de manobras epônimas apesar de evidência sistemática contrária.'
  },
  {
    id: 'murphy',
    name: 'Sinal de Murphy (Colecistite Aguda)',
    condition: 'Colecistite Aguda',
    category: 'romantic',
    categoryLabel: 'LR+ Modesto (2,8) com IC Amplo',
    defaultPretest: 15.0,
    se: 65.0,
    sp: 77.0,
    dataNote: 'Se 65% / Sp 77% foram escolhidos para reproduzir o LR+ combinado de 2,8 da meta-análise. Em meta-análises, o LR combinado não precisa coincidir com o calculado a partir da Se e da Sp combinadas.',
    citation: 'Trowbridge et al., JAMA 2003;289:80–6 (Rational Clinical Examination)',
    historicalMyth: 'Frequentemente considerado suficiente à beira-leito para confirmar colecistite aguda.',
    evidenceReality: 'Na revisão sistemática do JAMA, o Sinal de Murphy teve LR+ = 2,8, mas com IC 95% de 0,8 a 8,6, ou seja, o intervalo inclui o 1,0. Os autores concluem que nenhum achado clínico isolado confirma ou exclui colecistite sem exame adicional (ex.: ultrassom).',
    cognitiveBias: 'Tratar um sinal de impacto moderado (LR+ ~2,8, cerca de +18 pontos percentuais partindo de 15%) como se fosse definitivo.'
  },
  {
    id: 'fan_rastreio',
    name: 'FAN 1:160 em Check-up Assintomático (Armadilha do Rastreio)',
    condition: 'Lúpus Eritematoso Sistêmico (LES)',
    category: 'context',
    categoryLabel: '~99,7% dos Positivos São Alarme Falso',
    defaultPretest: 0.05,
    se: 96.0,
    sp: 86.0,
    citation: 'Gonzaga, Bacchi & Souza, 2024; Leuchten et al., Arthritis Care Res 2018',
    historicalMyth: '"O FAN deu positivo 1:160 e tem 96% de sensibilidade, então a paciente provavelmente tem Lúpus."',
    evidenceReality: 'O FAN 1:160 tem sensibilidade de ~96% e especificidade de ~86% (LR+ ≈ 6,9; Leuchten et al., 2018). Mas, com prevalência de LES de ~50 por 100.000 (0,05%), o VPP é de apenas ~0,34%: cerca de 997 em cada 1.000 resultados positivos são alarmes falsos.',
    cognitiveBias: 'Negligência da taxa-base (base-rate neglect) e confusão entre Sensibilidade P(T+|D+) e VPP P(D+|T+).'
  },
  {
    id: 'expansao_toracica',
    name: 'Expansão Torácica Assimétrica (LR+ 44,1 | κ 0,85) em Pré-Teste Muito Baixo',
    condition: 'Pneumonia',
    category: 'context',
    categoryLabel: 'Altíssimo LR+ (44,1) e κ = 0,85',
    defaultPretest: 0.1,
    se: 4.3,
    sp: 99.9,
    dataNote: 'A Se de 4,3% vem de um estudo com Sp de 100% citado pela CCJM; usamos Sp 99,9% para evitar divisão por zero (LR+ resultante ≈ 43). O pré-teste de 0,1% é uma extrapolação ilustrativa: o LR foi medido em adultos com tosse aguda.',
    citation: 'Diehr et al., 1984 (n=1.819); McGee; Shellenberger et al., Cleve Clin J Med 2017;84:943',
    historicalMyth: 'Achar que um sinal com LR+ altíssimo (44,1) e concordância interobservador excelente (κ = 0,85, maior que a leitura de infiltrado no RX de tórax, κ = 0,38) fecha o diagnóstico em qualquer pessoa.',
    evidenceReality: 'O LR foi derivado em adultos com tosse aguda (prevalência de pneumonia de 2,6% em Diehr et al.). Nesse contexto, um sinal positivo leva a probabilidade para ~54%. Num pré-teste ilustrativo de 0,1%, o mesmo sinal leva a apenas ~4%. O sinal é específico, mas raro (sensibilidade de ~5%), então sua ausência não exclui pneumonia (LR− ≈ 1).',
    cognitiveBias: 'Ignorar que o LR+ multiplica a odds pré-teste: quando a odds inicial é minúscula (0,001), mesmo multiplicada por 44 continua pequena.'
  },
  {
    id: 'refluxo_abdominojugular',
    name: 'Refluxo Abdominojugular Positivo (LR+ 8,0 | κ 0,92) em Pré-Teste Baixo',
    condition: 'Insuficiência Cardíaca (Pressão de Enchimento do VE Elevada)',
    category: 'context',
    categoryLabel: 'Alto LR+ (8,0) e Kappa Quase Perfeito (0,92)',
    defaultPretest: 0.5,
    se: 72.0,
    sp: 91.0,
    dataNote: 'A fonte reporta LR+ 8,0 e LR− 0,3; Se 72% / Sp 91% foram escolhidos para reproduzir esses LRs. O pré-teste de 0,5% é ilustrativo.',
    citation: 'Shellenberger et al., Cleve Clin J Med 2017;84:943 (citando McGee)',
    historicalMyth: 'Por ter concordância interobservador quase perfeita (κ = 0,92, muito superior à ausculta de B3, κ = 0,18, e de B4, κ = 0,05) e LR+ = 8,0, muitos pensam que sua presença isolada confirma insuficiência cardíaca.',
    evidenceReality: 'Num cenário ilustrativo de probabilidade muito baixa (0,5%, ex.: check-up sem dispneia), a probabilidade pós-teste vai de 0,5% para apenas ~3,9%. Já num paciente com dispneia e pré-teste de 30%, salta para ~77%.',
    cognitiveBias: 'Confundir alta reprodutibilidade (κ = 0,92) e alto LR+ (8,0) com certeza diagnóstica independente do contexto.'
  },
  {
    id: 'fan_clinico',
    name: 'FAN 1:160 em Suspeita Clínica Fundamentada (Pré-Teste 30%)',
    condition: 'Lúpus Eritematoso Sistêmico (LES)',
    category: 'context',
    categoryLabel: 'Alto Valor Contextual (VPP ~75% / VPN ~98%)',
    defaultPretest: 30.0,
    se: 96.0,
    sp: 86.0,
    citation: 'Gonzaga, Bacchi & Souza, 2024; Leuchten et al., 2018',
    historicalMyth: 'Mesmo exame do item anterior, mas agora precedido por anamnese e exame físico criteriosos.',
    evidenceReality: 'Em mulher jovem com fadiga, artralgia e lesões cutâneas (probabilidade pré-teste estimada em 30%), o mesmo FAN positivo eleva a probabilidade pós-teste (VPP) para ~74,6%, e um FAN negativo reduz a chance de LES para ~2,0% (VPN ≈ 98%).',
    cognitiveBias: 'Demonstra a tese central de Gonzaga et al. (2024): o valor de um exame depende diretamente da qualidade do raciocínio clínico que motivou o pedido.'
  }
];
// 2. Clinical Cases Database for Sequential Bayesian Reasoning (#casos)
const CLINICAL_CASES_DB = [
  {
    id: 'lupus_ana',
    title: 'Caso 1: O Dilema do FAN no Lúpus — Rastreio vs. Suspeita Clínica',
    source: 'Gonzaga YBM, Bacchi AD, Souza VBP, 2024; Leuchten et al., 2018',
    patientSummary: 'Compare dois cenários do mesmo exame laboratorial (FAN título 1:160, Sensibilidade ~96%, Especificidade ~86%, LR+ ≈ 6,9, LR− ≈ 0,047). Veja por que o raciocínio pré-teste define se o exame ajuda ou se fabrica "overdiagnosis".',
    testThreshold: 15,
    treatThreshold: 70,
    caveat: 'Os resultados "positivo" e "negativo" são alternativas: aplicar um desmarca o outro.',
    scenarios: [
      {
        label: 'Cenário A: Rastreio Assintomático (Prevalência 0,05%)',
        pretest: 0.05,
        description: 'Paciente assintomática solicita "bateria completa de exames" em check-up. Prevalência de LES ≈ 50 por 100.000 habitantes (0,05%).'
      },
      {
        label: 'Cenário B: Mulher jovem c/ artralgia, fadiga e rash (Pré-teste 30%)',
        pretest: 30.0,
        description: 'Mulher jovem com história clínica estruturada de fadiga, artralgia inflamatória e lesões cutâneas. O clínico estima probabilidade pré-teste de 30%.'
      }
    ],
    steps: [
      {
        id: 'step_ana_pos',
        group: 'fan',
        name: 'Resultado: FAN Reagente (Título ≥ 1:160)',
        detail: 'Sensibilidade ~96%, Especificidade ~86% → LR+ ≈ 6,9 (Leuchten et al., 2018)',
        lr: 6.857,
        explanation: 'No Cenário A (pré-teste 0,05%), a probabilidade pós-teste sobe para apenas ~0,34%: cerca de 997 de cada 1.000 positivos são alarmes falsos. Já no Cenário B (pré-teste 30%), a probabilidade salta para ~74,6%, o que justifica investigação confirmatória específica (anti-dsDNA, anti-Sm, complemento).'
      },
      {
        id: 'step_ana_neg',
        group: 'fan',
        name: 'Alternativa: Resultado FAN Não-Reagente (−)',
        detail: 'LR− = (1 − 0,96) / 0,86 ≈ 0,047',
        lr: 0.0465,
        explanation: 'No Cenário B (pré-teste 30%), um FAN negativo derruba a probabilidade de Lúpus de 30% para ~2,0% (VPN ≈ 98%), o que permite considerar LES improvável e investigar outros diagnósticos.'
      }
    ]
  },
  {
    id: 'meningitis_ed',
    title: 'Caso 2: Suspeita de Meningite no Pronto-Socorro',
    source: 'Nakao et al., Am J Emerg Med 2014 (n=230); de Alencar et al., BMJ EBM',
    patientSummary: 'Paciente adulto, lúcido, chega ao pronto-socorro com cefaleia e febre. Na coorte prospectiva de Nakao et al. (2014), 20% (47/230) dos adultos submetidos à punção lombar tinham pleocitose no líquor. O que acontece quando você pesquisa os famosos sinais meníngeos?',
    testThreshold: 5,
    treatThreshold: 60,
    caveat: '⚠️ Multiplicar LRs em sequência só é válido se os achados forem independentes entre si. Brudzinski, Kernig e jolt medem a mesma coisa (irritação meníngea), então essa multiplicação é uma simplificação. Aqui o efeito é desprezível porque todos os LRs estão perto de 1, mas com sinais mais fortes o erro pode ser grande. Além disso, os LRs vêm de estimativas com intervalos de confiança largos (1 paciente em 47 com Brudzinski/Kernig).',
    scenarios: [
      {
        label: 'Coorte de Emergência (Pré-teste = 20%)',
        pretest: 20.0,
        description: 'Prevalência de pleocitose (≥ 5 células) nos 230 adultos avaliados com punção lombar em 2 prontos-socorros acadêmicos.'
      }
    ],
    steps: [
      {
        id: 'step_brudzinski_neg',
        name: '1. Sinal de Brudzinski AUSENTE (−)',
        detail: 'Se = 1/47 (2,1%), Sp = 178/182 (97,8%) → LR− = 0,979 / 0,978 ≈ 1,00',
        lr: 1.0007,
        explanation: 'Impacto praticamente nulo (20% → 20%). Como o sinal só apareceu em ~2% dos pacientes com meningite, sua ausência não reduz o risco.'
      },
      {
        id: 'step_kernig_neg',
        name: '2. Sinal de Kernig AUSENTE (−)',
        detail: 'Se = 1/47 (2,1%), Sp = 177/182 (97,3%) → LR− = 0,979 / 0,973 ≈ 1,01',
        lr: 1.0064,
        explanation: 'A probabilidade permanece em ~20%. Descartar meningite porque "Brudzinski e Kernig são negativos" é um erro induzido pela semiologia romantizada.'
      },
      {
        id: 'step_jolt_neg',
        name: '3. Jolt Accentuation of Headache AUSENTE (−)',
        detail: 'Se = 9/43 (20,9%), Sp = 126/154 (81,8%) → LR− = 0,791 / 0,818 ≈ 0,97 (avaliado só nos 197 com cefaleia)',
        lr: 0.9664,
        explanation: 'Mesmo com a manobra de jolt negativa, a probabilidade continua em ~19,6%, muito acima de um limiar razoável para realizar a punção lombar.'
      }
    ]
  },
  {
    id: 'tamponade_beck',
    title: 'Caso 3: Derrame Pericárdico, a Ilusão da Tríade de Beck e o Pulso Paradoxal',
    source: 'Roy et al., JAMA 2007; Stolz et al., World J Emerg Med 2017',
    patientSummary: 'Paciente com dispneia e taquicardia, com derrame pericárdico visto no ultrassom à beira-leito (POCUS). A pergunta é: há tamponamento? A tradição manda procurar a Tríade de Beck (1935): hipotensão, bulhas abafadas e estase jugular. A revisão do JAMA mostra que o achado com dado útil é outro.',
    testThreshold: 10,
    treatThreshold: 75,
    caveat: 'O pré-teste de 25% e o LR do passo 1 são ilustrativos (Roy et al. não reportam especificidades para hipotensão nem para bulhas abafadas). Os LRs do pulso paradoxal vêm de 1 estudo citado por Roy et al. Os passos 2 e 3 são alternativas: aplicar um desmarca o outro.',
    scenarios: [
      {
        label: 'Derrame pericárdico conhecido, suspeita de tamponamento (25%, ilustrativo)',
        pretest: 25.0,
        description: 'Paciente no pronto-socorro com dispneia e derrame pericárdico ao POCUS.'
      }
    ],
    steps: [
      {
        id: 'step_beck_absent',
        name: '1. Pressão arterial normal e bulhas audíveis (Beck "negativa")',
        detail: 'Sensibilidade da hipotensão = 26%; das bulhas abafadas = 28% (Roy et al., 2007). LR− ilustrativo ≈ 0,87',
        lr: 0.87,
        explanation: 'Mais de 70% dos pacientes com tamponamento não têm hipotensão nem bulhas abafadas, e no estudo de Stolz et al. (2017) nenhum paciente com derrame tinha a tríade completa. A ausência da tríade quase não muda a probabilidade.'
      },
      {
        id: 'step_pulsus_pos',
        group: 'pulsus',
        name: '2. Pulso paradoxal > 10 mmHg (+)',
        detail: 'LR+ = 3,3 (IC 95% 1,8–6,3), 1 estudo citado por Roy et al. (2007)',
        lr: 3.3,
        explanation: 'Em paciente com derrame, pulso paradoxal > 10 mmHg aumenta a chance de tamponamento. Mesmo assim, a confirmação exige avaliação adicional (ecocardiograma com sinais de colapso de câmaras).'
      },
      {
        id: 'step_pulsus_neg',
        group: 'pulsus',
        name: '3. Alternativa: Pulso paradoxal ≤ 10 mmHg (−)',
        detail: 'LR− = 0,03 (IC 95% 0,01–0,24), 1 estudo citado por Roy et al. (2007)',
        lr: 0.03,
        explanation: 'Um pulso paradoxal ≤ 10 mmHg reduz muito a probabilidade de tamponamento. Ironicamente, esse é um achado clássico muitas vezes esquecido em favor da tríade de Beck.'
      }
    ]
  },
  {
    id: 'stewardship_uti',
    title: 'Caso 4: Fita Urinária, Efeito de Espectro e Por Que Não Pedir o Exame',
    source: 'Lachs et al., Ann Intern Med 1992; Leeflang et al., J Clin Epidemiol 2009; Vaughn et al., JAMA Intern Med 2023',
    patientSummary: 'Duas lições. (1) Efeito de espectro: a mesma fita reagente (esterase leucocitária ou nitrito) tem desempenho diferente conforme o quadro clínico do paciente. Em Lachs et al. (1992), o padrão-ouro foi a urocultura (bacteriúria), não a "infecção clínica". (2) Diagnostic stewardship: em quem não tem sintomas urinários, uma cultura positiva costuma ser bacteriúria assintomática real, que na maioria das situações não deve ser tratada.',
    testThreshold: 15,
    treatThreshold: 65,
    caveat: 'Os pré-testes de 5% e 60% são ilustrativos. Em Lachs et al., os grupos foram definidos pela probabilidade estimada pelo clínico (≤ 50% vs. > 50%), não por uma prevalência fixa. As especificidades (78% e 42%) seguem a forma como Leeflang et al. (2009) citam o estudo.',
    scenarios: [
      {
        label: 'Baixa suspeita clínica (pré-teste ilustrativo 5%)',
        pretest: 5.0,
        description: 'Paciente sem disúria, febre ou dor lombar. No grupo de baixa suspeita de Lachs et al., a fita teve Se 56% e Sp ~78% (LR+ ≈ 2,5).'
      },
      {
        label: 'Alta suspeita clínica (pré-teste ilustrativo 60%)',
        pretest: 60.0,
        description: 'Paciente com disúria aguda e polaciúria. No grupo de alta suspeita, a sensibilidade subiu para 92% e a especificidade caiu para ~42% (LR+ ≈ 1,6; LR− ≈ 0,19).'
      }
    ],
    steps: [
      {
        id: 'step_dipstick_pos',
        group: 'dipstick',
        name: '1. Fita Reagente Urinária Positiva (+)',
        detailByScenario: [
          'Grupo de baixa suspeita: Se 56%, Sp ~78% → LR+ ≈ 2,5',
          'Grupo de alta suspeita: Se 92%, Sp ~42% → LR+ ≈ 1,6'
        ],
        lrByScenario: [2.545, 1.586],
        explanation: 'Repare que o LR+ muda com o grupo (efeito de espectro): a fita é mais sensível e menos específica nos pacientes muito sintomáticos. Na baixa suspeita, um resultado positivo leva a probabilidade de bacteriúria de 5% para ~12%. Como explicam Vaughn & Morgan (2024), um resultado positivo dispara um forte viés de ação: é psicologicamente difícil não tratar.'
      },
      {
        id: 'step_dipstick_neg',
        group: 'dipstick',
        name: '2. Alternativa: Fita Reagente Negativa (−)',
        detailByScenario: [
          'Grupo de baixa suspeita: LR− = 0,44 / 0,78 ≈ 0,56',
          'Grupo de alta suspeita: LR− = 0,08 / 0,42 ≈ 0,19'
        ],
        lrByScenario: [0.564, 0.190],
        explanation: 'Na alta suspeita, uma fita negativa reduz bastante a probabilidade (LR− ≈ 0,19). Na baixa suspeita, ela muda pouco (LR− ≈ 0,56). O mesmo exame tem "poder" diferente conforme o paciente.'
      }
    ],
    lesson: 'Diagnostic stewardship na prática: num estudo com 46 hospitais de Michigan (Vaughn et al., JAMA Intern Med 2023), o uso de antibiótico relacionado à bacteriúria assintomática caiu de 29,1% para 17,1%, associado principalmente à redução de uroculturas desnecessárias. A proporção de pacientes com bacteriúria assintomática que recebiam antibiótico mudou pouco (82% → 76%). Moral: a forma mais eficaz de não tratar um resultado positivo irrelevante é não pedir o exame sem indicação.'
  }
];
// ==========================================
const ELITE_SIGNS = [
  {
    id: 'expansao_toracica',
    name: 'Expansão Torácica Assimétrica (Pneumonia)',
    lrPos: 44.1,
    kappa: 0.85,
    se: 4.3,
    sp: 99.9,
    citation: 'Diehr et al., 1984 (n=1.819); McGee; Shellenberger et al., Cleve Clin J Med 2017'
  },
  {
    id: 'refluxo_abdominojugular',
    name: 'Teste do Refluxo Abdominojugular (Insuficiência Cardíaca)',
    lrPos: 8.0,
    kappa: 0.92,
    se: 72.0,
    sp: 91.0,
    citation: 'Shellenberger et al., Cleve Clin J Med 2017 (citando McGee)'
  }
];
// ---- Quizzes with feedback ----
const QUIZ_BASIC = [
  {
    q: 'Um teste tem sensibilidade de 90%. O que isso quer dizer?',
    options: [
      { t: 'De cada 100 pessoas que dão positivo, 90 têm a doença.', fb: 'Essa é a pergunta "reversa": o valor preditivo positivo (VPP). Confundir sensibilidade com VPP é um erro muito comum, e é o tema deste site.' },
      { t: 'De cada 100 pessoas que têm a doença, 90 dão positivo.', ok: true, fb: 'Isso. A sensibilidade parte de quem TEM a doença e pergunta quantos o teste encontra (no cão: 18 de 20).' },
      { t: 'De cada 100 pessoas sem a doença, 90 dão negativo.', fb: 'Isso é a especificidade: ela olha para quem NÃO tem a doença.' },
      { t: 'O teste acerta 90% de todas as vezes.', fb: 'Essa seria a "acurácia global", que mistura doentes e não doentes e muda conforme a proporção de doentes. A sensibilidade olha só para quem tem a doença.' }
    ]
  },
  {
    q: 'Uma doença atinge 1 em cada 100 pessoas. O teste encontra todos os doentes (sensibilidade 100%) e dá alarme falso em 10% de quem não tem (especificidade 90%). Uma pessoa sorteada deu positivo. Qual a chance aproximada de ela ter a doença?',
    options: [
      { t: 'Cerca de 90%', fb: 'É um chute muito comum, mas ignora a taxa-base. Em 1.000 pessoas: 10 doentes (todos positivos) e 990 sem a doença, das quais 99 dão alarme falso. 10 ÷ 109 ≈ 9%.' },
      { t: 'Cerca de 50%', fb: 'Não é cara ou coroa: conte as pessoas. Em 1.000: 10 positivos verdadeiros e 99 alarmes falsos. 10 ÷ 109 ≈ 9%.' },
      { t: 'Cerca de 9%', ok: true, fb: 'Isso. Em 1.000 pessoas: 10 doentes, todos positivos; 990 sem a doença, 99 com alarme falso. 10 ÷ (10 + 99) ≈ 9%. Mesmo com sensibilidade perfeita!' },
      { t: 'Cerca de 1%', fb: 'Isso ignora o teste. O positivo aumentou a chance de 1% para cerca de 9%: ajudou bastante, só não "confirmou".' }
    ]
  },
  {
    q: 'O mesmo cão farejador é usado (a) em todos os passageiros e (b) só em passageiros denunciados. O que muda entre as duas situações?',
    options: [
      { t: 'A sensibilidade do cão.', fb: 'O faro do cão é o mesmo. Em princípio, sensibilidade e especificidade não dependem do grupo (na vida real podem mudar um pouco: é o "efeito de espectro", visto mais adiante).' },
      { t: 'A chance de quem o cão aponta realmente levar algo (VPP).', ok: true, fb: 'Isso. Com mais culpados no grupo, uma parte maior dos alarmes é verdadeira: de ~27% para ~89% na história.' },
      { t: 'Nada: o cão é o mesmo, então o alarme vale o mesmo.', fb: 'Esse é exatamente o erro de ignorar a probabilidade pré-teste. O mesmo alarme vale 27% num grupo e 89% no outro.' },
      { t: 'Só a especificidade.', fb: 'A especificidade (95%) é a mesma nos dois grupos. O que muda é quantos culpados e inocentes existem em cada grupo.' }
    ]
  },
  {
    q: 'Um sinal aparece em 20% de quem tem a doença e em 20% de quem não tem. O paciente tem o sinal. A probabilidade da doença...',
    options: [
      { t: 'aumenta, porque o sinal está presente.', fb: 'A presença de um sinal só ajuda se ele for MAIS comum em quem tem a doença do que em quem não tem. Aqui é igual nos dois grupos.' },
      { t: 'não muda.', ok: true, fb: 'Isso. O sinal é igualmente comum nos dois grupos, então não separa ninguém. Na linguagem técnica: razão de verossimilhança (LR) = 20% ÷ 20% = 1.' },
      { t: 'diminui.', fb: 'Só diminuiria se o sinal fosse mais comum em quem NÃO tem a doença.' },
      { t: 'passa a ser 20%.', fb: '20% é a frequência do sinal em cada grupo, não a chance de doença. A chance continua igual à de antes.' }
    ]
  }
];
const QUIZ_ADVANCED = [
  {
    q: 'Uma probabilidade de 20%, escrita como odds (chance a favor : contra), é:',
    options: [
      { t: '1 para 5 (0,20)', fb: 'Erro clássico: "1 em 5" é probabilidade. Em odds, compara-se a favor com contra: 20 a favor e 80 contra = 20 : 80 = 1 para 4.' },
      { t: '1 para 4 (0,25)', ok: true, fb: 'Isso. Odds = p ÷ (1 − p) = 0,20 ÷ 0,80 = 0,25, ou seja, 1 para 4.' },
      { t: '4 para 1 (4,0)', fb: 'Invertido: 4 para 1 corresponde a 80%.' },
      { t: '1 para 2 (0,50)', fb: '1 para 2 corresponde a cerca de 33%. Para 20%: 20 a favor, 80 contra = 1 para 4.' }
    ]
  },
  {
    q: 'Probabilidade pré-teste de 50% e um achado com LR+ = 4. Qual a probabilidade pós-teste?',
    options: [
      { t: '200%', fb: 'Probabilidade nunca passa de 100%. O LR multiplica a ODDS, não a probabilidade.' },
      { t: '80%', ok: true, fb: 'Isso. Odds antes = 50 : 50 = 1. Odds depois = 1 × 4 = 4 (4 para 1). Probabilidade = 4 ÷ (4 + 1) = 80%.' },
      { t: '54%', fb: 'Isso seria somar 4 pontos percentuais. O LR multiplica a odds: 1 × 4 = 4, que corresponde a 80%.' },
      { t: '67%', fb: '67% corresponde a odds 2 (LR 2). Com LR 4: odds 1 × 4 = 4 → 4 ÷ 5 = 80%.' }
    ]
  },
  {
    q: 'No estudo de Nakao (2014), o sinal de Brudzinski teve sensibilidade de ~2% e especificidade de ~98%. O sinal está AUSENTE. Dá para descartar meningite?',
    options: [
      { t: 'Sim: especificidade de 98% é altíssima.', fb: 'A especificidade importa quando o sinal está PRESENTE. Para descartar pela ausência, o que conta é o LR−, e aqui ele é ≈ 1.' },
      { t: 'Não: LR− = (1 − 0,02) ÷ 0,98 ≈ 1,0; a ausência não muda nada.', ok: true, fb: 'Isso. 98% de quem TEM meningite também não tem o sinal, então a ausência é o esperado nos dois grupos. E a estimativa de 2% vem de cerca de 1 paciente em 47, o que a torna muito imprecisa.' },
      { t: 'Sim, se o paciente também não tiver o sinal de Kernig.', fb: 'Kernig tem números parecidos (LR− ≈ 1). Somar duas ausências que não informam nada continua não informando nada. Além disso, sinais que medem a mesma coisa não podem ter os LRs simplesmente multiplicados.' },
      { t: 'Depende só da experiência do examinador.', fb: 'A experiência afeta a concordância entre examinadores (kappa), mas não muda o fato de que o sinal quase nunca aparece, mesmo em quem tem a doença.' }
    ]
  },
  {
    q: 'Dois médicos examinam os mesmos 100 pacientes e concordam em 90 deles sobre a presença de um sopro. Isso prova que o sinal é reprodutível?',
    options: [
      { t: 'Sim, 90% de concordância é excelente.', fb: 'Se o sinal é raro, os dois dirão "ausente" quase sempre e concordarão muito só por acaso. É preciso descontar o acaso.' },
      { t: 'Não necessariamente: é preciso descontar a concordância esperada por acaso (kappa).', ok: true, fb: 'Isso. Se cada um marca "presente" em 10% dos pacientes, só por acaso concordariam em 0,1 × 0,1 + 0,9 × 0,9 = 82%. O kappa fica (0,90 − 0,82) ÷ (1 − 0,82) ≈ 0,44: concordância apenas moderada.' },
      { t: 'Não, porque seria preciso 100% de concordância.', fb: 'Nenhum sinal tem concordância perfeita. O problema não é ficar abaixo de 100%, é ignorar o acaso.' },
      { t: 'Sim, desde que os médicos sejam especialistas.', fb: 'Ser especialista não muda a conta: a concordância por acaso precisa ser descontada de qualquer forma.' }
    ]
  },
  {
    q: 'Um paciente tem rigidez de nuca, sinal de Kernig e sinal de Brudzinski presentes. Para estimar a probabilidade de meningite, posso multiplicar os três LRs em sequência?',
    options: [
      { t: 'Sim, é para isso que servem os LRs.', fb: 'Só vale se os achados forem independentes entre si (dentro de quem tem e de quem não tem a doença). Esses três medem a mesma coisa (irritação meníngea).' },
      { t: 'Não: eles medem a mesma coisa, então multiplicar superestima o efeito.', ok: true, fb: 'Isso. Achados correlacionados "contam a mesma informação" várias vezes. O ideal é usar um LR estudado para a combinação, ou regras de decisão validadas.' },
      { t: 'Sim, mas só se todos os LRs forem maiores que 1.', fb: 'O problema não é o tamanho do LR, é a dependência entre os achados.' },
      { t: 'Não, porque LRs só podem ser usados um de cada vez, nunca combinados.', fb: 'LRs podem ser combinados quando os achados são (aproximadamente) independentes. O problema aqui é específico: os três sinais medem o mesmo fenômeno.' }
    ]
  }
];
// ==========================================
// CONFIDENCE INTERVALS (95%) PER SIGN
// ==========================================
// Only where we have a verified source or a known denominator. Otherwise `kind: 'none'` and a
// reason, so the page says explicitly that there is no interval instead of hiding the gap.
//   kind 'counts'   → we compute a Wilson interval from x/n (counts back-calculated from the
//                     rounded percentages in the abstract, so they are approximate)
//   kind 'reported' → the interval is copied from the source
//   kind 'none'     → no interval available; `reason` says why
const NAKAO_NOTE = 'Contagens exatas da Tabela 2 do artigo (sinais anotados em 229 pacientes: 47 com pleocitose, 182 sem); IC de Wilson calculado aqui. Atenção: os IC de sensibilidade da Tabela 3 do artigo são mais estreitos porque parecem ter sido calculados com o n total (229), e não com os 47 doentes.';
const SIGN_CI = {
  brudzinski: { kind: 'counts', se: [1, 47], sp: [178, 182], source: 'Nakao et al., 2014', note: NAKAO_NOTE },
  kernig: { kind: 'counts', se: [1, 47], sp: [177, 182], source: 'Nakao et al., 2014', note: NAKAO_NOTE },
  rigidez_nuca: { kind: 'counts', se: [6, 47], sp: [145, 182], source: 'Nakao et al., 2014', note: NAKAO_NOTE },
  fan_rastreio: { kind: 'reported', se: [94.1, 97.1], sp: [80.4, 90.5], source: 'Leuchten et al., 2018 (meta-regressão, título 1:160)', note: 'IC 95% reportados no resumo da meta-regressão.' },
  fan_clinico: { kind: 'reported', se: [94.1, 97.1], sp: [80.4, 90.5], source: 'Leuchten et al., 2018 (meta-regressão, título 1:160)', note: 'IC 95% reportados no resumo da meta-regressão.' },
  murphy: { kind: 'reported', lrPos: [0.8, 8.6], source: 'Trowbridge et al., 2003', note: 'A revisão reporta o IC do LR+ combinado, não de Se/Sp. O intervalo inclui 1: o sinal pode não mudar nada.' },
  beck_hipotensao: { kind: 'none', reason: 'A revisão de Roy et al. (2007) não reporta IC para este achado, e a especificidade aqui é uma suposição didática.' },
  beck_bulhas: { kind: 'none', reason: 'A revisão de Roy et al. (2007) não reporta IC para este achado, e a especificidade aqui é uma suposição didática.' },
  rovsing: { kind: 'none', reason: 'Fonte original não verificada; não sabemos o tamanho da amostra.' },
  homans: { kind: 'none', reason: 'Não verificamos os denominadores das fontes (carta que resume estudos antigos); sem eles não dá para calcular o IC.' },
  cullen_grey_turner: { kind: 'none', reason: 'Não há estudo com grupo de comparação; a especificidade é uma suposição didática.' },
  tinel_phalen: { kind: 'none', reason: 'Se/Sp ilustrativos, escolhidos para reproduzir a conclusão da revisão.' },
  expansao_toracica: { kind: 'none', reason: 'Não verificamos os denominadores do estudo original; a especificidade foi ajustada para evitar divisão por zero.' },
  refluxo_abdominojugular: { kind: 'none', reason: 'Se/Sp escolhidos para reproduzir os LRs publicados; a fonte secundária não traz IC.' }
};
// ==========================================
// GLOSSARY (single source for the Section 0 card and the hover/tap explanations)
// ==========================================
// `def` is the card text (may contain simple HTML); `short` is the plain-text tooltip.
// `patterns` are regular-expression sources matched case-insensitively as whole words; an
// all-uppercase pattern (e.g. VPP) only matches in uppercase, so ordinary words are not caught.
const GLOSSARY = [
  { id: 'pretest', term: 'Probabilidade pré-teste', color: 'text-sky-300',
    patterns: ['probabilidades? pré-teste', 'pré-teste'],
    short: 'Quão provável é a doença antes do exame, considerando quem é o paciente e o que ele sente.',
    def: 'Quão provável é a doença <em>antes</em> do exame, considerando quem é o paciente e o que ele sente. Num check-up, Lúpus é raríssimo (~5 em 10.000); numa jovem com artrite e manchas na pele, bem mais provável.' },
  { id: 'se', term: 'Sensibilidade (Se)', color: 'text-emerald-300',
    patterns: ['sensibilidades?'],
    short: 'De 100 pessoas que TÊM a doença, quantas o exame acerta (dá positivo).',
    def: 'De 100 pessoas <strong>que têm</strong> a doença, quantas o exame acerta (dá positivo)? FAN: 96 de 100. Exame muito sensível raramente "deixa passar" um doente.' },
  { id: 'sp', term: 'Especificidade (Sp)', color: 'text-indigo-300',
    patterns: ['especificidades?'],
    short: 'De 100 pessoas que NÃO têm a doença, quantas o exame acerta (dá negativo). As outras são falsos-positivos.',
    def: 'De 100 pessoas <strong>que não têm</strong> a doença (não quer dizer "saudáveis"), quantas o exame acerta (dá negativo)? FAN: 86 de 100. As outras 14 são <em>falsos-positivos</em>.' },
  { id: 'vpp', term: 'Valor preditivo positivo (VPP)', color: 'text-emerald-300',
    patterns: ['valor(?:es)? preditivos? positivos?', 'VPP'],
    short: '"Deu positivo, qual a chance de eu ter?" Depende muito da probabilidade pré-teste.',
    def: 'A pergunta do paciente: "deu positivo, então qual a chance de eu ter?". Depende muito da probabilidade pré-teste. FAN no check-up: ~0,3%. Na suspeita clínica forte: ~75%.' },
  { id: 'odds', term: 'Odds (chance a favor : contra)', color: 'text-amber-300',
    patterns: ['odds'],
    short: 'Probabilidade escrita como nas apostas: 20% = "1 para 4". Com odds, Bayes vira uma multiplicação.',
    def: 'Outra forma de escrever probabilidade, como nas apostas: 20% = "1 para 4" (20 ÷ 80 = 0,25). É útil porque com odds a regra de Bayes vira uma multiplicação simples.' },
  { id: 'lr', term: 'Razão de verossimilhança (LR)', color: 'text-white',
    patterns: ['razão de verossimilhança', 'razões de verossimilhança', 'LRs?'],
    short: 'Quantas vezes o achado é mais comum em quem tem a doença do que em quem não tem. Odds depois = odds antes × LR. LR = 1 não muda nada.',
    def: 'Quantas vezes o achado é mais comum em quem tem a doença do que em quem não tem. LR+ = Se ÷ (1 − Sp). <strong>Odds depois = odds antes × LR.</strong> LR = 1: não muda nada. LR &gt; 10 ou &lt; 0,1: muda muito.' },
  { id: 'kappa', term: 'Kappa (κ)', color: 'text-rose-300',
    patterns: ['kappa'],
    short: 'Quanto dois examinadores concordam além do acaso. 0 = como jogar moeda; 1 = concordância perfeita.',
    def: 'Quanto dois examinadores concordam além do que concordariam por sorte. 0 = como jogar moeda; 1 = concordância perfeita. Um sinal em que os médicos não concordam não pode ser confiável.' },
  { id: 'ic', term: 'Intervalo de confiança (IC 95%)', color: 'text-sky-300',
    patterns: ['intervalos? de confiança', 'IC'],
    short: 'A faixa de valores compatíveis com os dados. Estudos pequenos dão faixas largas.',
    def: 'A faixa de valores compatíveis com os dados. Se um estudo viu o sinal em 1 de 47 doentes, a sensibilidade "2%" pode ser de 0,4% a 11%. Estudos pequenos dão faixas largas.' },
  { id: 'spectrum', term: 'Efeito de espectro', color: 'text-amber-300',
    patterns: ['efeito de espectro', 'viés de espectro'],
    short: 'O mesmo exame pode ter Se e Sp diferentes em pacientes mais ou menos graves, ou em outro local.',
    def: 'O mesmo exame pode ter Se e Sp diferentes em pacientes mais ou menos graves, ou em outro local (PS vs. ambulatório). Por isso, números de um estudo nem sempre valem para o seu paciente.' },
  { id: 'posttest', term: 'Probabilidade pós-teste', color: 'text-emerald-300',
    patterns: ['probabilidades? pós-teste', 'pós-teste'],
    short: 'A probabilidade da doença depois de conhecer o resultado: pré-teste combinada com a razão de verossimilhança.',
    def: 'A probabilidade da doença <em>depois</em> de conhecer o resultado do exame ou do sinal: a pré-teste combinada com a razão de verossimilhança. FAN positivo num check-up: de ~0,05% para ~0,3%.' },
  { id: 'vpn', term: 'Valor preditivo negativo (VPN)', color: 'text-indigo-300',
    patterns: ['valor(?:es)? preditivos? negativos?', 'VPN'],
    short: '"Deu negativo, qual a chance de eu realmente não ter?" Também depende da probabilidade pré-teste.',
    def: 'A pergunta inversa: "deu negativo, qual a chance de eu realmente não ter?". Também depende da probabilidade pré-teste: quanto mais rara a doença, mais alto o VPN, mesmo com um exame fraco.' },
  { id: 'fp', term: 'Falso-positivo', color: 'text-rose-300',
    patterns: ['falsos?[- ]positivos?'],
    short: 'Resultado positivo em quem não tem a doença. Quando a doença é rara, são a maioria dos positivos.',
    def: 'Resultado positivo em quem <strong>não</strong> tem a doença. Com especificidade de 86%, 14 de cada 100 pessoas sem Lúpus têm FAN positivo. Num check-up, elas são a imensa maioria dos positivos (~99,7%).' },
  { id: 'prevalence', term: 'Prevalência (taxa-base)', color: 'text-sky-300',
    patterns: ['prevalências?', 'taxas?[- ]base', 'taxas? de base'],
    short: 'Quantas pessoas de um grupo têm a doença. É o ponto de partida da probabilidade pré-teste.',
    def: 'Quantas pessoas de um grupo têm a doença num dado momento. É o ponto de partida da probabilidade pré-teste: o mesmo exame significa coisas diferentes num check-up e num ambulatório especializado.' },
  { id: 'patho', term: 'Patognomônico', color: 'text-amber-300',
    patterns: ['patognomônic[oa]s?'],
    short: 'Sinal que, sozinho, garantiria o diagnóstico. Quase nenhum achado tem especificidade de 100%.',
    def: 'Diz-se de um sinal que, sozinho, garantiria o diagnóstico (só apareceria nessa doença). Na prática, quase nenhum achado tem especificidade de 100%, por isso este site trata a palavra com desconfiança.' }
];
// ==========================================
// EXERCISES FOR SECTIONS 1, 3 AND 4 (same format as QUIZ_BASIC: one `ok` option, feedback for each)
// The numbers are checked in tests/bayes.test.js.
// ==========================================
const QUIZ_MITO = [
  {
    q: 'Um livro diz: "90% dos pacientes com apendicite têm dor na fossa ilíaca direita". Esse número é...',
    options: [
      { t: 'A chance de ter apendicite em quem tem dor na fossa ilíaca direita.', fb: 'Essa é a pergunta reversa, P(doença | sinal), o valor preditivo positivo. O livro respondeu outra pergunta: P(sinal | doença). Muita gente com essa dor não tem apendicite.' },
      { t: 'A sensibilidade da dor para apendicite.', ok: true, fb: 'Isso. Parte de quem TEM a doença e pergunta quantos têm o sinal: P(sinal | doença). Sozinho, não diz a chance de doença em quem tem o sinal.' },
      { t: 'A especificidade da dor para apendicite.', fb: 'A especificidade olha para quem NÃO tem apendicite (quantos não têm a dor). O livro falou de quem tem a doença.' },
      { t: 'A prova de que a dor é patognomônica de apendicite.', fb: 'Patognomônico exigiria que o sinal quase nunca aparecesse em quem não tem a doença. O número fala só de quem tem.' }
    ]
  },
  {
    q: 'Um sinal aparece em 30% de quem tem a doença e em 30% de quem não tem (Se 30%, Sp 70%). Quanto ele muda a probabilidade da doença quando está presente?',
    options: [
      { t: 'Aumenta cerca de 30 pontos percentuais.', fb: 'A sensibilidade sozinha não diz quanto a probabilidade muda. O que importa é comparar doentes e não doentes: 30% contra 30%.' },
      { t: 'Diminui, porque a sensibilidade é baixa.', fb: 'Sensibilidade baixa não faz um achado presente reduzir a probabilidade. Aqui ele é igualmente comum nos dois grupos.' },
      { t: 'Depende da especificidade: 70% é razoável, então aumenta um pouco.', fb: 'Olhar Se e Sp separados engana. LR+ = Se ÷ (1 − Sp) = 0,30 ÷ 0,30 = 1.' },
      { t: 'Não muda nada: LR+ = 0,30 ÷ 0,30 = 1.', ok: true, fb: 'Isso. Se o sinal é tão comum em doentes quanto em não doentes, ele não traz informação. É o caso do Brudzinski na coorte de Nakao (2% vs. 2%).' }
    ]
  },
  {
    q: 'Probabilidade pré-teste de 40% e um achado com LR+ = 5. Pela regra de bolso de McGee (LR 2/5/10 ≈ +15/+30/+45 pontos), a probabilidade pós-teste fica perto de...',
    options: [
      { t: '200% (40% × 5).', fb: 'Probabilidade não passa de 100%. O LR multiplica as odds, não a probabilidade.' },
      { t: '70% (40% + 30 pontos).', ok: true, fb: 'Isso. A conta exata dá ≈ 77% (odds 0,67 × 5 = 3,33 → 3,33 ÷ 4,33). A regra de bolso erra alguns pontos, mas vale entre 10% e 90% de pré-teste.' },
      { t: '45%, porque LR 5 é um achado fraco.', fb: 'LR 5 já é um achado de peso moderado: soma cerca de 30 pontos nessa faixa de pré-teste.' },
      { t: '95%: LR > 1 confirma o diagnóstico.', fb: 'LR > 1 aumenta a probabilidade, mas não a leva a 100%. Só LRs muito altos, partindo de pré-testes razoáveis, chegam perto disso.' }
    ]
  },
  {
    q: 'A expansão torácica assimétrica tem LR+ ≈ 44 para pneumonia e ótima concordância entre médicos (κ = 0,85). Num paciente com probabilidade pré-teste de 0,1%, o sinal positivo leva a probabilidade para cerca de...',
    options: [
      { t: '≈ 4%.', ok: true, fb: 'Isso. Odds 1 : 999 × 44 ≈ 0,044 → ≈ 4,2%. Um LR enorme partindo de quase zero ainda dá uma probabilidade baixa. A regra de bolso de McGee não vale abaixo de 10%.' },
      { t: '≈ 44%.', fb: 'Isso seria somar ou multiplicar a probabilidade diretamente. O LR multiplica as odds: 0,001 × 44 ≈ 0,044 → ≈ 4%.' },
      { t: '≈ 99%, porque LR+ > 10 confirma.', fb: 'LR > 10 "muda muito", mas o ponto de partida importa. De 0,1%, muito vira ≈ 4%.' },
      { t: 'Continua 0,1%: com pré-teste tão baixo, nenhum sinal muda nada.', fb: 'Muda, sim: de 0,1% para ≈ 4%, cerca de 40 vezes mais. Só não chega perto de confirmar.' }
    ]
  },
  {
    q: 'A ausculta de B4 teve κ = 0,05 entre examinadores (Lok et al., 1998). O que isso significa?',
    options: [
      { t: 'Que só 5% dos médicos concordaram.', fb: 'Kappa não é uma porcentagem de médicos. Mede a concordância que sobra depois de descontar a que aconteceria por sorte.' },
      { t: 'Que a sensibilidade da B4 é de 5%.', fb: 'Kappa mede reprodutibilidade entre examinadores, não sensibilidade.' },
      { t: 'Que a concordância foi pouco melhor que o acaso, então o sinal nem é reprodutível.', ok: true, fb: 'Isso. Antes de discutir LR, um sinal precisa ser visto do mesmo jeito por médicos diferentes. Com κ ≈ 0, um "positivo" diz mais sobre o examinador do que sobre o paciente.' },
      { t: 'Que a concordância é boa, porque o kappa é positivo.', fb: 'Positivo, mas quase zero. Na escala mais usada (Landis & Koch), valores até 0,20 indicam concordância apenas leve.' }
    ]
  }
];

const QUIZ_GALERIA = [
  {
    q: 'Paciente com suspeita de pancreatite grave e SEM equimose periumbilical ou em flancos (sinais de Cullen e Grey Turner ausentes; Se ≈ 1%). O que concluir?',
    options: [
      { t: 'A pancreatite grave está praticamente excluída.', fb: 'Com sensibilidade de ~1%, 99 de cada 100 doentes também não têm o sinal. A ausência não exclui nada.' },
      { t: 'A ausência quase não muda a probabilidade (LR− ≈ 0,99).', ok: true, fb: 'Isso. LR− = (1 − 0,01) ÷ Sp ≈ 0,99. Um sinal raríssimo pode pesar quando aparece, mas sua ausência não informa.' },
      { t: 'A probabilidade cai pela metade.', fb: 'Para cair pela metade seria preciso LR− ≈ 0,5, o que exigiria uma sensibilidade muito maior.' },
      { t: 'Depende só da especificidade, que é altíssima.', fb: 'A especificidade alta ajuda quando o sinal está PRESENTE. Para a ausência, o que manda é a sensibilidade baixa.' }
    ]
  },
  {
    q: 'O Sinal de Murphy teve LR+ 2,8 com IC 95% de 0,8 a 8,6 (Trowbridge et al., 2003). O que o intervalo incluir 1 quer dizer?',
    options: [
      { t: 'Que o sinal comprovadamente não muda nada (LR = 1).', fb: 'Incluir 1 não prova que o LR é 1. Os dados são compatíveis com "nada", com "pouco" e com "moderado". É incerteza, não prova de inutilidade.' },
      { t: 'Que o LR verdadeiro é exatamente 2,8.', fb: '2,8 é a melhor estimativa, mas o intervalo mostra que o valor real pode ser bem diferente.' },
      { t: 'Que os dados são compatíveis tanto com um sinal sem efeito quanto com um sinal moderadamente útil.', ok: true, fb: 'Isso. Com pré-teste de 15%, o pós-teste pode ficar entre ~12% e ~60%, uma faixa larga demais para decidir sem exame de imagem. Os autores concluem que nenhum achado isolado basta.' },
      { t: 'Que intervalos largos indicam um sinal forte.', fb: 'É o contrário: intervalo largo significa estimativa imprecisa, em geral por poucos pacientes nos estudos.' }
    ]
  },
  {
    q: 'O Sinal de Homans (Se 33%, Sp 79%) é NEGATIVO num paciente com suspeita de trombose venosa profunda. O que fazer com essa informação?',
    options: [
      { t: 'Descartar TVP, já que o sinal clássico não apareceu.', fb: 'Dois em cada três pacientes com TVP também não têm o sinal (Se 33%). LR− ≈ 0,85: quase não muda.' },
      { t: 'Considerar que a probabilidade quase não mudou e seguir a avaliação validada.', ok: true, fb: 'Isso. LR− = 0,67 ÷ 0,79 ≈ 0,85. A decisão deve vir da probabilidade clínica estruturada e de exames, não do Homans.' },
      { t: 'Repetir a manobra até ficar positiva.', fb: 'Repetir a manobra não muda as propriedades do sinal.' },
      { t: 'Aumentar a suspeita, porque Sp 79% é alta.', fb: 'Um sinal negativo não aumenta a probabilidade. E Sp 79% significa que ~1 em cada 5 pessoas sem TVP tem o sinal.' }
    ]
  },
  {
    q: 'Na revisão de D’Arcy & McGee (JAMA 2000) sobre túnel do carpo, qual achado distinguiu melhor quem tinha a doença na eletroneuromiografia?',
    options: [
      { t: 'Sinal de Tinel.', fb: 'A revisão classificou Tinel como de pouco ou nenhum valor diagnóstico.' },
      { t: 'Sinal de Phalen.', fb: 'Phalen também ficou entre os achados de pouco ou nenhum valor.' },
      { t: 'Tinel e Phalen juntos, que confirmam o diagnóstico.', fb: 'Juntar dois achados fracos (e correlacionados) não cria um achado forte.' },
      { t: 'Hipoalgesia no território do nervo mediano (LR ≈ 3,1).', ok: true, fb: 'Isso: LR 3,1 (IC 95% 2,0–5,1). Mesmo assim é um efeito moderado, e os autores lembram que a própria eletroneuromiografia é um padrão-ouro imperfeito.' }
    ]
  },
  {
    q: 'Alguns cartões da galeria dizem que a especificidade é uma "suposição didática" e que não há intervalo de confiança disponível. Como usar esses números?',
    options: [
      { t: 'Como valores exatos para decidir sobre pacientes reais.', fb: 'Não. Eles foram escolhidos para ilustrar a conta quando o estudo não mediu aquele número.' },
      { t: 'Para ilustrar o raciocínio, não para decisões clínicas.', ok: true, fb: 'Isso. O site separa o que foi medido do que foi suposto, e diz quando não há intervalo. Ver a lacuna faz parte de ler evidência.' },
      { t: 'Ignorar o cartão inteiro, porque sem IC nada vale.', fb: 'A falta de um número não anula o resto. A sensibilidade medida, por exemplo, continua informativa.' },
      { t: 'Considerar o valor verdadeiro, porque "didático" quer dizer "simplificado mas certo".', fb: 'Aqui "suposição didática" quer dizer que o número não vem de um estudo: foi escolhido para a conta ficar plausível.' }
    ]
  }
];

const QUIZ_CASOS = [
  {
    q: 'Num check-up, a prevalência de Lúpus é ≈ 0,05%. O FAN (Se 96%, Sp 86%) vem positivo. Qual a probabilidade aproximada de Lúpus?',
    options: [
      { t: '96%, a sensibilidade do exame.', fb: 'Essa é P(positivo | Lúpus). A pergunta é a reversa: P(Lúpus | positivo).' },
      { t: '86%, a especificidade.', fb: 'A especificidade fala de quem não tem a doença e não responde à pergunta.' },
      { t: '≈ 0,3%.', ok: true, fb: 'Isso. Em 100.000 pessoas: ~48 positivos verdadeiros e ~14.000 falsos-positivos. Por isso pedir FAN sem suspeita clínica é um problema de diagnostic stewardship.' },
      { t: '≈ 14%.', fb: '14% é a taxa de falsos-positivos entre quem NÃO tem Lúpus, não a chance de ter Lúpus com o exame positivo.' }
    ]
  },
  {
    q: 'Em Lachs et al. (1992), a fita urinária teve sensibilidade de 56% nos pacientes de baixa suspeita clínica e de 92% nos de alta suspeita. O que isso ensina?',
    options: [
      { t: 'Que o estudo errou, porque a sensibilidade de um exame é sempre a mesma.', fb: 'Não é. Se e Sp podem variar conforme a gravidade e o tipo de paciente.' },
      { t: 'Que Se e Sp dependem do espectro de pacientes (efeito de espectro).', ok: true, fb: 'Isso. Doentes com quadro mais florido são mais fáceis de detectar. Antes de usar um número de estudo, pergunte se os pacientes eram parecidos com o seu.' },
      { t: 'Que a fita deve ser usada só em quem tem baixa suspeita.', fb: 'Lá a sensibilidade é menor. E em quem não tem sintomas o problema é outro: bacteriúria assintomática, que não deve ser tratada.' },
      { t: 'Que basta trocar a fita por outra marca.', fb: 'O fenômeno não é da marca: acontece com muitos exames quando a população muda.' }
    ]
  },
  {
    q: 'Paciente sem sintomas urinários tem urocultura positiva. Pelo caso da Seção 4, qual a lição principal?',
    options: [
      { t: 'O exame deu um falso-positivo e deve ser repetido.', fb: 'Em geral a bactéria está mesmo lá: é bacteriúria assintomática real. O resultado não é falso; o que falta é a indicação para pedir.' },
      { t: 'Deve-se tratar, porque a cultura é o padrão-ouro.', fb: 'Na maioria das situações, bacteriúria assintomática não deve ser tratada. Tratar expõe a efeitos adversos e resistência sem benefício.' },
      { t: 'A urocultura é um exame ruim.', fb: 'O exame mede bem o que se propõe a medir. O problema está na pergunta clínica.' },
      { t: 'O problema foi pedir o exame sem indicação clínica (diagnostic stewardship).', ok: true, fb: 'Isso. No estudo de Vaughn et al. (2023), o uso de antibiótico por bacteriúria assintomática caiu sobretudo porque se pediram menos uroculturas desnecessárias.' }
    ]
  },
  {
    q: 'Derrame pericárdico com probabilidade de tamponamento estimada em 30%. O pulso paradoxal é ≤ 10 mmHg (LR = 0,03; Roy et al., 2007). Qual a nova probabilidade?',
    options: [
      { t: '0%: tamponamento excluído.', fb: 'Probabilidades raramente chegam a zero. Cai muito, mas ainda sobra ≈ 1%.' },
      { t: '≈ 27% (30% − 3 pontos).', fb: 'O LR não se subtrai da probabilidade. Ele multiplica as odds: 0,43 × 0,03 ≈ 0,013.' },
      { t: '≈ 1,3%.', ok: true, fb: 'Isso. Odds 30 : 70 ≈ 0,43 × 0,03 ≈ 0,013 → ≈ 1,3%. Mas o IC do LR é largo (0,01–0,24) e vem de um único estudo. Com LR 0,24, o resultado seria ≈ 9%.' },
      { t: '≈ 3%, porque LR 0,03 significa 3%.', fb: 'O LR não é uma probabilidade. Ele multiplica as odds.' }
    ]
  },
  {
    q: 'A probabilidade ficou ACIMA do limiar de teste e ABAIXO do limiar de tratamento (Pauker & Kassirer, 1980). O que o modelo sugere?',
    options: [
      { t: 'Tratar já.', fb: 'Abaixo do limiar de tratamento, tratar sem mais informação ainda não é a escolha com melhor balanço esperado de riscos e benefícios.' },
      { t: 'Não fazer nada.', fb: 'Isso vale abaixo do limiar de teste. Aqui a dúvida ainda justifica investigar.' },
      { t: 'Pedir mais testes: a informação ainda pode mudar a decisão.', ok: true, fb: 'Isso. Entre os dois limiares, um teste pode empurrar a probabilidade para um dos lados. Os limiares de cada doença dependem dos riscos e benefícios do teste e do tratamento.' },
      { t: 'Repetir o mesmo exame até ele sair positivo.', fb: 'Repetir até dar o resultado desejado é viés de confirmação, não um teste novo.' }
    ]
  }
];

const T2_PRESETS = {
  cao: { prev: 2, se: 90, sp: 95, ctx: 'dog' },
  suspeitos: { prev: 30, se: 90, sp: 95, ctx: 'dog' },
  fan: { prev: 30, se: 96, sp: 86, ctx: 'med' } // FAN 1:160 ≈ Se 96% / Sp 86% (Leuchten 2018)
};
const STORY_COUNTS_ALL = { tp: 18, fn: 2, fp: 49, tn: 931 };
const STORY_COUNTS_SUSPECTS = { tp: 270, fn: 30, fp: 35, tn: 665 };
const CH_PREVS = [1, 2, 5, 10, 20, 30, 50];
const CH_SES = [70, 80, 90, 95, 99];
const CH_SPS = [80, 90, 95, 99];

// Allow `require()` from the Node test suite; ignored by the browser.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    CLINICAL_SIGNS_DB, CLINICAL_CASES_DB, ELITE_SIGNS, QUIZ_BASIC, QUIZ_ADVANCED, T2_PRESETS,
    STORY_COUNTS_ALL, STORY_COUNTS_SUSPECTS, CH_PREVS, CH_SES, CH_SPS, SIGN_CI, GLOSSARY,
    QUIZ_MITO, QUIZ_GALERIA, QUIZ_CASOS
  };
}
