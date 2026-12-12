import React from 'react';
import { AppConfig } from '@nack/theme-next-pelagic';

export default function SimpleLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <AppConfig simple />
    </>
  );
}
