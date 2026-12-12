'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, Input, Label, Textarea } from '@nack/theme-next-pelagic';

const InvalidStateDemo = () => {
  return (
    <Card>
      <CardHeader><CardTitle>Invalid State</CardTitle></CardHeader>
      <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="inv-name" className="text-destructive">Username</Label>
          <Input id="inv-name" aria-invalid="true" defaultValue="invalid_user" />
          <p className="text-xs text-destructive">Username is not available.</p>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="inv-email" className="text-destructive">Email</Label>
          <Input id="inv-email" type="email" aria-invalid="true" defaultValue="not-an-email" />
          <p className="text-xs text-destructive">Please enter a valid email address.</p>
        </div>
        <div className="grid gap-1.5 md:col-span-2">
          <Label htmlFor="inv-desc" className="text-destructive">Description</Label>
          <Textarea id="inv-desc" aria-invalid="true" placeholder="Required field" />
          <p className="text-xs text-destructive">Description must be at least 10 characters.</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvalidStateDemo;
