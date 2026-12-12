import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@nack/theme-next-pelagic';

const DocumentationPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Documentation — @nack/theme-next-pelagic</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 text-sm text-muted-foreground">
        <section>
          <h3 className="mb-2 text-lg font-semibold text-foreground">Getting Started</h3>
          <p>
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">@nack/theme-next-pelagic</code> is a packable Next.js 16 +
            Tailwind CSS v4 + shadcn/ui theme package.
          </p>
        </section>

        <section>
          <h3 className="mb-2 text-lg font-semibold text-foreground">Monorepo Structure</h3>
          <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-4 font-mono text-xs text-zinc-100">
{`├── apps/
│   └── showcase/          # Next.js 16 showcase app (standalone Docker ready)
├── packages/
│   └── theme/             # @nack/theme-next-pelagic (tsup ESM/CJS + styles.css)
├── Dockerfile             # Multi-stage pnpm + Next.js standalone build
└── pnpm-workspace.yaml`}
          </pre>
        </section>

        <section>
          <h3 className="mb-2 text-lg font-semibold text-foreground">Install in Another Project</h3>
          <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-4 font-mono text-xs text-zinc-100">
{`pnpm pack:theme
# In your target Next.js project:
pnpm add ./nack-theme-next-pelagic-1.0.0.tgz`}
          </pre>
        </section>

        <section>
          <h3 className="mb-2 text-lg font-semibold text-foreground">Usage in Next.js App Router</h3>
          <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-4 font-mono text-xs text-zinc-100">
{`// app/globals.css
@import "tailwindcss";
@import "@nack/theme-next-pelagic/styles.css";

// app/layout.tsx
import { LayoutProvider, Toaster } from '@nack/theme-next-pelagic';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LayoutProvider>
          {children}
          <Toaster />
        </LayoutProvider>
      </body>
    </html>
  );
}`}
          </pre>
        </section>
      </CardContent>
    </Card>
  );
};

export default DocumentationPage;
