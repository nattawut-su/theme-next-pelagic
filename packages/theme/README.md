# @nack/theme-next-pelagic

Pelagic Next.js theme package featuring a Sakai-inspired responsive layout shell, Tailwind CSS v4 OKLCH design tokens, and shadcn/ui components.

## Features

- **Layout Shell**: `Layout`, `AppTopbar`, `AppSidebar`, `AppMenu`, `AppMenuitem`, `AppFooter`, and `AppConfig`
- **Runtime Theme Configurator**: 6 built-in OKLCH color presets (`pelagic`, `teal`, `indigo`, `emerald`, `amber`, `rose`), Light/Dark mode, UI scale (`12px`–`16px`), and `static` / `overlay` sidebar modes
- **26 shadcn/ui Components**: Built on Radix UI + Sonner toast + `cn` class-merging helper
- **TypeScript & Dual Bundles**: ESM + CJS outputs with `.d.ts` type declarations and `"use client"` banner

## Requirements

### Peer Dependencies

- `next >= 15.0.0` (App Router; tested with Next.js 16)
- `react >= 19.0.0`
- `react-dom >= 19.0.0`

### Styling Setup

Your host Next.js project should use **Tailwind CSS v4** (`tailwindcss` + `@tailwindcss/postcss`).

## Installation

### From a Local Tarball

Build and pack the theme from the monorepo root:

```bash
pnpm pack:theme
```

Install the generated `.tgz` file in your Next.js project:

```bash
pnpm add ./nack-theme-next-pelagic-1.0.0.tgz
```

### From a pnpm Workspace

```json
{
    "dependencies": {
        "@nack/theme-next-pelagic": "workspace:*"
    }
}
```

### From a Package Registry

```bash
pnpm add @nack/theme-next-pelagic
# or
npm install @nack/theme-next-pelagic
```

## Quick Start (Next.js App Router)

### 1. Configure `next.config.ts`

Add `@nack/theme-next-pelagic` to `transpilePackages`:

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    transpilePackages: ['@nack/theme-next-pelagic']
};

export default nextConfig;
```

### 2. Import Styles & Configure Tailwind CSS v4 (`app/globals.css`)

Import Tailwind CSS, the Pelagic theme stylesheet, and add a `@source` directive so Tailwind v4 scans the utility classes used inside the theme package:

```css
@import 'tailwindcss';
@import '@nack/theme-next-pelagic/styles.css';
@source "../node_modules/@nack/theme-next-pelagic/dist";
```

> **Monorepo note:** If consuming via `workspace:*` inside this monorepo, point `@source` to the package source directory instead (e.g., `@source "../../../packages/theme/src";`).

### 3. Wrap Root Layout with `LayoutProvider` (`app/layout.tsx`)

```tsx
import type { Metadata } from 'next';
import React from 'react';
import { LayoutProvider, Toaster } from '@nack/theme-next-pelagic';
import './globals.css';

export const metadata: Metadata = {
    title: 'My Pelagic App'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <LayoutProvider>
                    {children}
                    <Toaster richColors position="top-right" />
                </LayoutProvider>
            </body>
        </html>
    );
}
```

### 4. Add the Main App Shell (`app/(main)/layout.tsx`)

Define your sidebar navigation using `AppMenuItem[]` and pass it to `<Layout>`:

```tsx
'use client';

import React from 'react';
import { Home, Settings, Users } from 'lucide-react';
import { Layout, type AppMenuItem } from '@nack/theme-next-pelagic';

const menuModel: AppMenuItem[] = [
    {
        label: 'Home',
        items: [{ label: 'Dashboard', icon: <Home className="size-4" />, to: '/' }]
    },
    {
        label: 'Management',
        items: [
            { label: 'Users', icon: <Users className="size-4" />, to: '/users', badge: 'NEW' },
            { label: 'Settings', icon: <Settings className="size-4" />, to: '/settings' }
        ]
    }
];

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <Layout menuModel={menuModel} brandName="MY APP">
            {children}
        </Layout>
    );
}
```

### 5. Optional: Full-Page Layout (Login / Landing)

For pages without the sidebar/topbar shell that still want access to the theme configurator (color scheme, preset, scale), render `<AppConfig simple />`:

```tsx
import React from 'react';
import { AppConfig } from '@nack/theme-next-pelagic';

export default function FullPageLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            {children}
            <AppConfig simple />
        </>
    );
}
```

## Layout & Navigation API

### `<Layout />` Props (`LayoutProps`)

| Prop               | Type            | Default             | Description                                                    |
| ------------------ | --------------- | ------------------- | -------------------------------------------------------------- |
| `children`         | `ReactNode`     | **required**        | Main page content                                              |
| `menuModel`        | `AppMenuItem[]` | Default `Home` menu | Sidebar menu tree rendered by `AppSidebar` / `AppMenu`         |
| `brandName`        | `string`        | `'PELAGIC'`         | Brand text displayed in `AppTopbar` and default `AppFooter`    |
| `brandLogo`        | `ReactNode`     | Built-in `P` badge  | Custom logo element rendered in `AppTopbar`                    |
| `footer`           | `ReactNode`     | `<AppFooter />`     | Custom footer element replacing the default footer             |
| `showConfigButton` | `boolean`       | `true`              | Renders `<AppConfig />` drawer for runtime theme customization |

### `AppMenuItem` Structure

```ts
export interface MenuModel {
    label: string;
    icon?: ReactNode;
    items?: AppMenuItem[];
    to?: string; // Internal Next.js route (<Link>)
    url?: string; // External URL (<a>)
    target?: HTMLAttributeAnchorTarget;
    seperator?: boolean; // Renders a horizontal divider
}

