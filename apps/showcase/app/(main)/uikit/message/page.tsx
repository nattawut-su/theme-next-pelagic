'use client';

import React from 'react';
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle, Button, Card, CardContent, CardHeader, CardTitle, toast } from '@nack/theme-next-pelagic';

const MessagesDemo = () => {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Toast Notifications (Sonner)</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button variant="success" onClick={() => toast.success('Success Message', { description: 'Operation completed.' })}>Success</Button>
            <Button variant="info" onClick={() => toast.info('Info Message', { description: 'Here is some information.' })}>Info</Button>
            <Button variant="warning" onClick={() => toast.warning('Warn Message', { description: 'Please review your input.' })}>Warning</Button>
            <Button variant="destructive" onClick={() => toast.error('Error Message', { description: 'Something went wrong.' })}>Error</Button>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Inline Alerts</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            <Alert variant="info">
              <Info className="size-4" />
              <AlertTitle>Info</AlertTitle>
              <AlertDescription>Informational alert message.</AlertDescription>
            </Alert>
            <Alert variant="success">
              <CheckCircle2 className="size-4" />
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>Your changes have been saved.</AlertDescription>
            </Alert>
            <Alert variant="warning">
              <TriangleAlert className="size-4" />
              <AlertTitle>Warning</AlertTitle>
              <AlertDescription>Low disk space remaining.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircle className="size-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>Failed to connect to server.</AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MessagesDemo;
