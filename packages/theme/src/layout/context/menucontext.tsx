'use client';

import React, { createContext, useState } from 'react';
import type { ChildContainerProps, MenuContextProps } from '@/types/layout';

export const MenuContext = createContext({} as MenuContextProps);

export const MenuProvider = ({ children }: ChildContainerProps) => {
  const [activeMenu, setActiveMenu] = useState('');

  return <MenuContext.Provider value={{ activeMenu, setActiveMenu }}>{children}</MenuContext.Provider>;
};
