import type { Metadata } from 'next';
import React from 'react';
import { LayoutProvider, Toaster } from '@nack/theme-next-pelagic';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pelagic Next.js Theme Showcase',
  description: 'Next.js 16 + Tailwind CSS v4 + shadcn/ui showcase powered by @nack/theme-next-pelagic',
  icons: {
    icon: '/favicon.ico',
  },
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
