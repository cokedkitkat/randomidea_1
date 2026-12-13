# NOT ALONE: Orbit

The face of NOT ALONE: an immersive, scroll-driven landing page with 3D physics balls.
Every "chat" and "play" button opens the full app at https://notalone-community.vercel.app

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000

## What's inside

- Loader, custom cursor, smooth scrolling (Lenis)
- Hero: one lone black ball, then coloured balls rush in. Move the mouse to push them, click to scatter.
- Pinned scroll story, then a sideways scroll through the six companions
- Floating chat bubbles, chess and Tic Tac Toe previews, scroll-reactive marquee
- Footer: a ball pit that drops in, and you can shove the balls with your cursor

Built with Next.js 15, React Three Fiber, Rapier physics, GSAP and Tailwind 4.
Respects "reduce motion" and falls back to static balls if 3D isn't available.

Edit companions and the app link in `app/lib/companions.ts`.
