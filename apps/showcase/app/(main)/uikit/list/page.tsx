'use client';

import React, { useEffect, useState } from 'react';
import { LayoutGrid, List as ListIcon, Search, ShoppingCart, Star } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Input, toast } from '@nack/theme-next-pelagic';
import { ProductService } from '@/demo/service/ProductService';
import type { Demo } from '@/types/demo';

const ListDemo = () => {
  const [products, setProducts] = useState<Demo.Product[]>([]);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');

  useEffect(() => {
    ProductService.getProducts().then((d) => setProducts(d.slice(0, 9)));
  }, []);

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>DataView (Products)</CardTitle>
        <div className="flex items-center gap-3">
          <div className="relative w-56">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="pl-9" />
          </div>
          <div className="flex rounded-md border">
            <Button variant={layout === 'list' ? 'default' : 'ghost'} size="icon" onClick={() => setLayout('list')} aria-label="List view">
              <ListIcon className="size-4" />
            </Button>
            <Button variant={layout === 'grid' ? 'default' : 'ghost'} size="icon" onClick={() => setLayout('grid')} aria-label="Grid view">
              <LayoutGrid className="size-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {layout === 'grid' ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <div key={p.id} className="flex flex-col justify-between rounded-xl border p-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{p.category}</span>
                    <Badge variant={p.inventoryStatus === 'INSTOCK' ? 'success' : 'warning'}>{p.inventoryStatus}</Badge>
                  </div>
                  <img src={`/demo/images/product/${p.image}`} alt={p.name} className="my-4 h-36 w-full rounded-lg object-cover" />
                  <h4 className="font-semibold">{p.name}</h4>
                  <div className="mt-1 flex items-center gap-1 text-amber-500">
                    <Star className="size-3.5 fill-current" />
                    <span className="text-xs text-muted-foreground">{p.rating}</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold">${p.price}</span>
                  <Button size="sm" onClick={() => toast.success(`Added ${p.name} to cart`)}>
                    <ShoppingCart className="size-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col divide-y">
            {filtered.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-4">
                  <img src={`/demo/images/product/${p.image}`} alt={p.name} className="size-16 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-semibold">{p.name}</h4>
                    <p className="text-xs text-muted-foreground">{p.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={p.inventoryStatus === 'INSTOCK' ? 'success' : 'warning'}>{p.inventoryStatus}</Badge>
                  <span className="font-bold">${p.price}</span>
                  <Button size="sm" onClick={() => toast.success(`Added ${p.name} to cart`)}>
                    <ShoppingCart className="size-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ListDemo;
