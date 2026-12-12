'use client';

import React, { useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUp,
  Bell,
  Clock,
  DollarSign,
  Inbox,
  MapPin,
  MoreVertical,
  Search,
  ShoppingCart,
  Users,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  LayoutContext,
  Progress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@nack/theme-next-pelagic';
import type { ChartData, ChartOptions } from 'chart.js';
import { ChartCanvas } from '@/components/ChartCanvas';
import { ProductService } from '@/demo/service/ProductService';
import type { Demo } from '@/types/demo';

const Dashboard = () => {
  const [products, setProducts] = useState<Demo.Product[]>([]);
  const { layoutConfig } = useContext(LayoutContext);

  useEffect(() => {
    ProductService.getProductsSmall().then((data) => setProducts(data.slice(0, 5)));
  }, []);

  const isDark = layoutConfig.colorScheme === 'dark';
  const textColor = isDark ? '#e2e8f0' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.15)' : 'rgba(148, 163, 184, 0.25)';

  const lineData: ChartData = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'First Dataset',
        data: [65, 59, 80, 81, 56, 55, 40],
        fill: false,
        backgroundColor: '#0284c7',
        borderColor: '#0284c7',
        tension: 0.4,
      },
      {
        label: 'Second Dataset',
        data: [28, 48, 40, 19, 86, 27, 90],
        fill: false,
        backgroundColor: '#14b8a6',
        borderColor: '#14b8a6',
        tension: 0.4,
      },
    ],
  };

  const lineOptions: ChartOptions = {
    plugins: {
      legend: {
        labels: { color: textColor },
      },
    },
    scales: {
      x: { ticks: { color: textColor }, grid: { color: gridColor } },
      y: { ticks: { color: textColor }, grid: { color: gridColor } },
    },
  };

  const formatCurrency = (value?: number) =>
    (value ?? 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  const bestSelling = [
    { name: 'Space T-Shirt', category: 'Clothing', percent: 50, color: 'text-orange-500' },
    { name: 'Portal Sticker', category: 'Accessories', percent: 16, color: 'text-cyan-500' },
    { name: 'Supernova Sticker', category: 'Accessories', percent: 67, color: 'text-pink-500' },
    { name: 'Wonders Notebook', category: 'Office', percent: 35, color: 'text-emerald-500' },
    { name: 'Mat Black Case', category: 'Accessories', percent: 75, color: 'text-purple-500' },
    { name: 'Robots T-Shirt', category: 'Clothing', percent: 40, color: 'text-teal-500' },
  ];

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 sm:col-span-6 xl:col-span-3">
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Orders</p>
              <p className="mt-2 text-2xl font-bold text-foreground">152</p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400">
              <ShoppingCart className="size-5" />
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">24 new</span> since last visit
          </p>
        </Card>
      </div>

      <div className="col-span-12 sm:col-span-6 xl:col-span-3">
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Revenue</p>
              <p className="mt-2 text-2xl font-bold text-foreground">$2,100</p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <MapPin className="size-5" />
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">%52+</span> since last week
          </p>
        </Card>
      </div>

      <div className="col-span-12 sm:col-span-6 xl:col-span-3">
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Customers</p>
              <p className="mt-2 text-2xl font-bold text-foreground">28,441</p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
              <Inbox className="size-5" />
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">520</span> newly registered
          </p>
        </Card>
      </div>

      <div className="col-span-12 sm:col-span-6 xl:col-span-3">
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Comments</p>
              <p className="mt-2 text-2xl font-bold text-foreground">152 Unread</p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-purple-500/15 text-purple-600 dark:text-purple-400">
              <Users className="size-5" />
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">85</span> responded
          </p>
        </Card>
      </div>

      <div className="col-span-12 xl:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead className="text-right">View</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <img
                        src={`/demo/images/product/${product.image}`}
                        alt={product.name}
                        className="size-10 rounded-md object-cover shadow-xs"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{formatCurrency(product.price)}</TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="ghost" size="icon">
                        <Link href="/uikit/table" aria-label={`View ${product.name}`}>
                          <Search className="size-4" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Best Selling Products</CardTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Options">
                  <MoreVertical className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Add New</DropdownMenuItem>
                <DropdownMenuItem>Remove</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {bestSelling.map((item) => (
              <div key={item.name} className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.category}</p>
                </div>
                <div className="flex items-center gap-3 sm:w-48">
                  <Progress value={item.percent} className="h-2" />
                  <span className={`w-10 text-right text-xs font-semibold ${item.color}`}>%{item.percent}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 xl:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sales Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartCanvas type="line" data={lineData} options={lineOptions} height={280} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Notifications</CardTitle>
            <Badge variant="secondary">Today</Badge>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-sky-600">
                <DollarSign className="size-4" />
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Richard Jones</span> has purchased a blue t-shirt for{' '}
                <span className="font-semibold text-sky-600">$79</span>
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600">
                <Clock className="size-4" />
              </div>
              <p className="text-sm text-muted-foreground">
                Your request for withdrawal of <span className="font-semibold text-foreground">$2,500</span> has been initiated.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                <ArrowUp className="size-4" />
              </div>
              <p className="text-sm text-muted-foreground">
                Keyser Wick has <span className="font-medium text-foreground">subscribed</span> to the monthly pelagic plan.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-600">
                <ArrowDown className="size-4" />
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">22</span> inventory items are running low on stock.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-purple-500/15 text-purple-600">
                <Bell className="size-4" />
              </div>
              <p className="text-sm text-muted-foreground">
                Pelagic Theme upgraded to <span className="font-semibold text-primary">Next.js 16 + shadcn/ui</span>.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
