<div align="center">

# BLOOM CREATIVES

### Building Brands. Creating Impact.

An independent creative studio creating distinctive brand identities, visual campaigns and digital experiences.

[Website](https://bloomcreatives.pages.dev/) · [Repository](https://github.com/chenitha-co/bloomcreatives) · [Report an issue](https://github.com/chenitha-co/bloomcreatives/issues)

![Status](https://img.shields.io/badge/status-in%20development-8c63ff)
![Framework](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-enabled-3178C6?logo=typescript)
![License](https://img.shields.io/badge/license-proprietary-lightgrey)

</div>

---

## About

**Bloom Creatives** is a creative studio based in Sri Lanka, working with brands and ideas worldwide. This repository contains the Bloom Creatives website source code.

The application uses the Next.js App Router with TypeScript and React. Motion is handled through GSAP, ScrollTrigger, Framer Motion and Lenis, while respecting the visitor's reduced-motion accessibility preference. The website includes home, about, contact, feedback, gallery, pricing, services and store routes. Existing artwork and media are maintained in the repository's assets directory.

## Technology

- **Next.js** — application framework and routing
- **React** — user interface
- **TypeScript** — typed application code
- **Tailwind CSS / Sass** — styling
- **GSAP + ScrollTrigger** — timeline-based and scroll-linked animation
- **Framer Motion** — React component and interface transitions
- **Lenis** — smooth scrolling, synchronized with GSAP ScrollTrigger
- **Three.js** — 3D experiences
- **Supabase** — backend integration
- **Lucide React** — interface icons
- **OpenNext for Cloudflare** — Cloudflare Workers adapter
- **Wrangler** — Cloudflare development and deployment CLI

## Getting started

### Requirements

- Node.js 22 or later
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/chenitha-co/bloomcreatives.git
cd bloom-creatives
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Add the values for the services you configure. Never commit real credentials, access tokens, or private keys. The Supabase variables are optional for tasks that do not use Supabase.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a standard Next.js production build |
| `npm run start` | Run the production Next.js server |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Check TypeScript without emitting files |
| `npm run cf:build` | Build the application for Cloudflare Workers using OpenNext |
| `npm run cf:preview` | Build and preview the Cloudflare Worker locally |
| `npm run cf:deploy` | Build and deploy the Worker using Wrangler |
| `npm run cf:typegen` | Generate Wrangler environment types |

## Cloudflare deployment

This project uses **OpenNext for Cloudflare** and deploys as a **Cloudflare Worker**, not as a static Pages/Jekyll site.

1. In Cloudflare, open **Workers & Pages**.
2. Create a Worker and connect this GitHub repository using the Workers Builds flow.
3. Use the `main` branch for production.
4. Set the build command to `npm run cf:build`.
5. Set the deploy command to `npx opennextjs-cloudflare deploy`.
6. Set the root directory to the repository root.
7. Configure the required production environment variables in the Worker settings.
8. Confirm that the Worker has the required bindings and assets configuration from `wrangler.jsonc`.

For a local deployment, authenticate Wrangler first, configure the production environment variables, then run:

```bash
npm run cf:deploy
```

See the [OpenNext Cloudflare guide](https://opennext.js.org/cloudflare) and [Cloudflare Workers Builds documentation](https://developers.cloudflare.com/workers/ci-cd/builds/).

## Repository structure

```text
bloom-creatives/
├── assets/                  # Existing project artwork and media
├── public/                  # Public files served by Next.js
├── src/
│   ├── app/                 # App Router pages and global styles
│   ├── components/          # Shared UI components
│   └── lib/                 # Shared utilities and integrations
├── scripts/                 # Asset preparation scripts
├── .github/workflows/       # CI quality checks
├── AGENTS.md                # Instructions for AI coding agents
├── next.config.ts
├── open-next.config.ts
├── wrangler.jsonc
├── package.json
└── tsconfig.json
```

The repository may contain additional route and component folders. Keep existing assets and files unless a change has been explicitly requested and its impact has been checked.

## Design direction

Preserve the existing Bloom Creatives visual identity and the exact established design treatments. Do not change the palette, typography, layouts, animations, content, or artwork as part of unrelated maintenance work. See [AGENTS.md](AGENTS.md) for the mandatory project rules.

## Environment variables

See [`.env.example`](.env.example). Never commit real credentials. Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser; do not put secrets in them.


## Admin and email setup

See [docs/ADMIN-EMAIL-SETUP.md](docs/ADMIN-EMAIL-SETUP.md) for administrator provisioning, private dashboard access, and email notification setup.

## Contributing

This is a proprietary project. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting suggestions or changes. A GitHub fork does not grant permission to reuse Bloom Creatives' code, brand identity, artwork or assets outside the permissions stated in [LICENSE.md](LICENSE.md).

## Security

Please do not publish credentials or vulnerabilities in public issues. Read [SECURITY.md](SECURITY.md) for responsible reporting guidance.

## Credits

Created and maintained for **Bloom Creatives**.

## License and usage

The project is proprietary and all rights are reserved unless written permission is granted. See [LICENSE.md](LICENSE.md) for the terms. Third-party dependencies remain subject to their own licenses.
