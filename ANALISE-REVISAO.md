# Revisão crítica do site "Nada é Patognomônico" (index.html)

Revisão feita em 07/12/2026 sobre o commit `832f923`. Escopo: (1) bugs de código, (2) erros de matemática, (3) informações científicas erradas ou sem fonte, (4) melhorias didáticas para iniciantes.

**Como foi verificado**
- Li o `index.html` inteiro (2.707 linhas).
- Recalculei toda a aritmética num script Python.
- Reproduzi os bugs num navegador real (Playwright/Chromium). Nenhum erro apareceu no console.
- Conferi as fontes no PubMed (resumos) e na web.

**Limites da verificação**
- Para a maioria dos artigos li **apenas o resumo**, não o texto completo.
- Alguns números citados no site aparecem só no texto completo ou em livros (McGee, Harrison). Esses ficam marcados como **não verificados**, em vez de "errados".

Legenda: 🔴 erro que ensina algo errado · 🟠 bug ou imprecisão relevante · 🟡 detalhe/polimento · ❓ não consegui verificar

---

## Status das correções (aplicadas no `index.html` em 07/12/2026)

Testado num navegador real (Playwright/Chromium). Os testes cobrem simulador, presets, casos, grade, nomograma, galeria e aula guiada, e não há erros de JavaScript no console. O único aviso é o do Tailwind Play CDN (ver pendências).

**Corrigido**
- **Fatos:**
  - F1: Kappa B3 = 0,18, B4 = 0,05. Também removi as citações de Iversen e Harrison, que não pude verificar.
  - F3/F4: o Caso 4 agora usa LR+ 2,55 / LR− 0,56 no cenário de baixa suspeita e **LR+ 1,59 / LR− 0,19** no de alta, com os grupos descritos corretamente.
  - F5: o Caso 4 agora diz que o padrão-ouro é bacteriúria (cultura) e não infecção clínica.
  - F6: Vaughn 2023, 29,1% → 17,1%.
  - F8: as especificidades de Beck ganharam o aviso "suposição didática". O Caso 3 agora usa o **pulso paradoxal (LR+ 3,3; LR− 0,03, Roy 2007)** no lugar do LR 1,9 sem fonte.
  - F9: Stolz descrito corretamente.
  - F10: Cullen recebeu Sp 99,9% (ilustrativa) e um novo rótulo: "a ausência não exclui".
  - F11: o alvo da expansão torácica passou a ser pneumonia, com nota sobre o espectro.
  - F7, F12: a origem dos números está explicada no card.
  - F13: o artigo de opinião não é mais tratado como fonte de dados.
- **Conceitos:**
  - C1/C2: os ICs aparecem nos textos de Brudzinski e da rigidez de nuca, com o aviso "dentro do ruído".
  - C3: "sem a doença" no lugar de "saudáveis".
  - C4: "positivos que são alarme falso" ≠ "taxa de falso-positivo (1 − Sp)".
  - C5: aviso de independência no Caso 2.
  - C6: limiares marcados como ilustrativos (*), mais um quadro "Limites deste modelo".
  - C8: nota sobre LR infinito no card Elite.
- **Bugs:**
  - B1: slider de pré-teste em escala logarítmica (0,01%–99,5%), Se/Sp com passo 0,1, e mexer num slider não altera os outros.
  - B2/B3: presets de McGee com Se/Sp corretos e botões sincronizados.
  - B4: a armadilha é classificada pelo LR.
  - B5/B6: a população se ajusta até haver ≥ 20 verdadeiro-positivos. A conta exibida usa as contagens mostradas, e a grade mostra 100 pessoas com o resultado escolhido, com falsos em formato quadrado (não depende só da cor).
  - B7: 14 sinais.
  - B8: Fagan de 0,01% a 99,9%, etiqueta do pós-teste negativo, e eixo de LR rotulado só nas potências de 10 (para os números não se sobreporem).
  - B9: formato pt-BR.
  - B10: curva com eixo linear e ponto atual marcado.
- **Outros:**
  - Removidos os resíduos de "notebook" e o modal de GitHub Pages.
  - Lista de referências com DOI.
  - Aula guiada manual por padrão (20/35/60 s no modo automático), respeitando `prefers-reduced-motion`.
  - Glossário em português simples antes do Módulo A.

**Parte didática (segunda rodada, 07/12/2026)**
- **Nova aba "0. Comece Aqui"**, que passou a ser a página inicial, sem medicina:
  - **História do cão farejador** em 7 passos (uma ideia por tela), com grade de 1.000 ícones. O aluno precisa **chutar antes de ver** a resposta (27%). No final, a mesma história em outro grupo (89%) e só então os nomes técnicos.
  - **Tabela 2×2 interativa** ligada à grade: clicar numa caixa ou num total acende essas pessoas e mostra a conta com o denominador explícito (Se, Sp, VPP, VPN). Tem cenários prontos (cão, cão com suspeitos, FAN com suspeita de Lúpus).
  - **Desafio relâmpago**: cenários aleatórios, chute antes de ver, placar de erro médio, e alternância entre formato "pessoas" e "porcentagens" para o aluno comparar.
  - O **glossário** foi para esta aba.
  - **Exercícios com correção**: 4 básicos aqui e 5 sobre odds, LR, kappa e independência na Seção 2. Cada alternativa errada explica o erro, e a resposta certa só aparece quando o aluno a encontra.
  - Quadro "Por que esta seção é feita assim?", com as evidências e os limites delas.
