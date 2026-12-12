'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { Button, Card } from '@nack/theme-next-pelagic';

const ErrorPage = () => {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <Card className="flex max-w-md flex-col items-center p-10 text-center shadow-lg">
        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-destructive/15 text-destructive">
          <AlertTriangle className="size-7" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">Error Occurred</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong. Requested resource is not available.</p>
        <Button className="mt-6" onClick={() => router.push('/')}>
          <ArrowLeft className="size-4" />
          Go to Dashboard
        </Button>
      </Card>
    </div>
  );
};

export default ErrorPage;
