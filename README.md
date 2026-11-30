# Christmas City

A frontend-only React and Three.js city experience. The site does not require a backend or database.

## Run locally

From this `client` directory:

```sh
npm install
npm run dev
```

## Build for publishing

```sh
npm run build
```

Vite writes the static website to `dist/`. For Vercel, open a terminal in this `client` directory and run:

```sh
npx vercel --prod
```

Sign in when prompted and confirm the project settings. Vercel detects Vite; if it asks, use `npm run build` as the build command and `dist` as the output directory. Alternatively, publish `dist/` with Netlify or Cloudflare Pages using those same build settings.

To check the production build locally, run `npm run preview` after building.
