# ApexTools AI

ApexTools AI is a zero-budget, modular micro-SaaS starter for launching AI-powered utilities fast with a polished UI, SEO foundation, and monetization-ready architecture.

## What is included

- a landing experience with tool discovery, pricing, and FAQ sections
- a dashboard with local auth-style persistence and usage history
- multiple launch-ready tools such as a resume analyzer, cover-letter writer, JSON formatter, password generator, QR generator, and markdown converter
- SEO assets such as robots.txt and sitemap.xml
- architecture and launch documentation for future scaling

## Free-first stack

- Frontend: React + TypeScript + Vite
- Routing: React Router
- Hosting: Vercel, Netlify, or GitHub Pages
- Auth prototype: local storage for fast launch, with a clear path to Supabase Auth
- Database: Supabase-ready architecture for future premium features

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## GitHub auto-deploy

The project includes a GitHub Actions workflow that publishes the Vite build to GitHub Pages whenever changes are pushed to the main branch.

1. Create a GitHub repository for this project.
2. Push the local repo to GitHub.
3. In the repository settings, enable GitHub Pages with the GitHub Actions source.
4. The site will deploy automatically on future pushes.

## Suggested next steps

1. Replace local storage persistence with Supabase Auth + Postgres.
2. Add real AI providers behind a pluggable service layer.
3. Deploy to Vercel or Netlify and add a custom domain.
