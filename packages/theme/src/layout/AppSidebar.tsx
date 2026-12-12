'use client';

import React from 'react';
import AppMenu from './AppMenu';
import type { AppMenuItem } from '@/types/layout';

export interface AppSidebarProps {
  menuModel?: AppMenuItem[];
}

const AppSidebar = ({ menuModel }: AppSidebarProps) => {
  return <AppMenu model={menuModel} />;
};

export default AppSidebar;
