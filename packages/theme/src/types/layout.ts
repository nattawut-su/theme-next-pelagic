import type React from 'react';
import type { Dispatch, HTMLAttributeAnchorTarget, ReactNode, SetStateAction } from 'react';

export interface ChildContainerProps {
  children: ReactNode;
}

export type ThemePreset = 'pelagic' | 'teal' | 'indigo' | 'emerald' | 'amber' | 'rose';
export type ColorScheme = 'light' | 'dark';
export type MenuMode = 'static' | 'overlay';

export type LayoutState = {
  staticMenuDesktopInactive: boolean;
  overlayMenuActive: boolean;
  profileSidebarVisible: boolean;
  configSidebarVisible: boolean;
  staticMenuMobileActive: boolean;
  menuHoverActive: boolean;
};

export type LayoutConfig = {
  ripple: boolean;
  inputStyle: string;
  menuMode: MenuMode;
  colorScheme: ColorScheme;
  theme: ThemePreset;
  scale: number;
};

export interface LayoutContextProps {
  layoutConfig: LayoutConfig;
  setLayoutConfig: Dispatch<SetStateAction<LayoutConfig>>;
  layoutState: LayoutState;
  setLayoutState: Dispatch<SetStateAction<LayoutState>>;
  onMenuToggle: () => void;
  showProfileSidebar: () => void;
}

export interface MenuContextProps {
  activeMenu: string;
  setActiveMenu: Dispatch<SetStateAction<string>>;
}

export interface AppConfigProps {
  simple?: boolean;
}

export interface AppTopbarRef {
  menubutton?: HTMLButtonElement | null;
  topbarmenu?: HTMLDivElement | null;
  topbarmenubutton?: HTMLButtonElement | null;
}

export type CommandProps = {
  originalEvent: React.MouseEvent<HTMLAnchorElement, MouseEvent>;
  item: AppMenuItem;
};

export interface MenuModel {
  label: string;
  icon?: ReactNode;
  items?: AppMenuItem[];
  to?: string;
  url?: string;
  target?: HTMLAttributeAnchorTarget;
  seperator?: boolean;
}

export interface AppMenuItem extends MenuModel {
  items?: AppMenuItem[];
  badge?: 'UPDATED' | 'NEW' | string;
  badgeClass?: string;
  class?: string;
  preventExact?: boolean;
  visible?: boolean;
  disabled?: boolean;
  replaceUrl?: boolean;
  command?: ({ originalEvent, item }: CommandProps) => void;
}

export interface AppMenuItemProps {
  item?: AppMenuItem;
  parentKey?: string;
  index?: number;
  root?: boolean;
  className?: string;
}

export interface LayoutProps {
  children: ReactNode;
  menuModel?: AppMenuItem[];
  brandName?: string;
  brandLogo?: ReactNode;
  footer?: ReactNode;
  showConfigButton?: boolean;
}
