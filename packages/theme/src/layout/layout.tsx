'use client';

import React, { Suspense, useCallback, useContext, useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import AppFooter from './AppFooter';
import AppSidebar from './AppSidebar';
import AppTopbar from './AppTopbar';
import AppConfig from './AppConfig';
import { LayoutContext } from './context/layoutcontext';
import type { AppTopbarRef, LayoutProps, LayoutState } from '@/types/layout';
import { cn } from '@/lib/utils';

const LayoutEffects = ({
  hideMenu,
  hideProfileMenu,
}: {
  hideMenu: () => void;
  hideProfileMenu: () => void;
}) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    hideMenu();
    hideProfileMenu();
  }, [pathname, searchParams, hideMenu, hideProfileMenu]);

  return null;
};

const Layout = ({ children, menuModel, brandName, brandLogo, footer, showConfigButton = true }: LayoutProps) => {
  const { layoutConfig, layoutState, setLayoutState } = useContext(LayoutContext);
  const topbarRef = useRef<AppTopbarRef>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const hideMenu = useCallback(() => {
    setLayoutState((prev: LayoutState) => ({
      ...prev,
      overlayMenuActive: false,
      staticMenuMobileActive: false,
      menuHoverActive: false,
    }));
    document.body.classList.remove('blocked-scroll');
  }, [setLayoutState]);

  const hideProfileMenu = useCallback(() => {
    setLayoutState((prev: LayoutState) => ({
      ...prev,
      profileSidebarVisible: false,
    }));
  }, [setLayoutState]);

  useEffect(() => {
    if (!layoutState.overlayMenuActive && !layoutState.staticMenuMobileActive) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideSidebar = sidebarRef.current?.contains(target);
      const isInsideMenuButton = topbarRef.current?.menubutton?.contains(target);
      if (!isInsideSidebar && !isInsideMenuButton) {
        hideMenu();
      }
    };

    document.addEventListener('click', handleOutsideClick);
    if (layoutState.staticMenuMobileActive) {
      document.body.classList.add('blocked-scroll');
    }

    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [layoutState.overlayMenuActive, layoutState.staticMenuMobileActive, hideMenu]);

  useEffect(() => {
    if (!layoutState.profileSidebarVisible) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideTopbarMenu = topbarRef.current?.topbarmenu?.contains(target);
      const isInsideTopbarButton = topbarRef.current?.topbarmenubutton?.contains(target);
      if (!isInsideTopbarMenu && !isInsideTopbarButton) {
        hideProfileMenu();
      }
    };

    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [layoutState.profileSidebarVisible, hideProfileMenu]);

  const isOverlay = layoutConfig.menuMode === 'overlay';
  const isStaticInactive = layoutConfig.menuMode === 'static' && layoutState.staticMenuDesktopInactive;
  const isSidebarOpenMobile = layoutState.staticMenuMobileActive;
  const isSidebarOpenOverlay = isOverlay && layoutState.overlayMenuActive;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Suspense fallback={null}>
        <LayoutEffects hideMenu={hideMenu} hideProfileMenu={hideProfileMenu} />
      </Suspense>

      <AppTopbar ref={topbarRef} brandName={brandName} brandLogo={brandLogo} />

      <aside
        ref={sidebarRef}
        className={cn(
          'fixed top-20 left-6 z-30 h-[calc(100vh-6.5rem)] w-72 overflow-y-auto rounded-xl border border-sidebar-border bg-sidebar p-4 shadow-sm transition-transform duration-200',
          !isOverlay && !isStaticInactive && 'lg:translate-x-0',
          !isOverlay && isStaticInactive && '-translate-x-[calc(100%+2rem)]',
          isOverlay && !isSidebarOpenOverlay && '-translate-x-[calc(100%+2rem)]',
          !isSidebarOpenMobile && !isSidebarOpenOverlay && '-translate-x-[calc(100%+2rem)]',
          (isSidebarOpenMobile || isSidebarOpenOverlay) && 'translate-x-0 shadow-xl'
        )}
      >
        <Suspense fallback={null}>
          <AppSidebar menuModel={menuModel} />
        </Suspense>
      </aside>

      <div
        className={cn(
          'flex min-h-screen flex-col px-6 pt-20 pb-6 transition-[margin] duration-200',
          !isOverlay && !isStaticInactive ? 'lg:ml-80' : 'lg:ml-0'
        )}
      >
        <main className="flex-1 pb-6">{children}</main>
        {footer ?? <AppFooter brandName={brandName} />}
      </div>

      {showConfigButton && <AppConfig />}

      {(isSidebarOpenMobile || isSidebarOpenOverlay) && (
        <div
          className={cn('fixed inset-0 z-20 bg-black/40', isSidebarOpenOverlay && !isSidebarOpenMobile && 'bg-black/25')}
          onClick={hideMenu}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default Layout;
