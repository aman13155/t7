# Field Notes — Interactive Portfolio

A small, playable island portfolio built with React, TypeScript, Vite, Three.js, React Three Fiber, Rapier, GSAP, Framer Motion, Lenis, and Tailwind CSS.

After the GitHub Pages workflow finishes, the site is available at [https://aman13155.github.io/t7/](https://aman13155.github.io/t7/).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Explore

- Press **W / ↑** to accelerate, **S / ↓** to reverse, **A / ←** and **D / →** to steer, and **Space** to brake.
- Choose **Mouse Drive** in the top bar to steer with pointer position, hold the left mouse button to accelerate, and hold the right button to brake.
- Press **R** or use the reset control to recover the car.
- Drive close to a landmark to discover its story, or choose a destination from the map/list. Press **Esc** to close a story panel.
- On touch screens, press and hold the on-screen arrows and accelerator.

## Make it yours

Edit the island stops, project cards, skills, and experience timeline in `src/portfolio/content.ts`. Project repository and demo URLs are project-specific examples; replace them with your own working links. Update the display name, intro copy, and contact details in `src/ui/Interface.tsx` and `src/ui/PortfolioPanel.tsx`.
