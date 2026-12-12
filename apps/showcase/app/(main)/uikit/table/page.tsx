'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Progress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@nack/theme-next-pelagic';
import { CustomerService } from '@/demo/service/CustomerService';
import type { Demo } from '@/types/demo';

const PAGE_SIZE = 8;

const TableDemo = () => {
  const [customers, setCustomers] = useState<Demo.Customer[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    CustomerService.getCustomersLarge().then(setCustomers);
  }, []);

  const filtered = customers.filter(
    (c) =>
      (c.name ?? '').toLowerCase().includes(search.toLowerCase()) ||
      (c.country?.name ?? '').toLowerCase().includes(search.toLowerCase()) ||
      (c.representative?.name ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const slice = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const statusVariant = (status: string) => {
    if (status === 'qualified') return 'success';
    if (status === 'unqualified') return 'destructive';
    if (status === 'negotiation') return 'warning';
    return 'info';
  };

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>Customers Table</CardTitle>
        <div className="relative w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Search customers..."
            className="pl-9"
          />
        </div>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Representative</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Activity</TableHead>
              <TableHead className="text-right">Balance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {slice.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell>{c.country?.name}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <img src={`/demo/images/avatar/${c.representative?.image}`} alt={c.representative?.name ?? ''} className="size-6 rounded-full" />
                    <span>{c.representative?.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant(c.status ?? '')} className="uppercase">{c.status}</Badge>
                </TableCell>
                <TableCell className="w-32">
                  <Progress value={c.activity ?? 0} className="h-2" />
                </TableCell>
                <TableCell className="text-right">${(c.balance ?? 0).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Page {page + 1} of {pageCount} ({filtered.length} records)
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
              <ChevronLeft className="size-4" /> Prev
            </Button>
            <Button variant="outline" size="sm" disabled={page + 1 >= pageCount} onClick={() => setPage((p) => p + 1)}>
              Next <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TableDemo;
