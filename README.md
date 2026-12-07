# Raciocínio Bayesiano
Painel interativo explicando raciocínio bayesiano para fins educativos.

https://g0dswer.github.io/raciocinio-bayesiano/

## Estrutura

| Arquivo | O que tem |
|---|---|
| `index.html` | A página (HTML das 6 abas). |
| `css/app.css` | Estilos próprios do site. |
| `css/tailwind.css` | CSS do Tailwind **já compilado** (versionado: o GitHub Pages publica os arquivos como estão, sem etapa de build). |
| `js/data.js` | Dados: sinais clínicos e seus intervalos de confiança, casos, exercícios das Seções 0–4, glossário e cenários da Seção 0. Cada número tem fonte (ou está marcado como ilustrativo) na Seção 5. |
| `js/bayes.js` | Funções matemáticas puras (LR, odds, pós-teste, contagens, intervalo de Wilson, escalas do nomograma de Fagan), sem acesso à página. |
| `js/app.js` | Interface: renderização, eventos, aula guiada, explicações dos termos do glossário. |
| `tests/bayes.test.js` | Testes automáticos da matemática e da consistência dos dados. |
| `ANALISE-REVISAO.md` | Revisão crítica do conteúdo, com fontes e status das correções. |

Chart.js e Lucide vêm de CDN com versão fixa e verificação de integridade (SRI).

## Comandos (precisa de Node.js 18+)

```bash
npm install          # só na primeira vez
npm test             # roda os testes da matemática
npm run build:css    # recompila css/tailwind.css; rode depois de mudar classes no HTML ou no JS
```

Para ver o site localmente, basta abrir `index.html` no navegador.
