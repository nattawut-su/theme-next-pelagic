'use client';

import React, { useContext, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { MenuContext } from './context/menucontext';
import type { AppMenuItemProps } from '@/types/layout';
import { cn } from '@/lib/utils';

const AppMenuitem = (props: AppMenuItemProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { activeMenu, setActiveMenu } = useContext(MenuContext);
  const item = props.item;
  if (!item) return null;
  const key = props.parentKey ? `${props.parentKey}-${props.index}` : String(props.index);
  const isActiveRoute = Boolean(item?.to && pathname === item.to);
  const active = activeMenu === key || activeMenu.startsWith(`${key}-`);

  useEffect(() => {
    if (item?.to && item.to === pathname) {
      setActiveMenu(key);
    }
  }, [pathname, searchParams, item?.to, key, setActiveMenu]);

  const itemClick = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (item?.disabled) {
      event.preventDefault();
      return;
    }

    if (item?.command) {
      item.command({ originalEvent: event, item });
    }

    if (item?.items) {
      setActiveMenu(active ? (props.parentKey ?? '') : key);
    } else {
      setActiveMenu(key);
    }
  };

  const subMenu =
    item?.items && item.visible !== false ? (
      <ul
        className={cn(
          'm-0 list-none overflow-hidden pl-4 transition-all duration-200',
          props.root ? 'block' : active ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        {item.items.map((child, i) => (
          <AppMenuitem item={child} index={i} className={child.badgeClass} parentKey={key} key={`${child.label}-${i}`} />
        ))}
      </ul>
    ) : null;

  return (
    <li className={cn(props.root && 'mb-3', props.className)}>
      {props.root && item?.visible !== false && (
        <div className="mb-1.5 px-2 text-xs font-bold tracking-wider text-muted-foreground uppercase">{item.label}</div>
      )}

      {(!item?.to || item?.items) && item?.visible !== false ? (
        <a
          href={item?.url}
          onClick={itemClick}
          className={cn(
            'flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
            item?.class,
            item?.disabled && 'pointer-events-none opacity-50'
          )}
          target={item?.target}
          tabIndex={0}
        >
          {item?.icon && <span className="flex size-4 shrink-0 items-center justify-center">{item.icon}</span>}
          <span className="flex-1 truncate">{item?.label}</span>
          {item?.badge && (
            <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">{item.badge}</span>
          )}
          {item?.items && <ChevronDown className={cn('ml-auto size-4 shrink-0 transition-transform duration-200', active && 'rotate-180')} />}
        </a>
      ) : null}

      {item?.to && !item?.items && item?.visible !== false ? (
        <Link
          href={item.to}
          replace={item.replaceUrl}
          target={item.target}
          onClick={itemClick}
          className={cn(
            'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors',
            isActiveRoute
              ? 'bg-sidebar-accent font-semibold text-sidebar-accent-foreground'
              : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
            item.class,
            item.disabled && 'pointer-events-none opacity-50'
          )}
          tabIndex={0}
        >
          {item.icon && <span className="flex size-4 shrink-0 items-center justify-center">{item.icon}</span>}
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge && (
            <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">{item.badge}</span>
          )}
        </Link>
      ) : null}

      {subMenu}
    </li>
  );
};

export default AppMenuitem;
