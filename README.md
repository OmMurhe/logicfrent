# LogicBridge React

React 18 + TypeScript + Vite + Tailwind CSS v4 frontend for the LogicBridge public website and Admin Portal.

## Requirements and commands

Node.js 22.12+ and npm.

```powershell
npm install
npm run dev      # local development (/api proxied to https://localhost:7296)
npx tsc --noEmit # TypeScript check
npm test         # render smoke tests, including asset path and 404 checks
npm run build    # production build into dist
npm run preview  # preview the production build
```

Deploy the contents of `dist`. The host must serve `/api/*` from the LogicBridge backend on the same origin (or configure CORS on the API for a separate origin) and fall back to `index.html` for non-API client routes. `public/robots.txt` disallows `/admin/`, and `public/sitemap.xml` lists public pages only.

## Structure

- `src/routes/AppRoutes.tsx` — public routes, Admin Portal route, and public 404 catch-all.
- `src/layouts/MainLayout.tsx` — shared public navigation/footer.
- `src/pages/` — Home, Services, ServiceDetail, Careers, Contact, NotFoundPage.
- `src/admin/` — Admin Portal: auth context, API client with silent refresh, routes, dashboard, enquiries/applications with detail drawers, audit logs, storage maintenance, profile, password recovery, and shared UI components.
- `src/hooks/usePageMeta.ts` + `src/constants/seo.ts` — per-route title, description, canonical URL, and robots directives (admin and 404 are `noindex`).
- `src/styles.css` — Tailwind v4 import plus the shared design tokens/components, including `prefers-reduced-motion` handling.
- `public/assets/` — logos and page imagery.

`/admin/*` uses the same JWT access/refresh session pattern as the backend. Production never hardcodes credentials; initial admin credentials are supplied to the API through environment configuration.
