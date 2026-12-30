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
| `js/i18n.js` | Troca de idioma (português ⇄ inglês). O português é o original; as regras estão no começo do arquivo. |
| `js/en.js` | Tradução: cada texto em português → texto em inglês. Só é baixado quando o leitor escolhe inglês. |
| `tests/i18n.test.js` | Verifica se todo texto do site tem tradução e se ela mantém os números, símbolos e marcações. |
| `tests/collect-texts.js` | Usado pelo teste acima: lista todos os textos do site. |
| `tests/bayes.test.js` | Testes automáticos da matemática e da consistência dos dados. |

Chart.js e Lucide vêm de CDN com versão fixa e verificação de integridade (SRI).

## Comandos (precisa de Node.js 18+)

```bash
npm install          # só na primeira vez
npm test             # roda os testes da matemática e da tradução
npm run build:css    # recompila css/tailwind.css; rode depois de mudar classes no HTML ou no JS
```

Para ver o site localmente, basta abrir `index.html` no navegador.

## Idiomas

O botão no topo alterna entre português e inglês. O link com `?lang=en` abre direto em inglês:
https://g0dswer.github.io/raciocinio-bayesiano/?lang=en

Ao mudar ou criar um texto em português, atualize também a entrada correspondente em `js/en.js` (a chave é o próprio texto em português). Se faltar, `npm test` mostra qual é. Em `js/app.js`, todo texto mostrado ao leitor passa por `t('…')`.
