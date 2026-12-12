'use client';

import React from 'react';

export interface AppFooterProps {
  brandName?: string;
}

const AppFooter = ({ brandName = 'Pelagic Theme' }: AppFooterProps) => {
  return (
    <footer className="mt-auto flex items-center justify-center border-t border-border pt-4 text-sm text-muted-foreground">
      <span>Powered by</span>
      <span className="ml-1.5 font-semibold text-foreground">{brandName}</span>
    </footer>
  );
};

export default AppFooter;
