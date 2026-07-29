# Personal Portfolio

A modern personal portfolio built with **React**, **React Bits**, and **Tailwind CSS**.

## Features

- Animated hero with [React Bits](https://reactbits.dev) components (Aurora, BlurText, ShinyText, StarBorder)
- Scroll-triggered fade animations (FadeContent)
- Interactive project cards with spotlight effect (SpotlightCard)
- Fully responsive dark theme
- Easy customization via a single data file

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customize Your Portfolio

Edit `src/data/portfolio.ts` to update:

- Your name, title, tagline, and contact info
- About section text and highlights
- Projects and skills
- Social links

## React Bits Components Used

| Component | Section |
|-----------|---------|
| Aurora | Hero background |
| BlurText | Hero heading animation |
| ShinyText | Title and email shimmer |
| StarBorder | CTA buttons |
| FadeContent | Scroll reveal animations |
| SpotlightCard | Project cards |

Add more components from [reactbits.dev](https://reactbits.dev):

```bash
npx shadcn@latest add @react-bits/ComponentName-TS-TW
```

## Build

```bash
npm run build
npm run preview
```
