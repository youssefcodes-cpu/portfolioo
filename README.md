# Y&A DEVSTUDIO portfolio

Vite, React 19, TypeScript, Tailwind CSS, GSAP. Static site, no backend and no environment variables.

## Local setup
Requires Node.js 24 (see `.nvmrc`).

    npm install
    npm run dev        # http://localhost:5173

## Checks

    npm run typecheck
    npm run lint
    npm run build      # type-check + build into dist/
    npm run preview

## Deploy on Cloudflare Pages
- Git: build command `npm run build`, output directory `dist`, variable `NODE_VERSION=24`.
- Or direct upload: `npm run build`, then `npx wrangler pages deploy dist`.

Keep `404.html` and do not add a `/* /index.html 200` redirect: real 404 responses depend on it.

## SEO files
After changing page content, update the dates in `public/sitemap.xml` and check `public/llms.txt`.

## Editing content
- Projects: `src/data/projects.ts` (keep the "Demo" label on non-client work)
- Services and navigation: `src/data/`
- Email and WhatsApp: `src/data/site.ts` (the email also appears in `index.html`)
- Styles: `src/styles/index.css`
