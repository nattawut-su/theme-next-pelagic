'use client';

import React from 'react';
import { Check, Cog, Package, ShoppingCart } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@nack/theme-next-pelagic';

const events = [
  { status: 'Ordered', date: '15/10/2026 10:30', icon: ShoppingCart, color: 'bg-purple-500', description: 'Order #1024 placed by customer.' },
  { status: 'Processing', date: '15/10/2026 14:00', icon: Cog, color: 'bg-sky-500', description: 'Items packed and verified in warehouse.' },
  { status: 'Shipped', date: '15/10/2026 16:15', icon: Package, color: 'bg-amber-500', description: 'Handed over to express courier.' },
  { status: 'Delivered', date: '16/10/2026 10:00', icon: Check, color: 'bg-emerald-500', description: 'Signed and received at destination.' },
];

const TimelinePage = () => {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Order Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative ml-4 border-l-2 border-border pl-8">
            {events.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.status} className="relative mb-8 last:mb-0">
                  <span className={`absolute -left-[2.65rem] flex size-8 items-center justify-center rounded-full text-white shadow-sm ${item.color}`}>
                    <Icon className="size-4" />
                  </span>
                  <Card className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-foreground">{item.status}</h4>
                      <Badge variant="secondary">{item.date}</Badge>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                    <Button variant="link" className="mt-2 h-auto p-0 text-xs">
                      Read more
                    </Button>
                  </Card>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimelinePage;
