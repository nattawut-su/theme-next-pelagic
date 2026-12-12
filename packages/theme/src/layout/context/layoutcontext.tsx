'use client';

import React, { createContext, useEffect, useState } from 'react';
import type { ChildContainerProps, LayoutConfig, LayoutContextProps, LayoutState } from '@/types/layout';

export const LayoutContext = createContext({} as LayoutContextProps);

export const LayoutProvider = ({ children }: ChildContainerProps) => {
  const [layoutConfig, setLayoutConfig] = useState<LayoutConfig>({
    ripple: false,
    inputStyle: 'outlined',
    menuMode: 'static',
    colorScheme: 'light',
    theme: 'pelagic',
    scale: 14,
  });

  const [layoutState, setLayoutState] = useState<LayoutState>({
    staticMenuDesktopInactive: false,
    overlayMenuActive: false,
    profileSidebarVisible: false,
    configSidebarVisible: false,
    staticMenuMobileActive: false,
    menuHoverActive: false,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (layoutConfig.colorScheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-theme-preset', layoutConfig.theme);
    root.style.setProperty('--pelagic-scale', `${layoutConfig.scale}px`);
  }, [layoutConfig.colorScheme, layoutConfig.theme, layoutConfig.scale]);

  const isOverlay = () => layoutConfig.menuMode === 'overlay';
  const isDesktop = () => typeof window !== 'undefined' && window.innerWidth > 991;

  const onMenuToggle = () => {
    if (isOverlay()) {
      setLayoutState((prev) => ({ ...prev, overlayMenuActive: !prev.overlayMenuActive }));
    }

    if (isDesktop()) {
      setLayoutState((prev) => ({ ...prev, staticMenuDesktopInactive: !prev.staticMenuDesktopInactive }));
    } else {
      setLayoutState((prev) => ({ ...prev, staticMenuMobileActive: !prev.staticMenuMobileActive }));
    }
  };

  const showProfileSidebar = () => {
    setLayoutState((prev) => ({ ...prev, profileSidebarVisible: !prev.profileSidebarVisible }));
  };

  const value: LayoutContextProps = {
    layoutConfig,
    setLayoutConfig,
    layoutState,
    setLayoutState,
    onMenuToggle,
    showProfileSidebar,
  };

  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
};
