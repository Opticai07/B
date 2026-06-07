# Webforce — Cases (Next.js)

This branch adds an interactive "spiderweb" cases page built with Next.js (TypeScript) to showcase agency work. It's designed to look good on desktop and mobile, with accessible interactions and a small custom force/spring animation.

Run locally

1. Install dependencies

```bash
npm install
```

2. Run dev server on port 6969

```bash
npm run dev
# or: npx next dev -p 6969
```

Open http://localhost:6969/cases

Notes

- The component is lightweight and uses a small custom spring sim (requestAnimationFrame).
- Styling uses CSS modules and CSS variables in styles/.
- To deploy, Vercel is recommended. For a static export you'd need to adjust image handling and use `next export`.
