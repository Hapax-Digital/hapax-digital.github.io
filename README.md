# hapax.digital

Marketing site for **Hapax Digital Consulting** — AI and software engineering consulting for the digital humanities and educational technology.

Built with [Astro](https://astro.build/) and deployed to GitHub Pages at [hapax.digital](https://hapax.digital).

## Develop

Requires Node.js 22+.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # builds to ./dist
npm run preview    # preview the production build
```

## Deploy

`main` deploys automatically to GitHub Pages via [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

The custom domain `hapax.digital` is configured via [public/CNAME](public/CNAME). In the GitHub repo settings, under **Pages**, set source to **GitHub Actions** and verify the custom domain.

### DNS

At the registrar for `hapax.digital`, set:

- `A` records for the apex to GitHub Pages IPs: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` for `www` → `hapax-digital.github.io`
