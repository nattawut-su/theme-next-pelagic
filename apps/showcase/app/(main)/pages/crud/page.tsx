'use client';

import React, { useEffect, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  toast,
} from '@nack/theme-next-pelagic';
import { ProductService } from '@/demo/service/ProductService';
import type { Demo } from '@/types/demo';

const emptyProduct: Demo.Product = {
  id: '',
  name: '',
  image: 'bamboo-watch.jpg',
  description: '',
  category: 'Accessories',
  price: 0,
  quantity: 0,
  rating: 5,
  inventoryStatus: 'INSTOCK',
};

const CrudPage = () => {
  const [products, setProducts] = useState<Demo.Product[]>([]);
  const [search, setSearch] = useState('');
  const [productDialog, setProductDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [product, setProduct] = useState<Demo.Product>(emptyProduct);

  useEffect(() => {
    ProductService.getProducts().then(setProducts);
  }, []);

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.category ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const openNew = () => {
    setProduct({ ...emptyProduct });
    setProductDialog(true);
  };

  const editProduct = (item: Demo.Product) => {
    setProduct({ ...item });
    setProductDialog(true);
  };

  const confirmDelete = (item: Demo.Product) => {
    setProduct(item);
    setDeleteDialog(true);
  };

  const saveProduct = () => {
    if (!product.name.trim()) {
      toast.error('Product name is required');
      return;
    }

    if (product.id) {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
      toast.success('Product updated');
    } else {
      const created = { ...product, id: Math.random().toString(36).slice(2, 9), code: `P-${Date.now().toString().slice(-4)}` };
      setProducts((prev) => [created, ...prev]);
      toast.success('Product created');
    }
    setProductDialog(false);
  };

  const deleteProduct = () => {
    setProducts((prev) => prev.filter((p) => p.id !== product.id));
    setDeleteDialog(false);
    toast.success('Product deleted');
  };

  const statusBadge = (status?: string) => {
    if (status === 'INSTOCK') return <Badge variant="success">INSTOCK</Badge>;
    if (status === 'LOWSTOCK') return <Badge variant="warning">LOWSTOCK</Badge>;
    return <Badge variant="destructive">OUTOFSTOCK</Badge>;
  };

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>Manage Products</CardTitle>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-64">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="pl-9" />
          </div>
          <Button onClick={openNew}>
            <Plus className="size-4" />
            New Product
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-mono text-xs">{item.code}</TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>
                  <img src={`/demo/images/product/${item.image}`} alt={item.name} className="size-10 rounded object-cover" />
                </TableCell>
                <TableCell>${(item.price ?? 0).toFixed(2)}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>{statusBadge(item.inventoryStatus)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => editProduct(item)} aria-label="Edit">
                      <Pencil className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => confirmDelete(item)} aria-label="Delete">
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>

      <Dialog open={productDialog} onOpenChange={setProductDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{product.id ? 'Edit Product' : 'New Product'}</DialogTitle>
            <DialogDescription>Fill in product details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label htmlFor="prod-name">Name</Label>
              <Input id="prod-name" value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="prod-desc">Description</Label>
              <Textarea id="prod-desc" value={product.description ?? ''} onChange={(e) => setProduct({ ...product, description: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="prod-price">Price</Label>
                <Input
                  id="prod-price"
                  type="number"
                  value={product.price ?? 0}
                  onChange={(e) => setProduct({ ...product, price: Number(e.target.value) })}
                />
              </div>
              <div className="grid gap-2">
                <Label>Category</Label>
                <Select value={product.category} onValueChange={(v) => setProduct({ ...product, category: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Accessories">Accessories</SelectItem>
                    <SelectItem value="Clothing">Clothing</SelectItem>
                    <SelectItem value="Electronics">Electronics</SelectItem>
                    <SelectItem value="Fitness">Fitness</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setProductDialog(false)}>Cancel</Button>
            <Button onClick={saveProduct}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteDialog} onOpenChange={setDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>Are you sure you want to delete {product.name}?</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={deleteProduct}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default CrudPage;
