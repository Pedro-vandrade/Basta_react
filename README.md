# Basta — Itália no Copo (React + Vite)

Projeto final individual da disciplina de **Desenvolvimento de Interfaces para Web / Desenvolvimento Web para Dispositivos Móveis** (Análise e Desenvolvimento de Sistemas — UNISENAC), desenvolvido por **Pedro Vargas Andrade**.

## Como rodar o projeto localmente

Pré-requisito: [Node.js](https://nodejs.org/) (v18 ou superior).

```bash
# 1. Entre na pasta do projeto
cd basta-poa-react

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Para gerar a versão de produção (pasta `dist/`):

```bash
npm run build
npm run preview
```

## Estrutura de Pastas

```text
basta-poa-react/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── img/
│       └── logo-basta.png      # Substitua aqui pela versão em alta resolução
└── src/
    ├── main.jsx                # Ponto de entrada com BrowserRouter
    ├── App.jsx                 # Definição das 8 rotas distintas
    ├── styles/
    │   └── global.css          # CSS3 mobile-first (Media Queries, Flexbox/Grid, W3C)
    ├── data/
    │   ├── menuData.js         # Cardápio real de comidas do Basta
    │   ├── drinksData.js       # Carta real de Spritz, autorais, clássicos e mocktails
    │   └── galleryData.js      # 9 imagens com créditos originais
    ├── components/
    │   ├── Header.jsx          # <header> + <nav> com menu hambúrguer mobile
    │   ├── Footer.jsx          # <footer> semântico em 3 colunas
    │   ├── Layout.jsx          # Estrutura base com <main>
    │   ├── WhatsAppButton.jsx  # Botão flutuante de atendimento rápido
    │   └── ScrollToTop.jsx     # Volta ao topo ao trocar de página
    └── pages/                  # 8 páginas distintas com HTML5 semântico
        ├── HomePage.jsx        # /
        ├── CardapioPage.jsx    # /cardapio
        ├── DrinksPage.jsx      # /drinks
        ├── SobrePage.jsx       # /sobre
        ├── GaleriaPage.jsx     # /galeria
        ├── ReservasPage.jsx    # /reservas
        ├── EventosPage.jsx     # /eventos
        └── ContatoPage.jsx     # /contato
```

## Ajustes antes da entrega final

1. **WhatsApp oficial:** substitua o número de exemplo `5551999990000` e `(51) 99999-0000` em `src/data/siteConfig.js`.
2. **Logotipo em alta resolução:** substitua `public/img/logo-basta.png` mantendo o mesmo nome de arquivo.
3. **Validação W3C:**
   - **CSS:** envie `src/styles/global.css` em `https://jigsaw.w3.org/css-validator/`.
   - **HTML:** com o site rodando no navegador, inspecione o HTML renderizado (ou publique no Vercel/Netlify/GitHub Pages) e valide em `https://validator.w3.org/`.
