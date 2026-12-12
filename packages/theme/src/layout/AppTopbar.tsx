'use client';

import React, { forwardRef, useContext, useImperativeHandle, useRef } from 'react';
import Link from 'next/link';
import { Calendar, Menu, MoreVertical, Moon, Settings, Sun, User } from 'lucide-react';
import { LayoutContext } from './context/layoutcontext';
import type { AppTopbarRef } from '@/types/layout';
import { cn } from '@/lib/utils';

export interface AppTopbarProps {
  brandName?: string;
  brandLogo?: React.ReactNode;
}

const AppTopbar = forwardRef<AppTopbarRef, AppTopbarProps>(({ brandName = 'PELAGIC', brandLogo }, ref) => {
  const { layoutConfig, setLayoutConfig, layoutState, setLayoutState, onMenuToggle, showProfileSidebar } = useContext(LayoutContext);
  const menubuttonRef = useRef<HTMLButtonElement>(null);
  const topbarmenuRef = useRef<HTMLDivElement>(null);
  const topbarmenubuttonRef = useRef<HTMLButtonElement>(null);

  useImperativeHandle(ref, () => ({
    menubutton: menubuttonRef.current,
    topbarmenu: topbarmenuRef.current,
    topbarmenubutton: topbarmenubuttonRef.current,
  }));

  const toggleColorScheme = () => {
    setLayoutConfig((prev) => ({
      ...prev,
      colorScheme: prev.colorScheme === 'light' ? 'dark' : 'light',
    }));
  };

  return (
    <header className="fixed top-0 left-0 z-40 flex h-16 w-full items-center border-b border-topbar-border bg-topbar/95 px-6 text-topbar-foreground backdrop-blur-sm transition-colors duration-200">
      <Link href="/" className="flex w-64 shrink-0 items-center gap-2.5 text-lg font-semibold tracking-tight text-topbar-foreground no-underline">
        {brandLogo ?? (
          <span className="flex size-8 items-center justify-center rounded-lg bg-white/20 text-sm font-bold text-topbar-foreground shadow-xs">
            P
          </span>
        )}
        <span>{brandName}</span>
      </Link>

      <button
        ref={menubuttonRef}
        type="button"
        aria-label="Toggle Menu"
        onClick={onMenuToggle}
        className="inline-flex size-10 items-center justify-center rounded-full text-topbar-foreground/85 transition-colors hover:bg-white/15 hover:text-topbar-foreground cursor-pointer"
      >
        <Menu className="size-5" />
      </button>

      <button
        ref={topbarmenubuttonRef}
        type="button"
        aria-label="Toggle Topbar Menu"
        onClick={showProfileSidebar}
        className="ml-auto inline-flex size-10 items-center justify-center rounded-full text-topbar-foreground/85 transition-colors hover:bg-white/15 hover:text-topbar-foreground lg:hidden cursor-pointer"
      >
        <MoreVertical className="size-5" />
      </button>

      <div
        ref={topbarmenuRef}
        className={cn(
          'ml-auto items-center gap-2',
          layoutState.profileSidebarVisible
            ? 'fixed top-16 right-4 flex flex-col rounded-xl border border-border bg-card p-3 text-foreground shadow-lg lg:static lg:flex-row lg:border-0 lg:bg-transparent lg:p-0 lg:text-topbar-foreground lg:shadow-none'
            : 'hidden lg:flex'
        )}
      >
        <button
          type="button"
          onClick={toggleColorScheme}
          title="Toggle color scheme"
          className="inline-flex items-center gap-2 rounded-full p-2.5 transition-colors hover:bg-accent lg:text-topbar-foreground/85 lg:hover:bg-white/15 lg:hover:text-topbar-foreground cursor-pointer"
        >
          {layoutConfig.colorScheme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          <span className="text-sm font-medium lg:hidden">{layoutConfig.colorScheme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>

        <Link
          href="/uikit/menu"
          className="inline-flex items-center gap-2 rounded-full p-2.5 transition-colors hover:bg-accent lg:text-topbar-foreground/85 lg:hover:bg-white/15 lg:hover:text-topbar-foreground"
        >
          <Calendar className="size-5" />
          <span className="text-sm font-medium lg:hidden">Calendar</span>
        </Link>

        <Link
          href="/auth/login"
          className="inline-flex items-center gap-2 rounded-full p-2.5 transition-colors hover:bg-accent lg:text-topbar-foreground/85 lg:hover:bg-white/15 lg:hover:text-topbar-foreground"
        >
          <User className="size-5" />
          <span className="text-sm font-medium lg:hidden">Profile</span>
        </Link>

        <button
          type="button"
          onClick={() => setLayoutState((prev) => ({ ...prev, configSidebarVisible: true }))}
          aria-label="Open theme configurator"
          className="inline-flex items-center gap-2 rounded-full p-2.5 transition-colors hover:bg-accent lg:text-topbar-foreground/85 lg:hover:bg-white/15 lg:hover:text-topbar-foreground cursor-pointer"
        >
          <Settings className="size-5" />
          <span className="text-sm font-medium lg:hidden">Settings</span>
        </button>
      </div>
    </header>
  );
});

AppTopbar.displayName = 'AppTopbar';

export default AppTopbar;
