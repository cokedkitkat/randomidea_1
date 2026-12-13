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
- Hero: one lone black ball, then soft coloured balls and glass shapes rush in. Move the mouse to push them, click to scatter.
- Sections slide over each other as rounded sheets
- Companions list: hover a name and a preview card follows your cursor
- Chat bubbles, chess and Tic Tac Toe previews
- Menu, sound toggle (a soft generated drone, off until you press it)
- Closing call to action and a ball-pit footer you can shove with your cursor

Built with Next.js 15, React Three Fiber, Rapier physics, GSAP and Tailwind 4.
Respects "reduce motion" and falls back to static balls if 3D isn't available.

Edit companions and the app link in `app/lib/companions.ts`.
