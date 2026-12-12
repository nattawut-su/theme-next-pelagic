'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home, MoreHorizontal, Plus, RefreshCw, Trash2 } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Tabs,
  TabsList,
  TabsTrigger,
  cn,
  toast,
} from '@nack/theme-next-pelagic';

const MenuDemo = () => {
  const pathname = usePathname();

  const steps = [
    { label: 'Personal', href: '/uikit/menu' },
    { label: 'Seat', href: '/uikit/menu/seat' },
    { label: 'Payment', href: '/uikit/menu/payment' },
    { label: 'Confirmation', href: '/uikit/menu/confirmation' },
  ];

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12">
        <Card>
          <CardHeader><CardTitle>Breadcrumb</CardTitle></CardHeader>
          <CardContent>
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground"><Home className="size-4" /></Link>
              <ChevronRight className="size-4" />
              <span>UIKit</span>
              <ChevronRight className="size-4" />
              <span className="font-medium text-foreground">Menu</span>
            </nav>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Steps</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-2">
              {steps.map((s, idx) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className={cn(
                    'flex flex-1 flex-col items-center gap-1 rounded-lg border p-3 text-center text-xs transition-colors',
                    pathname === s.href ? 'border-primary bg-primary/10 font-semibold text-primary' : 'hover:bg-muted'
                  )}
                >
                  <span className="flex size-6 items-center justify-center rounded-full bg-primary/15 text-primary">{idx + 1}</span>
                  <span>{s.label}</span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Dropdown Menu & TabMenu</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap items-center justify-between gap-4">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="calendar">Calendar</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
            </Tabs>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions <MoreHorizontal className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Options</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => toast.success('Created new item')}>
                  <Plus className="size-4" /> New
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast.info('Refreshed')}>
                  <RefreshCw className="size-4" /> Refresh
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive" onClick={() => toast.error('Deleted')}>
                  <Trash2 className="size-4" /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MenuDemo;
