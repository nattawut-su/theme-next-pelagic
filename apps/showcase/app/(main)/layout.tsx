import React from 'react';
import { Layout } from '@nack/theme-next-pelagic';
import { showcaseMenu } from './showcase-menu';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout menuModel={showcaseMenu} brandName="PELAGIC">
      {children}
    </Layout>
  );
}
