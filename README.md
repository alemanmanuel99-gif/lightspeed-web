# Lightspeed — Web Studio Website

Website for **Lightspeed**, my freelance web studio that builds websites for local businesses in Guadalajara, Mexico.

**Live demo:** https://alemanmanuel99-gif.github.io/lightspeed-web/

## Features

- Hero section with a clear call to action
- Services, work process and "About us" sections
- Portfolio with real client work (Veterinaria Jardines)
- Client testimonials
- Contact section and a floating WhatsApp button
- Responsive layout for mobile, tablet and desktop

## Tech stack

- React 19 + TypeScript
- Vite
- CSS with BEM naming and CSS variables, one stylesheet per component
- ESLint
- Deployed with GitHub Pages (`gh-pages`)

## Project structure

```
src/
├── components/   # Header, Hero, About, Services, Process, Portfolio, Testimonials, Contact, Footer, WhatsAppButton
├── styles/       # Global CSS variables
├── App.tsx
└── main.tsx
```

## Run locally

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # type-check and build for production
npm run deploy   # build and publish to GitHub Pages
```

## Author

**Juan Manuel Alemán** — Frontend Web Developer
[Portfolio](https://alemanmanuel99-gif.github.io/web_project_portfolio_es/) · [LinkedIn](https://www.linkedin.com/in/juan-manuel-aleman-mu%C3%B1oz-b981a3283/)
