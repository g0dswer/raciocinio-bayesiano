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
    se: 2.0,
    sp: 98.0,
    citation: 'Nakao et al., Am J Emerg Med 2014 (n=230; 47 com meningite)',
    historicalMyth: 'Descrito em 1909 como sinal clássico de irritação meníngea; muitos estudantes acreditam que sua especificidade de 98% "confirma" meningite.',
    evidenceReality: 'Em 230 adultos lúcidos puncionados no pronto-socorro, o sinal apareceu em ~2% de quem tinha meningite e em ~2% de quem não tinha (Se 2% + Sp 98% = 100%, então LR+ ≈ LR− ≈ 1,0). Mas 2% de 47 doentes é cerca de 1 paciente: o IC 95% da sensibilidade vai de ~0,4% a ~11%, e o do LR+ de ~0,1 a ~8,5. A conclusão honesta é que não há evidência de que o sinal ajude e que, com certeza, sua ausência não exclui meningite.',
    cognitiveBias: 'Ilusão da especificidade isolada: ignorar que a proporção de positivos entre os doentes (2%) é a mesma que entre quem não tem a doença (2%).'
  },
  {
    id: 'rigidez_nuca',
    name: 'Rigidez de Nuca Isolada (Coorte de Emergência)',
    condition: 'Meningite (Pleocitose no LCR)',
    category: 'useless',
    categoryLabel: 'Não Ajudou Nesta Coorte (IC inclui 1)',
    defaultPretest: 20.0,
    se: 13.0,
    sp: 80.0,
    citation: 'Nakao et al., Am J Emerg Med 2014 (n=230; 47 com meningite)',
    historicalMyth: 'Considerada quase obrigatória antes de cogitar punção lombar na emergência.',
    evidenceReality: 'Na coorte de Nakao et al. (2014): Se 13% e Sp 80% (soma 93%), ou seja, LR+ ≈ 0,65 e LR− ≈ 1,09. Atenção: 13% são ~6 de 47 pacientes, e o IC 95% do LR+ vai de ~0,3 a ~1,4, incluindo o 1. Isso NÃO prova que o sinal "diminui" a chance de meningite; mostra que, nessa população (adultos lúcidos no PS), ele não ajudou. Em quadros graves de meningite bacteriana o sinal é mais frequente (efeito de espectro).',
    cognitiveBias: 'Viés de disponibilidade: lembrar apenas dos casos graves e tardios com opistótono.'
  },
  {
    id: 'kernig',
    name: 'Sinal de Kernig (Meningite em Adultos)',
    condition: 'Meningite (Pleocitose no LCR)',
    category: 'useless',
    categoryLabel: 'Sensibilidade Muito Baixa (~2%)',
    defaultPretest: 20.0,
    se: 2.0,
    sp: 97.0,
    citation: 'Nakao et al., Am J Emerg Med 2014 (n=230; 47 com meningite)',
    historicalMyth: 'Descrito por Kernig no fim do século XIX; memorizado obrigatoriamente em todas as provas práticas de semiologia neurológica.',
    evidenceReality: 'No estudo prospectivo de Nakao et al. (2014): Se 2% (~1 de 47 pacientes) e Sp 97%, ou seja, LR+ ≈ 0,67 e LR− ≈ 1,01, com intervalos de confiança muito largos. O ponto mais importante é que quase todos os pacientes com meningite NÃO tinham o sinal: sua ausência não reduz a suspeita.',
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
    caveat: '⚠️ Multiplicar LRs em sequência só é válido se os achados forem independentes entre si. Brudzinski, Kernig e jolt medem a mesma coisa (irritação meníngea), então essa multiplicação é uma simplificação. Aqui o efeito é desprezível porque todos os LRs estão perto de 1, mas com sinais mais fortes o erro pode ser grande. Além disso, os LRs vêm de estimativas com intervalos de confiança largos (~1 paciente em 47 com Brudzinski/Kernig).',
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
        detail: 'Se = 2%, Sp = 98% → LR− = (1 − 0,02) / 0,98 = 1,00',
        lr: 1.00,
        explanation: 'Impacto praticamente nulo (20% → 20%). Como o sinal só apareceu em ~2% dos pacientes com meningite, sua ausência não reduz o risco.'
      },
      {
        id: 'step_kernig_neg',
        name: '2. Sinal de Kernig AUSENTE (−)',
        detail: 'Se = 2%, Sp = 97% → LR− = 0,98 / 0,97 ≈ 1,01',
        lr: 1.01,
        explanation: 'A probabilidade permanece em ~20%. Descartar meningite porque "Brudzinski e Kernig são negativos" é um erro induzido pela semiologia romantizada.'
      },
      {
        id: 'step_jolt_neg',
        name: '3. Jolt Accentuation of Headache AUSENTE (−)',
        detail: 'Se = 21%, Sp = 82% → LR− = 0,79 / 0,82 ≈ 0,96',
        lr: 0.963,
        explanation: 'Mesmo com a manobra de jolt negativa, a probabilidade continua em ~19,5%, muito acima de um limiar razoável para realizar a punção lombar.'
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
    STORY_COUNTS_ALL, STORY_COUNTS_SUSPECTS, CH_PREVS, CH_SES, CH_SPS
  };
}
