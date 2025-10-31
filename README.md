# Portfólio Lucila Manso

Portfólio profissional desenvolvido em React para apresentar trabalhos e experiência em Marketing, CRM & Estratégia de Relacionamento.

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool moderna e rápida
- **Tailwind CSS** - Framework CSS utility-first para estilização
- **PostCSS** - Processamento de CSS com Autoprefixer

## 📦 Instalação

1. Instale as dependências:
```bash
npm install
```

**Nota:** O projeto usa Tailwind CSS. As classes customizadas são definidas usando `@layer components` no arquivo `src/styles.css`, combinando a flexibilidade do Tailwind com componentes reutilizáveis.

2. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

3. Para build de produção:
```bash
npm run build
```

4. Para preview do build:
```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
portfolio-lucila/
├── src/
│   ├── components/      # Componentes React
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Results.jsx
│   │   ├── Skills.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── hooks/          # Custom hooks
│   │   ├── useReveal.js
│   │   └── useCounter.js
│   ├── App.jsx         # Componente principal
│   ├── main.jsx        # Ponto de entrada
│   └── styles.css      # Estilos Tailwind CSS
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js  # Configuração do Tailwind
├── postcss.config.js   # Configuração do PostCSS
└── README.md
```

## ✨ Funcionalidades

- ✨ Animações suaves com Intersection Observer
- 📊 Contadores animados para métricas
- 🎠 Carrossel de depoimentos com auto-play
- 📱 Design totalmente responsivo
- 🎨 Paleta de cores profissional (azul, violeta, off-white)
- 💫 Microinterações e efeitos hover
- ♿ Acessibilidade (aria-labels, navegação por teclado)

## 🎨 Paleta de Cores (Tailwind)

As cores estão configuradas no `tailwind.config.js` e podem ser usadas como classes utilitárias:

- **Azul Profundo**: `text-blue` / `bg-blue` - `#273c75`
- **Violeta**: `text-violet` / `bg-violet` - `#9c88ff`
- **Off-white**: `bg-offwhite` - `#f5f6fa`
- **Ink**: `text-ink` - `#0f1222`
- **Muted**: `text-muted` - `#6b6f86`

**Exemplo de uso:**
```jsx
<div className="bg-blue text-white">Texto azul</div>
<div className="text-violet">Texto violeta</div>
```

## 📝 Licença

Este projeto foi desenvolvido para fins profissionais.