- **Abas com ARIA** (`role="tablist"`, `tab`, `tabpanel`, `aria-selected`). Nos novos componentes: `aria-pressed`, `aria-live`, e grades de ícones com `role="img"` e descrição. Os grupos se distinguem também pela forma (círculo cheio, círculo vazado, quadrado), não só pela cor.
- **Evidências pedagógicas** conferidas no PubMed (resumos):
  - McDowell & Jacobs 2017 (meta-análise, [doi:10.1037/bul0000126](https://doi.org/10.1037/bul0000126)).
  - Weber et al. 2018, que resume o efeito como ≈ 24% vs. ≈ 4% de acerto ([doi:10.3389/fpsyg.2018.01833](https://doi.org/10.3389/fpsyg.2018.01833)).
  - Hoffrage et al. 2000 ([doi:10.1126/science.290.5500.2261](https://doi.org/10.1126/science.290.5500.2261)).
  - Galesic et al. 2009 (grades de ícones, [doi:10.1037/a0014474](https://doi.org/10.1037/a0014474)).
  - Richland et al. 2009 (efeito do pré-teste, [doi:10.1037/a0016496](https://doi.org/10.1037/a0016496)).
  - Roediger & Karpicke 2006 (efeito de testagem, [doi:10.1111/j.1467-9280.2006.01693.x](https://doi.org/10.1111/j.1467-9280.2006.01693.x)).
  - Ressalva: são estudos de laboratório com materiais diferentes. O benefício neste site é uma expectativa razoável, não algo medido.

**Terceira rodada (técnica e acessibilidade, 07/12/2026)**
- **Código separado em arquivos:** `css/app.css`, `css/tailwind.css` (compilado), `js/data.js`, `js/bayes.js` (funções puras) e `js/app.js`. O site continua sem etapa de build no GitHub Pages.
- **Testes automáticos** (`npm test`, 13 testes com `node:test`):
  - LRs, odds e pós-teste, com valores calculados à mão.
  - Os números citados na página (27%, 89%, 74,6%, 54,1%, 70,4%, 22,2%…).
  - Contagens inteiras e somas das tabelas.
  - Colinearidade do nomograma de Fagan.
  - Consistência dos dados: LRs dos casos iguais aos derivados de Se/Sp, uma resposta certa por questão.
  - Conferido que os testes pegam erros: com a fórmula do LR− sabotada, 2 testes falham.
- **Tailwind compilado (v3.4.17)** no lugar do Play CDN:
  - Todas as 405 classes usadas pelo site em execução, em vários estados, têm regra no CSS compilado.
  - As capturas de tela das 6 abas ficaram idênticas pixel a pixel à versão anterior, exceto um gráfico animado e um cenário sorteado, que variam até entre duas cargas da versão antiga.
  - A ordem `app.css` → `tailwind.css` reproduz a cascata do Play CDN. Na ordem inversa, a borda azul do banner sumia.
- **SRI** em Chart.js e Lucide:
  - Os hashes conferem com os pacotes oficiais do npm.
  - Troquei `chart.umd.min.js` (gerado pelo jsDelivr, que avisa para não usar SRI nesse tipo de arquivo) por `chart.umd.js` (arquivo real do pacote).
  - Controle negativo: com um hash adulterado, o navegador bloqueia o script.
- **Seção 2 em passos:**
  - Modo "Passo a passo" (padrão): parâmetros fixos à esquerda e uma visualização por vez (Impacto, Fagan, Pessoas, Curva).
  - Modo "Ver tudo": o layout antigo. A escolha fica salva no navegador.
  - A aula guiada mostra os painéis de que precisa.
- **Acessibilidade:**
  - Abas navegáveis por teclado (←/→/Home/End, *roving tabindex*).
  - Auditoria com axe-core 4.10 nas 6 abas e em 15 estados de interação, em desktop e celular: **0 violações**.
  - Para chegar lá: contraste (`slate-500` → `slate-400`, razão 4,18 → ~7; botão "Modo Clínico" 4,46 → `indigo-600`), rótulos nos sliders da armadilha, `h1` em cada aba, hierarquia de títulos corrigida e texto mínimo de 11px.
- **Tom (item 11 da seção 4):** "A Prova Definitiva", "Inútil (Ruído)", "mais inútil é o sinal" e "Quase Inútil" trocados por linguagem calibrada.

**Itens da seção 4 (didática): situação**
- Feitos (todos os 11):
  - 1: Seção 0.
  - 2: Tabela 2×2.
  - 3: Chute antes de ver.
  - 4: Glossário com 14 termos (um único em `js/data.js`). Pelo site, a primeira ocorrência de cada termo por aba tem sublinhado pontilhado e mostra a definição curta ao passar o mouse, tocar ou chegar pelo teclado; Esc fecha (ver rodada 7).
  - 5: Uma ideia por tela, na Seção 0 e na Seção 2.
  - 6: Barras de IC 95% nos cartões da galeria, só onde há fonte verificada ou denominador conhecido; nos demais, o cartão diz que não há IC e por quê (ver rodada 7).
  - 7: Terminologia.
  - 8: Aula guiada manual.
  - 9: 24 exercícios com correção por alternativa: 4 na Seção 0, 5 nas Seções 1, 2, 3 e 4.
  - 10: Limites do modelo, num quadro do simulador.
  - 11: Tom.

### Rodada 7: itens 4, 6 e 9 da seção 4

- **Barras de IC (item 6).** Fontes conferidas nos resumos do PubMed:
  - Nakao et al., 2014 ([doi:10.1016/j.ajem.2013.09.012](https://doi.org/10.1016/j.ajem.2013.09.012)): primeiro reconstruí as contagens a partir dos percentuais do resumo. Depois, com o PDF completo enviado pelo usuário, troquei-as pelas **contagens exatas da Tabela 2**. Os sinais foram anotados em 229 pacientes, com 47 com pleocitose e 182 sem; a reconstrução tinha usado 183. As contagens são: Brudzinski 1/47 e 4/182; Kernig 1/47 e 5/182; rigidez de nuca 6/47 e 37/182. Com elas, os LR+ da Tabela 3 se reproduzem (0,8 / 1,0 / 0,6; há teste automático). O IC de Wilson é calculado no site. O *jolt* não entrou na galeria porque foi avaliado só nos 197 com cefaleia (9/43 e 28/154); no Caso 2, o LR− passou a 0,966.
    - **Problema no artigo:** os IC de sensibilidade da Tabela 3 só se reproduzem com o n total (229/230) no lugar do número de doentes (47 ou 43). Exemplos: Kernig 2% (0–4), rigidez 13% (8–17), cefaleia 91% (88–95), *jolt* 21% (15–27). Com o denominador correto, eles ficam com cerca do dobro da largura (Wald: 2% [−2 a 6], 13% [3–22], 91% [84–99], 21% [9–33]). A exceção é a suspeita do médico, 44% (31–59), que usa os 47. Isso é uma inferência feita reproduzindo as contas; o artigo não descreve o método.
    - **Resumo × tabela:** o resumo diz que Kernig, Brudzinski e rigidez de nuca têm "moderate positive … predictive value", mas, para pleocitose, a Tabela 3 mostra LR+ 0,8, 1,0 e 0,6. Os LR+ maiores (2,9 e 3,6) são para pleocitose moderada (Tabela 4), com só 15 pacientes. O site segue a tabela.
  - Leuchten et al., 2018 ([doi:10.1002/acr.23292](https://doi.org/10.1002/acr.23292)): FAN 1:160, Se 95,8% (IC 94,1–97,1) e Sp 86,2% (IC 80,4–90,5).
  - Trowbridge et al., 2003 ([doi:10.1001/jama.289.1.80](https://doi.org/10.1001/jama.289.1.80)): Murphy, LR+ 2,8 (IC 0,8–8,6). Barra em escala log, com linha em LR = 1.
  - Roy et al., 2007 ([doi:10.1001/jama.297.16.1810](https://doi.org/10.1001/jama.297.16.1810)): o resumo não traz IC para hipotensão nem para bulhas abafadas, então os cartões da tríade de Beck dizem "não disponível". O IC do pulso paradoxal (LR 3,3 [1,8–6,3]; 0,03 [0,01–0,24]) já estava no caso da Seção 4.
  - Outros 6 sinais: sem IC, cada um com o motivo (valor ilustrativo, suposição didática, fonte não verificada ou denominadores desconhecidos).
  - Testes: o intervalo de Wilson confere com valores de tabela (1/47 → 0,38–11,1%; 0/10 → 0–27,8%). As contagens reconstruídas arredondam de volta aos percentuais dos cartões. Os IC reportados contêm a estimativa usada.
- **Explicações dos termos (item 4).**
  - Implementação: botão acessível com `aria-describedby` e um único `role="tooltip"`. Atende a WCAG 1.4.13: o texto continua visível ao mover o mouse para cima da caixa, Esc fecha e um toque fixa a caixa aberta.
  - Os termos não são marcados dentro de botões, links, rótulos, títulos ou números.
  - Depois que cartões e exercícios são redesenhados, o texto é anotado de novo, só na aba que mudou.
- **Exercícios (item 9).** 5 questões nas Seções 1, 3 e 4. Os números usados (77%, 4,2%, 0,99, 12–60%, 0,85, 0,34%, 1,3%, 9%) têm teste automático. A hipoalgesia do mediano (LR 3,1, IC 2,0–5,1) foi conferida no resumo de D'Arcy & McGee, 2000 ([doi:10.1001/jama.283.23.3110](https://doi.org/10.1001/jama.283.23.3110)).
- **Bug antigo corrigido.** No celular, o selo de categoria dos cartões da galeria vazava da tela (largura da página 465 px em tela de 390). Ele já existia antes desta rodada; agora o cabeçalho do cartão quebra linha.
- **Verificação.**
  - 17 testes automáticos passam.
  - Regressões das rodadas anteriores sem erros no console.
  - axe-core sem violações nas 6 abas (desktop e celular) e com exercícios respondidos errado e a caixa de explicação aberta.
  - Teclado, toque e Esc testados no Chromium com Playwright.
  - Não testado em leitor de tela real.

**Ainda pendente**
- Medir se a Seção 0 de fato ajuda, por exemplo comparando acertos nos exercícios antes e depois com alguns alunos.
- O axe-core detecta só parte dos problemas de acessibilidade. Um teste com leitor de tela real (NVDA ou VoiceOver) ainda não foi feito.
- **Ainda não verificados ❓:**
  - Especificidade do sinal de Murphy.
  - Citação de Rovsing (marcada no site como não verificada).
  - Números de Wright 2016 (Cullen).
  - Números internos de Gonzaga.
  - Especificidades de Lachs (78%/42%).

---

## 1. Erros factuais confirmados nas fontes

| # | Onde | O que o site diz | O que a fonte diz | Gravidade |
|---|------|------------------|-------------------|-----------|
| F1 | Seção 3 (caixa Kappa), Seção 5, card "Sinais de Elite", banco de dados `refluxo_abdominojugular` | Kappa **B3 = 0,05** e **B4 = 0,18** | Lok et al. 1998: **S4 κ = 0,05** (IC 0,01–0,09) e **S3 κ = 0,18** (IC 0,13–0,24). Os valores estão **trocados**. O estudo teve 46 pacientes e 8 observadores. | 🔴 |
| F2 | Seção 3 | "Lok et al., Chest 1998; **Iversen et al., Am Heart J 2006**" | Não encontrei o Iversen 2006 para conferir ❓. Além disso, a revisão da CCJM 2017 (citando McGee) relata para S3 um κ entre **−0,17 e 0,84**, uma faixa enorme. Logo, "κ = 0,05 para B3" não é um número estável da literatura. | 🟠 |
| F3 | Caso 4 + Seção 5 (Leeflang) | Lachs 1992: "prevalência de 7% vs. 50%", e o Cenário B fala em "Prevalência 50%" | Os grupos de Lachs foram definidos pela **probabilidade pré-teste estimada pelo clínico: ≤ 50% (n = 259) vs. > 50% (n = 107)**. Não são as prevalências "7% e 50%". | 🟠 |
| F4 | Caso 4, Cenário B (pré-teste 50%) | Aplica o **mesmo LR+ = 2,55** do grupo de baixa suspeita | O próprio caso diz que no grupo de alta suspeita Se = 92% e Sp = 42%, o que dá **LR+ ≈ 1,59** e LR− ≈ 0,19. O caso que pretende ensinar o *efeito de espectro* ignora o efeito de espectro: mostra ~72% quando o certo seria ~61%. | 🔴 |
| F5 | Caso 4 | "probabilidade de **infecção clínica real** ~5%" | Em Lachs, o padrão-ouro é a **urocultura > 10⁵ UFC/mL**, ou seja, **bacteriúria**, e não infecção clínica. Na bacteriúria assintomática, a cultura positiva *é verdadeira* e mesmo assim não deve ser tratada. Esse é justamente o ponto da *diagnostic stewardship*, e o site o confunde com "falso-positivo". | 🔴 conceitual |
| F6 | Seção 5 (Vaughn & Morgan) | Intervenções "reduziram **quase 100%** do tratamento antibiótico inadequado... em 46 hospitais" | O estudo dos 46 hospitais é **Vaughn et al., JAMA Intern Med 2023**, não o editorial de 2024. Ali, o uso de antibiótico relacionado à bacteriúria assintomática caiu de **29,1% → 17,1%**. A queda se associou à redução de culturas desnecessárias, enquanto a % de pacientes com bacteriúria assintomática que recebiam antibiótico ficou estável (82% → 76%). "Quase 100% de redução" está **errado**. O texto do Caso 4 ("quase 100% *da redução* veio de evitar a coleta") é mais defensável, mas ❓ não está no resumo. | 🔴 |
| F7 | Card Murphy | Se 65%, **Sp 77%** | No resumo de Trowbridge 2003 só constam **LR+ 2,8 (IC 0,8–8,6)** ✓ e a conclusão de que o IC inclui 1 ✓. Pela minha memória (❓ não verificado no texto completo), a Sp combinada era ~87%. Nesse caso, 77% teria sido calculado de trás para frente para "bater" com LR 2,8. Observação: LRs combinados numa meta-análise normalmente **não** equivalem a Se/(1−Sp) dos valores combinados. | 🟠 |
| F8 | Tríade de Beck (`beck_hipotensao`, `beck_bulhas`, Caso 3) | Sp 85% e Sp 82%; LR combinado 0,85; LR da estase jugular 1,9 | Roy et al. 2007 dá apenas **sensibilidades** (hipotensão 26%, bulhas abafadas 28%, PVJ 76%). **As especificidades e os LRs 0,85 e 1,9 não têm fonte.** Mesmo com os números do próprio site, o LR− combinado (supondo independência) seria ≈ 0,76, e não 0,85. | 🔴 dado sem fonte |
| F9 | Stolz 2017 | "Tríade completa: sensibilidade 0% [IC 0–19%] **em 153 pacientes**" | 153 é o número de pacientes **com derrame**. O IC 0–19,4% se refere ao subgrupo com **tamponamento**, bem menor. É estudo **retrospectivo de prontuário**: "achado não registrado" ≠ "achado ausente", o que é um viés importante. | 🟡 |
| F10 | Cullen/Grey Turner | Se 1%, **Sp 99%**, o que dá LR = 1,0, classificado como "inútil" | A Sp de 99% não tem fonte (inventada). Equimose periumbilical é raríssima em quem não tem hemorragia retroperitoneal, então a Sp real provavelmente é > 99,9% e o **LR+ pode ser alto**. O problema verdadeiro desses sinais é a **sensibilidade baixíssima** (não servem para *excluir*), e não LR+ = 1. **O site tira uma conclusão errada de um número inventado.** Os números de Wright 2016 (6.063 ectópicas, 0,77%/0,96%) ❓ não foram verificados. | 🔴 |
| F11 | Expansão torácica assimétrica | Pré-teste de 0,1% em "assintomático"; "Pneumonia / **Derrame Pleural**" | LR+ 44,1 ✓ e κ 0,85 ✓ (CCJM 2017, citando McGee). Mas o LR vem de Diehr 1984: **1.819 pacientes ambulatoriais com tosse aguda** (prevalência 2,6%), e o alvo era **pneumonia**, não derrame. Aplicar a pessoas assintomáticas é extrapolação (viés de espectro), e "pneumonia em assintomático com expansão assimétrica" é um cenário clinicamente estranho. Um exemplo melhor seria a própria prevalência de 2,6% (→ ~54%) contra um cenário de alta suspeita. | 🟠 |
| F12 | Refluxo abdominojugular | Se 72%, Sp 91% | A CCJM traz só LR+ 8,0, LR− 0,3 e κ 0,92 (para IC avaliada pela pressão diastólica final do VE) ✓. Se/Sp não aparecem; foram escolhidas para bater com os LRs. A citação "Harrison 22ª ed." ❓ não foi verificada. | 🟡 |
| F13 | "Romanticised semiology" | Tratado como fonte de "dados extraídos" | O artigo existe ✓ (doi:10.1136/bmjebm-2025-113664), mas tem **2 páginas** (BMJ EBM 31(6):425–426). É texto de opinião/comentário, não revisão sistemática. Ele não deve ser a fonte primária de números; cite Nakao, Roy etc. diretamente. | 🟡 nível de evidência |

**O que confere com a fonte ✓**
- **Nakao 2014:** 230 pacientes, 47 (20%) com pleocitose, 2 prontos-socorros. Brudzinski 2%/98%, Kernig 2%/97%, rigidez de nuca 13%/80%, *jolt* 21%/82%.
- **Leuchten 2018:** FAN 1:160 com Se 95,8% e Sp 86,2%.
- **D'Arcy & McGee 2000:** Phalen/Tinel "pouco ou nenhum valor"; hipoalgesia LR 3,1.
- **Homans:** Se ≈ 1/3 e 21% em quem não tem TVP (PMC5485383, carta de 2017). Atenção: é uma *carta*, não uma revisão. O nome correto é **Homans** (John Homans), não "Homan".
- **McGee 2002:** regra 15/30/45 ✓.
- **Gonzaga et al.:** o artigo existe ✓; não verifiquei os números internos ❓.

---

## 2. Problemas estatísticos/conceituais (ensinam algo enganoso)

- 🔴 **C1. Estimativas pontuais tratadas como exatas.** "LR = 1,00 exatamente" para Brudzinski se baseia em **~1 paciente de 47** (2%). O IC95% da sensibilidade vai de ~0,05% a ~11%. O correto é dizer "**não há evidência** de que o sinal ajude", e não "utilidade zero comprovada".
- 🔴 **C2. "Efeito paradoxal" da rigidez de nuca.** Com 13% de 47 (≈ 6 pacientes), LR+ = 0,65 está **dentro do ruído amostral**. Dizer que "a presença do sinal *reduz* a probabilidade" é interpretar ruído como sinal, justamente o tipo de erro que o site critica. Nas coortes de meningite bacteriana, a rigidez de nuca costuma ter LR+ > 1.
- 🔴 **C3. "Saudáveis" no lugar de "sem a doença".** Aparece em vários pontos: "ocorre em 2% dos doentes e em 2% dos **saudáveis**", "Especificidade (**Saudáveis** sem o sinal)". No estudo de Nakao, o grupo sem meningite é formado por **pacientes doentes** de outras coisas, que foram puncionados. É um erro clássico de iniciante, e o site o reforça.
- 🔴 **C4. "Taxa de falso-positivo" com dois significados.** No simulador, "Taxa de Falso-Positivo = 2%" é **1 − Sp**. Na mesma tela, "Chance de Falso-Positivo: 80%" e, no card Elite, "Taxa de Falso-Positivo 95,77%" são **1 − VPP** (proporção de positivos que são falsos). Para iniciantes, isso é muito confuso. Sugestão: "% dos positivos que são alarme falso".
- 🟠 **C5. LRs multiplicados em sequência pressupõem independência condicional.** Brudzinski, Kernig, *jolt* e rigidez de nuca medem a mesma coisa (irritação meníngea), então multiplicar os LRs é inválido. O Caso 2 faz isso sem aviso.
- 🟠 **C6. Limiares fixos "Exame ~15% / Tratamento ~80%"** no termômetro do simulador, e limiares por caso (5/60, 10/75…) **sem fonte**. Pauker & Kassirer (1980) mostram que os limiares dependem de custo/risco **de cada doença e teste**. Na meningite bacteriana, por exemplo, o limiar para antibiótico empírico é muito baixo. Diga explicitamente que os valores são ilustrativos.
- 🟡 **C7. "Dedutivo/indutivo" para P(T+|D+) vs P(D+|T+).** O termo vem do artigo de Gonzaga. A sensibilidade, porém, também é uma estimativa empírica (indutiva). "Probabilidade direta vs. reversa" (ou "do doente para o teste" vs. "do teste para o doente") é mais preciso.
- 🟡 **C8. "Nada é patognomônico" vs. "Sinais de elite".** Um sinal com Sp = 100% (LR+ = ∞) leva a 100% de pós-teste *qualquer* que seja o pré-teste. O argumento "LR alto não vence pré-teste baixo" vale para LR **finito**. Vale uma frase explicando isso, senão o aluno esperto encontra a contradição.

---

## 3. Bugs de código (reproduzidos no navegador)

| # | Bug | Reprodução | Correção sugerida |
|---|-----|------------|-------------------|
| 🔴 B1 | Os sliders do simulador não representam os valores dos presets. Pré-teste: `min=0.5 step=0.5`. Se/Sp: `max=99.5 step=0.5`. Ao mexer em **qualquer** slider, os valores escondidos são sobrescritos. | Preset "Expansão torácica" → LR+ 43,0. Ao tocar no slider de pré-teste: **LR+ vira 9,0**, pré-teste 0,1% → 0,5%, Se 4,3 → 4,5, Sp 99,9 → 99,5. FAN em rastreio (0,05%) vira 0,5% em silêncio. | Usar escala logarítmica no slider de pré-teste (ou um campo numérico), `step=0.1`, `min=0.01`, e Sp até 99,9. Em `onSimSliderChange`, ler apenas o slider que mudou. |
| 🔴 B2 | Os presets de McGee **LR = 0,1** e **LR = 0,2** usam Se/Sp errados. | `(10, 90)` dá LR+ = LR− = **1,00**. `(20, 89)` dá LR+ 1,82 / LR− 0,90. | Por exemplo, LR− 0,1: Se 91 / Sp 90. LR− 0,2: Se 82 / Sp 90. Ou deixar o usuário digitar o LR diretamente. |
| 🟠 B3 | `applyMcGeePreset` e `openEliteInSimulator` mudam `state.simOutcome` sem atualizar os botões Positivo/Negativo. | Preset LR 0,1: o estado fica "negative", mas o botão verde "Sinal Presente" continua aceso. | Chamar `setSimTestOutcome(...)`. |
| 🟠 B4 | Demonstração "Se + Sp = 100%": a tolerância de ±1 ponto na **soma** rotula LR 0,67 como "Sinal 100% Inútil (LR+ = 1,00)". | `setTrapPreset(2, 97)` (Kernig) mostra o readout 0,67 e o texto "LR+ = 1,00". | Testar `|LR − 1| < 0,1`, e não a soma. |
| 🟠 B5 | O passo a passo de frequências naturais usa contagens arredondadas, mas mostra o VPP exato, e a conta exibida não fecha. | FAN rastreio: "VP 1 / (1 + 140) ≈ **0,34%**" (1/141 = 0,71%). Expansão torácica a 0,1%: VP = **0**, mas o VPP mostrado é 4%. "VPN ≈ 100,00%". | Escolher a população automaticamente (1.000 / 10.000 / 100.000) para que VP ≥ ~5, ou mostrar decimais ("0,48 doente"). |
| 🟠 B6 | Grade de 100 pontos: a regra "mínimo 1 ponto" pode somar mais de 100 e cortar os falsos-negativos; as proporções ficam distorcidas. | Pré-teste muito baixo com Sp baixa. | Usar 1.000 pontos pequenos ou um gráfico de área proporcional (*icon array* de 1.000). |
| 🟡 B7 | Contagem errada de sinais: aba "12 Sinais" e "Todos (12)", mas existem **14**. Passo 7 da aula: "Cullen **present**" (deveria ser "presente"). | — | — |
| 🟡 B8 | O nomograma de Fagan limita a escala a 0,1–99% (o pré-teste de 0,05% é desenhado em 0,1%); não há etiqueta para o pós-teste **negativo**. | — | Escala de 0,01% a 99,9% e etiqueta âmbar para o negativo. |
| 🟡 B9 | Formatação mista: `formatPct` usa ponto ("4.23%"), o HTML inicial usa vírgula ("4,23%"). | — | `toLocaleString('pt-BR')` |
| 🟡 B10 | A curva de Bayes usa eixo de categorias de 5 em 5%, então pré-testes < 5% (o tema central do site!) ficam invisíveis. O ponto atual não é marcado. | — | Eixo linear, mais pontos perto de 0, e destaque do ponto atual. |
| 🟡 B11 | Banner inicial diz "100 pessoas", o modo intuitivo diz "1.000 pessoas". O modo "Clínico" promete IC 95%, Kappa e espectro, mas só troca 2 textos e mostra o viés cognitivo. | — | — |

**Infraestrutura e acessibilidade**
- 🟠 **`cdn.tailwindcss.com` (Play CDN)**: a documentação do Tailwind diz que não é para produção. Também não há SRI nos CDNs.
- 🟠 O modal afirma "arquivo autocontido, sem dependências", o que é **falso**: o site depende de 3 CDNs e não funciona offline.
- 🟠 **Resíduos de geração por IA/NotebookLM** visíveis ao leitor: "estudos do **seu notebook**", "Artigos Base do Notebook", "cenários extraídos dos artigos do seu notebook". Também aparecem no código ("Tool-Grounded Dataset", "Notebook Sources").
- 🟠 O modal "Instruções para GitHub Pages" / "Copiar código HTML" é ferramenta de autor, não de aluno. Além disso, copia o DOM **depois** do JavaScript rodar (ícones já trocados por SVG, estado renderizado), e não o código-fonte. Sugiro remover.
- 🟡 Acessibilidade:
  - Abas sem `role="tab"`/`aria-selected`; botões alternáveis sem `aria-pressed`.
  - Os pontos da grade só diferenciam por cor (difícil para daltônicos vermelho/verde); o SVG não tem `role="img"`.
  - Textos de 10–11px em `slate-500` sobre fundo escuro: provável contraste insuficiente (WCAG AA).
  - `animate-ping` e a aula com avanço automático ignoram `prefers-reduced-motion`.
  - O player da aula é `sticky` e ocupa metade da tela no celular, cobrindo o elemento que ele mesmo destaca.
- 🟡 Referências citadas no texto que não aparecem na lista: Fagan 1975, Binder 2021, Diehr 1984, Leuchten 2018, Lachs 1992, Vaughn 2023, Thomas 2002, Pauker & Kassirer 1980.

---

## 4. Melhorias para ensinar a quem é bem iniciante

O site hoje é feito para **estudante de medicina que já viu Se/Sp**. Logo na primeira tela vêm LR+, κ, odds, Fagan e epônimos. Para um iniciante de verdade, sugiro:

1. **Uma aula "Comece aqui" (Seção 0), sem jargão e sem medicina.** Primeiro uma história concreta com 1.000 pessoas (alarme de incêndio, filtro de spam, teste rápido). Só depois dar nome às coisas. Ordem sugerida: *frequências → tabela 2×2 → sensibilidade/especificidade → VPP/VPN → chance (odds) → LR → Fagan*.
   - Evidência: formatos de frequência natural melhoram o raciocínio bayesiano (meta-análise de McDowell & Jacobs 2017, [doi:10.1037/bul0000126](https://doi.org/10.1037/bul0000126); Binder et al. 2021, já citado no site). O artigo original é Gigerenzer & Hoffrage, *Psychol Rev* 1995;102(4):684–704, [doi:10.1037/0033-295X.102.4.684](https://doi.org/10.1037/0033-295X.102.4.684) (metadados conferidos no Crossref; o texto não foi lido).
2. **Tabela 2×2 interativa, ligada à grade de pontos.** Clicar numa célula acende os pontos correspondentes, e cada célula ganha uma frase em português simples: "de 100 doentes, o teste encontra 96".
3. **"Chute antes de ver".** Antes de revelar o VPP, peça ao aluno uma estimativa num slider e depois mostre a distância entre o chute e o valor real. Isso torna a negligência da taxa-base algo que o aluno *sente*, não só lê.
4. **Um glossário embutido**, com explicação ao passar o mouse ou tocar em cada termo (Se, Sp, VPP, odds, LR, κ, pré-teste). Por exemplo, "**Odds** = chance a favor ÷ chance contra; 20% vira 1 para 4".
5. **Uma ideia por tela.** Hoje a Seção 2 tem 5 painéis simultâneos. Para iniciantes, use passos sequenciais ("próximo") e deixe o laboratório completo como modo avançado.
6. **Mostrar a incerteza de forma visual.** Barra de IC ao lado de cada Se/Sp, e o aviso "2% = 1 paciente em 47". É uma ótima lição de humildade epistêmica, coerente com a tese do site.
7. **Corrigir a terminologia confusa** de C3 e C4 ("sem a doença", "% dos positivos que são alarme falso").
8. **Aula guiada manual por padrão**, avançando com "Próximo". Hoje há 9–22 s para narrações de 60–80 palavras, além de uma seção nova a cada passo. Aceitar `prefers-reduced-motion`.
9. **Exercícios com correção**: 5 a 10 questões curtas por seção, com explicação do erro mais comum em cada resposta errada.
10. **Um aviso fixo de "limites do modelo"**: os LRs dependem da população (espectro), não se multiplicam se forem correlacionados, e os limiares são ilustrativos.
11. **Separar o "tom de manifesto" da evidência.** Frases como "100% Inútil", "Prova Definitiva" e "nem em 0,1%!" são retóricas. Para um público que você quer treinar no ceticismo, convém trocá-las por linguagem calibrada ("os dados disponíveis não mostram benefício").

---

## 5. Prioridade sugerida

1. **Imediato (corrige o que está errado):** F1, F4, F5, F6, F10, F8 (remover os números sem fonte ou marcá-los como "ilustrativos"), C3, C4, B1, B2, B4, B5, B7, e os resíduos de "seu notebook".
2. **Em seguida:** C1, C2, C5, C6, B3, F3, F7, F11, e a lista completa de referências com DOI.
3. **Didática:** Seção 0, tabela 2×2 interativa, "chute antes de ver", glossário, aula manual.
4. **Técnico:** trocar o Play CDN do Tailwind por CSS compilado, separar em `index.html` + `app.js` + `data.js`, criar testes unitários das funções matemáticas (`calcLRPos`, `calcPostTestProbFromLR`…), e ajustes de acessibilidade.

---

## Fontes consultadas (resumos no PubMed / páginas web)

- Nakao JH et al. *Am J Emerg Med* 2014;32(1):24–8. [doi:10.1016/j.ajem.2013.09.012](https://doi.org/10.1016/j.ajem.2013.09.012)
- Lok CE, Morgan CD, Ranganathan N. *Chest* 1998;114(5):1283–8. [doi:10.1378/chest.114.5.1283](https://doi.org/10.1378/chest.114.5.1283)
- Trowbridge RL et al. *JAMA* 2003;289(1):80–6. [doi:10.1001/jama.289.1.80](https://doi.org/10.1001/jama.289.1.80)
- de Alencar JN, da Silva PHB, Borin V. Romanticised semiology. *BMJ Evid Based Med* 31(6):425–426. [doi:10.1136/bmjebm-2025-113664](https://doi.org/10.1136/bmjebm-2025-113664)
- Stolz L et al. *World J Emerg Med* 2017;8(1):29–33. [doi:10.5847/wjem.j.1920-8642.2017.01.005](https://doi.org/10.5847/wjem.j.1920-8642.2017.01.005)
- Vaughn VM, Morgan DJ. *J Hosp Med* 2024;19(7):644–7 (editorial). [doi:10.1002/jhm.13321](https://doi.org/10.1002/jhm.13321)
- Vaughn VM et al. *JAMA Intern Med* 2023;183(9):933–41 (estudo dos 46 hospitais). [doi:10.1001/jamainternmed.2023.2749](https://doi.org/10.1001/jamainternmed.2023.2749)
- Roy CL et al. Does this patient with a pericardial effusion have cardiac tamponade? *JAMA* 2007;297(16):1810–8. [doi:10.1001/jama.297.16.1810](https://doi.org/10.1001/jama.297.16.1810)
- Lachs MS et al. *Ann Intern Med* 1992;117(2):135–40. [doi:10.7326/0003-4819-117-2-135](https://doi.org/10.7326/0003-4819-117-2-135)
- Leuchten N et al. *Arthritis Care Res* 2018;70(3):428–38. [doi:10.1002/acr.23292](https://doi.org/10.1002/acr.23292)
- D'Arcy CA, McGee S. *JAMA* 2000;283(23):3110–7. [doi:10.1001/jama.283.23.3110](https://doi.org/10.1001/jama.283.23.3110)
- Diehr P et al. *J Chronic Dis* 1984;37(3):215–25. [doi:10.1016/0021-9681(84)90149-8](https://doi.org/10.1016/0021-9681(84)90149-8)
- Shellenberger RA et al. Diagnostic value of the physical examination in patients with dyspnea. *Cleve Clin J Med* 2017;84(12):943. https://www.ccjm.org/content/84/12/943
- Ambesh P et al. Homan's sign for deep vein thrombosis: A grain of salt? *Indian Heart J* 2017. https://pmc.ncbi.nlm.nih.gov/articles/PMC5485383
- Gonzaga YBM, Bacchi AD, Souza VBP. When math legitimizes knowledge… https://library.kab.ac.ug/Record/doaj-art-1d91140bcb2747e498872a9e9304330d/Description
