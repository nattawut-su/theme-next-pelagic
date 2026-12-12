'use client';

import React, { useState } from 'react';
import { Bookmark, Check, Loader2, Search, Star, Trash2, User } from 'lucide-react';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@nack/theme-next-pelagic';

const ButtonDemo = () => {
  const [loading, setLoading] = useState(false);

  const triggerLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader><CardTitle>Default & Variants</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button disabled>Disabled</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Severities</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="success">Success</Button>
            <Button variant="info">Info</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="destructive">Danger</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Sizes</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap items-center gap-2">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader><CardTitle>Icons & Loading</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button><Check className="size-4" /> Submit</Button>
            <Button variant="outline"><Bookmark className="size-4" /> Bookmark</Button>
            <Button variant="destructive"><Trash2 className="size-4" /> Delete</Button>
            <Button onClick={triggerLoading} disabled={loading}>
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />}
              {loading ? 'Loading...' : 'Search'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Icon Only & Rounded</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button size="icon" aria-label="Search"><Search className="size-4" /></Button>
            <Button size="icon" variant="secondary" aria-label="User"><User className="size-4" /></Button>
            <Button size="icon" variant="outline" className="rounded-full" aria-label="Star"><Star className="size-4" /></Button>
            <Button size="icon" variant="destructive" className="rounded-full" aria-label="Delete"><Trash2 className="size-4" /></Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ButtonDemo;
