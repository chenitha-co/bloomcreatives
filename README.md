<div align="center">

# BLOOM CREATIVES

### Building Brands. Creating Impact.

An independent creative studio creating distinctive brand identities, visual campaigns and digital experiences.

[Website](https://bloom-creatives.pages.dev/) · [Repository](https://github.com/chenitha-co/bloomcreatives) · [Report an issue](https://github.com/chenitha-co/bloomcreatives/issues)

![Status](https://img.shields.io/badge/status-in%20development-8c63ff)
![Framework](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-enabled-3178C6?logo=typescript)
![License](https://img.shields.io/badge/license-proprietary-lightgrey)

</div>

---

## About

**Bloom Creatives** is a creative studio based in Sri Lanka, working with brands and ideas worldwide. This repository contains the source code for the Bloom Creatives website.

The application is built with the Next.js App Router, React and TypeScript. Its motion system combines GSAP, ScrollTrigger, Framer Motion and Lenis for smooth scrolling, scroll-linked effects and interface transitions. Motion preferences are respected for visitors who prefer reduced animation.

## Features

- Responsive website experience for the Bloom Creatives studio.
- Smooth scrolling and scroll-triggered motion effects.
- Component-level transitions and interactive UI animation.
- Brand artwork and media maintained in the project assets.
- Accessibility support for reduced-motion preferences.
- Cloudflare Workers deployment configuration.

## Technology

| Technology | Purpose |
| --- | --- |
| Next.js | Application framework and routing |
| React | User interface |
| TypeScript | Typed application code |
| Tailwind CSS / Sass | Styling |
| GSAP + ScrollTrigger | Timeline and scroll-linked animation |
| Framer Motion | React interface transitions |
| Lenis | Smooth scrolling |
| Three.js | 3D experiences |
| Supabase | Backend integration |
| OpenNext for Cloudflare | Cloudflare Workers adapter |
| Wrangler | Development and deployment CLI |

## Getting started

### Requirements

- Node.js 22 or later
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/chenitha-co/bloomcreatives.git
cd bloomcreatives
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Add credentials only for services you configure. Never commit API keys, access tokens or private credentials. Supabase variables are optional for work that does not use Supabase.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the Next.js application |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |
| `npm run cf:build` | Build for Cloudflare Workers |
| `npm run cf:preview` | Preview the Cloudflare Worker locally |
| `npm run cf:deploy` | Deploy using Wrangler |

## Motion and accessibility

GSAP and ScrollTrigger handle scroll-linked animation, Framer Motion handles React transitions, and Lenis provides smooth scrolling. Keep animation purposeful and performant, and respect the user's `prefers-reduced-motion` setting.

## Deployment

The project is configured for Cloudflare Workers through OpenNext.

1. Connect this GitHub repository in Cloudflare Workers Builds.
2. Select the `main` branch for production.
3. Set the build command to `npm run cf:build`.
4. Set the deploy command to `npx opennextjs-cloudflare deploy`.
5. Configure the required environment variables and bindings.
6. Review `wrangler.jsonc` before deploying.

Documentation: [OpenNext Cloudflare](https://opennext.js.org/cloudflare) · [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/).

## Design direction

Preserve the established BLOOM CREATIVES visual identity. Do not change the existing palette, typography, layouts, animations, content or artwork as part of unrelated maintenance work. Keep the design consistent with the current black, white and grey direction.

## Repository structure

```text
bloomcreatives/
├── assets/                 # Brand artwork and media
├── public/                 # Public files
├── src/
│   ├── app/                # App Router pages and global styles
│   ├── components/         # Shared UI components
│   └── lib/                # Shared utilities and integrations
├── scripts/                # Project scripts
├── .github/workflows/      # CI workflows
├── package.json
├── next.config.ts
├── open-next.config.ts
└── wrangler.jsonc
```

The repository may contain additional folders and files. Preserve existing assets and configuration unless a change is explicitly requested.

## Security

Do not publish credentials, private keys or vulnerability details in public issues. Keep secrets in environment variables and configure them through the deployment platform.

## Credits

Created and maintained for **BLOOM CREATIVES**.

## License

This is a proprietary project. All rights are reserved unless written permission is granted. Third-party dependencies remain subject to their respective licenses.
