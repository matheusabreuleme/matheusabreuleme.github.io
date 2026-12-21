# Portfólio · Matheus Leme

Site pessoal com meus projetos, publicado em **https://matheusabreuleme.github.io**.

Feito em HTML, CSS e JavaScript puros, sem build, e hospedado no GitHub Pages.
O site está em **português e inglês** (botão PT/EN no topo, ou `?lang=en` no link).

## Estrutura

| Arquivo | O que tem |
|---|---|
| `index.html` | Conteúdo em português: Apresentação, Tech Stack, Projetos e Sobre mim |
| `main.js` | Traduções em inglês (objeto `EN`) e animações de entrada |
| `style.css` | Visual; as cores ficam nas variáveis no topo do arquivo |

## Projetos

| Projeto | Descrição |
|---|---|
| [AI Customer Support](https://github.com/matheusabreuleme/ai-customer-support) | Agente que responde e-mails de suporte com Claude e escala casos sensíveis para um humano. |

## Como adicionar um projeto

1. Coloque um print em `images/`.
2. Em `index.html`, copie o modelo comentado acima de `<div class="rows">` para dentro dela e troque textos e links.
3. Em `main.js`, adicione as versões em inglês das chaves `data-i18n` novas.

## Como traduzir um texto novo

Todo elemento com `data-i18n="chave"` mostra o texto do HTML em português e o texto de `EN["chave"]` em inglês.
Para atributos (como `alt`), use `data-i18n-attr="alt:chave"`.
