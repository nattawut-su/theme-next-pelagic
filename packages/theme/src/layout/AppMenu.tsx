'use client';

import React from 'react';
import AppMenuitem from './AppMenuitem';
import { MenuProvider } from './context/menucontext';
import type { AppMenuItem } from '@/types/layout';

export interface AppMenuProps {
  model?: AppMenuItem[];
}

const defaultMenu: AppMenuItem[] = [
  {
    label: 'Home',
    items: [{ label: 'Dashboard', to: '/' }],
  },
];

const AppMenu = ({ model = defaultMenu }: AppMenuProps) => {
  return (
    <MenuProvider>
      <ul className="m-0 list-none p-0 select-none">
        {model.map((item, i) =>
          !item?.seperator ? (
            <AppMenuitem item={item} root={true} index={i} key={item.label} />
          ) : (
            <li key={`sep-${i}`} className="my-2 border-t border-sidebar-border" />
          )
        )}
      </ul>
    </MenuProvider>
  );
};

export default AppMenu;
