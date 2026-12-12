# theme-next-pelagic

A pnpm monorepo for **@nack/theme-next-pelagic** — a packable Next.js theme library featuring a Sakai-inspired responsive layout shell, Tailwind CSS v4 OKLCH design tokens, and shadcn/ui components — alongside a full Next.js 16 showcase application (`@nack/showcase`).

## Features

- **Sakai-Inspired Layout Shell**: Ready-to-use `Layout`, `AppTopbar`, `AppSidebar`, `AppMenu`, `AppMenuitem`, `AppFooter`, and `AppConfig` components with responsive desktop/mobile navigation.
- **Built-in Theme Configurator**: Switch between **6 OKLCH color presets** (`pelagic`, `teal`, `indigo`, `emerald`, `amber`, `rose`), **Light / Dark mode**, **UI scale** (`12px`–`16px`), and **Menu mode** (`static` / `overlay`) at runtime.
- **26 shadcn/ui Components**: Accessible components built on Radix UI and styled with Tailwind CSS v4, plus Sonner (`Toaster` / `toast`) and the `cn` utility.
- **Packable Library**: Built with `tsup` as dual ESM/CJS bundles with TypeScript declarations (`.d.ts`) and a standalone Tailwind CSS v4 stylesheet (`@nack/theme-next-pelagic/styles.css`).
- **Docker-Ready Showcase**: Includes a multi-stage `Dockerfile` for Next.js standalone production deployment.

## Monorepo Structure

```text
theme-next-pelagic/
├── apps/
│   └── showcase/              # @nack/showcase — Next.js 16 demo & component showcase
│       ├── app/
│       │   ├── (main)/        # Main layout pages (dashboard, uikit, blocks, pages, docs)
│       │   └── (full-page)/   # Full-page layouts (landing, auth, not-found)
│       ├── next.config.ts
│       └── package.json
├── packages/
│   └── theme/                 # @nack/theme-next-pelagic — Reusable theme package
│       ├── src/
│       │   ├── components/ui/ # shadcn/ui components
│       │   ├── layout/        # Layout shell, contexts, and theme configurator
│       │   ├── lib/           # Utilities (cn)
│       │   ├── styles/        # theme.css (Tailwind CSS v4 tokens & presets)
│       │   ├── types/         # TypeScript definitions
│       │   └── index.ts       # Public package entrypoint
│       ├── README.md          # Package usage & API documentation
│       ├── tsup.config.ts
│       └── package.json
├── Dockerfile                 # Multi-stage pnpm + Next.js standalone image
├── package.json               # Root monorepo scripts
└── pnpm-workspace.yaml        # pnpm workspace configuration
```

## Prerequisites

- **Node.js** `>= 20.0.0` (Docker image uses `node:24-alpine`)
- **pnpm** `>= 10.0.0` (workspace uses `pnpm@11.10.0`)

## Getting Started

1. **Install dependencies**:

    ```bash
    pnpm install
    ```

2. **Start development server** (builds `@nack/theme-next-pelagic` and launches `@nack/showcase`):

    ```bash
    pnpm dev
    ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Tip:** When actively editing the theme package, run `pnpm dev:theme` (watch mode) and `pnpm dev:showcase` in separate terminals.

## Available Scripts

| Script                | Description                                                                    |
| --------------------- | ------------------------------------------------------------------------------ |
| `pnpm dev`            | Build `@nack/theme-next-pelagic` and start `@nack/showcase` in dev mode        |
| `pnpm dev:theme`      | Watch and rebuild `@nack/theme-next-pelagic` with `tsup --watch`               |
| `pnpm dev:showcase`   | Start `@nack/showcase` Next.js development server                              |
| `pnpm build`          | Build both `@nack/theme-next-pelagic` and `@nack/showcase`                     |
| `pnpm build:theme`    | Build `@nack/theme-next-pelagic` (`dist/` ESM, CJS, `.d.ts`, and `styles.css`) |
| `pnpm build:showcase` | Build `@nack/showcase` for production                                          |
| `pnpm pack:theme`     | Build and pack `@nack/theme-next-pelagic` into a `.tgz` tarball                |
| `pnpm start`          | Start the production `@nack/showcase` server                                   |
| `pnpm lint`           | Run lint / typecheck across all workspace packages                             |
| `pnpm format`         | Format source files in `apps/` and `packages/` with Prettier                   |

## Using `@nack/theme-next-pelagic`

For complete installation instructions, Next.js App Router setup, Tailwind CSS v4 configuration, `Layout` / `LayoutContext` API, theming tokens, and component references, see:

- **[packages/theme/README.md](./packages/theme/README.md)**

### Packing for External Projects

To generate an installable tarball for another Next.js project:

```bash
pnpm pack:theme
```

This outputs `nack-theme-next-pelagic-1.0.0.tgz`, which can be installed in any target Next.js project:

```bash
pnpm add ./nack-theme-next-pelagic-1.0.0.tgz
```

## Docker Deployment

The root `Dockerfile` builds `@nack/theme-next-pelagic` and packages `@nack/showcase` as a Next.js standalone production server on port `3000`:

```bash
docker build -t theme-next-pelagic .
docker run -p 3000:3000 theme-next-pelagic
```

## Tech Stack

- **Framework**: Next.js 16 (App Router, standalone output) & React 19
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) with OKLCH CSS variables
- **UI Primitives**: Radix UI (`radix-ui`), `class-variance-authority`, `clsx`, `tailwind-merge`
- **Icons & Notifications**: `lucide-react`, `sonner`
- **Build & Tooling**: TypeScript 5.8, `tsup`, Prettier, ESLint, pnpm workspaces