export interface AppMenuItem extends MenuModel {
    badge?: 'UPDATED' | 'NEW' | string;
    badgeClass?: string;
    class?: string;
    preventExact?: boolean;
    visible?: boolean;
    disabled?: boolean;
    replaceUrl?: boolean;
    command?: ({ originalEvent, item }: CommandProps) => void;
}
```

### Controlling Theme State via `LayoutContext`

Use `LayoutContext` in any Client Component to read or update theme settings programmatically:

```tsx
'use client';

import { useContext } from 'react';
import { Button, LayoutContext } from '@nack/theme-next-pelagic';

export function ThemeQuickControls() {
    const { layoutConfig, setLayoutConfig, onMenuToggle } = useContext(LayoutContext);

    const toggleDarkMode = () => {
        setLayoutConfig((prev) => ({
            ...prev,
            colorScheme: prev.colorScheme === 'light' ? 'dark' : 'light'
        }));
    };

    return (
        <div className="flex gap-2">
            <Button variant="outline" onClick={onMenuToggle}>
                Toggle Sidebar
            </Button>
            <Button onClick={toggleDarkMode}>Switch to {layoutConfig.colorScheme === 'dark' ? 'Light' : 'Dark'}</Button>
        </div>
    );
}
```

`LayoutConfig` defaults:

```ts
{
  ripple: false,
  inputStyle: 'outlined',
  menuMode: 'static',     // 'static' | 'overlay'
  colorScheme: 'light',   // 'light' | 'dark'
  theme: 'pelagic',       // 'pelagic' | 'teal' | 'indigo' | 'emerald' | 'amber' | 'rose'
  scale: 14,              // 12 | 13 | 14 | 15 | 16 (px)
}
```

## Theming & CSS Tokens

`LayoutProvider` automatically synchronizes the following on `document.documentElement` (`<html>`):

- **Color Scheme**: Adds or removes the `.dark` class.
- **Color Preset**: Sets `data-theme-preset="<preset>"` (`pelagic`, `teal`, `indigo`, `emerald`, `amber`, `rose`).
- **UI Scale**: Sets `--pelagic-scale: <scale>px` (controls root `html { font-size }`).

### Customizing Tokens

Override any CSS custom property in your `app/globals.css` after importing `@nack/theme-next-pelagic/styles.css`:

```css
@import 'tailwindcss';
@import '@nack/theme-next-pelagic/styles.css';
@source "../node_modules/@nack/theme-next-pelagic/dist";

:root {
    --radius: 0.5rem;
    --primary: oklch(0.51 0.14 235);
    --topbar: oklch(0.45 0.14 235);
}
```

Available semantic token groups include `--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--chart-1`..`--chart-5`, `--sidebar*`, `--topbar*`, `--radius`, and `--pelagic-scale`.

## Included UI Components & Utilities

All components and utilities are exported from the root entrypoint `@nack/theme-next-pelagic`:

- **Layout & Context**: `Layout`, `AppTopbar`, `AppSidebar`, `AppMenu`, `AppMenuitem`, `AppFooter`, `AppConfig`, `LayoutProvider`, `LayoutContext`, `MenuProvider`, `MenuContext`
- **Form & Inputs**: `Button` (`buttonVariants`, `ButtonProps`), `Checkbox`, `Input`, `Label`, `RadioGroup` (`RadioGroupItem`), `Select` (`SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectSeparator`, `SelectTrigger`, `SelectValue`), `Slider`, `Switch`, `Textarea`
- **Data Display**: `Accordion` (`AccordionItem`, `AccordionTrigger`, `AccordionContent`), `Avatar` (`AvatarImage`, `AvatarFallback`), `Badge` (`badgeVariants`), `Card` (`CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`), `Progress`, `ScrollArea` (`ScrollBar`), `Separator`, `Skeleton`, `Table` (`TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`), `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`)
- **Overlays & Feedback**: `Alert` (`AlertTitle`, `AlertDescription`), `Dialog` (`DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`), `DropdownMenu` (and sub-components), `Popover` (`PopoverTrigger`, `PopoverContent`), `Sheet` (`SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription`), `Toaster`, `toast` (Sonner), `Tooltip` (`TooltipTrigger`, `TooltipContent`, `TooltipProvider`)
- **Utilities & Types**: `cn`, `LayoutProps`, `LayoutConfig`, `LayoutState`, `LayoutContextProps`, `MenuContextProps`, `AppConfigProps`, `AppMenuItem`, `AppMenuItemProps`, `MenuModel`, `AppTopbarRef`, `ChildContainerProps`, `ColorScheme`, `CommandProps`, `MenuMode`, `ThemePreset`

### Component Usage Example

```tsx
'use client';

import { Button, Card, CardContent, CardHeader, CardTitle, toast } from '@nack/theme-next-pelagic';

export function ExampleCard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Welcome to Pelagic</CardTitle>
            </CardHeader>
            <CardContent>
                <Button onClick={() => toast.success('Action completed!')}>Trigger Toast</Button>
            </CardContent>
        </Card>
    );
}
```

## Package Exports

| Entrypoint                            | Description                                         |
| ------------------------------------- | --------------------------------------------------- |
| `@nack/theme-next-pelagic`            | Components, Layout shell, Providers, `cn`, & Types  |
| `@nack/theme-next-pelagic/styles.css` | Tailwind CSS v4 `@theme inline` tokens & base layer |

## Development (Inside Monorepo)

```bash
pnpm --filter @nack/theme-next-pelagic build   # Build ESM, CJS, .d.ts, and copy styles.css
pnpm --filter @nack/theme-next-pelagic dev     # Watch mode with tsup
pnpm --filter @nack/theme-next-pelagic lint    # TypeScript typecheck (tsc --noEmit)
pnpm --filter @nack/theme-next-pelagic clean   # Remove dist/
```
