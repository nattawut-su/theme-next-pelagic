'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Button, Card } from '@nack/theme-next-pelagic';

const AccessDeniedPage = () => {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <Card className="flex max-w-md flex-col items-center p-10 text-center shadow-lg">
        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-600">
          <ShieldAlert className="size-7" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">Access Denied</h1>
        <p className="mt-2 text-sm text-muted-foreground">You do not have the necessary permissions to view this page.</p>
        <Button className="mt-6" onClick={() => router.push('/')}>
          <ArrowLeft className="size-4" />
          Go to Dashboard
        </Button>
      </Card>
    </div>
  );
};

export default AccessDeniedPage;
