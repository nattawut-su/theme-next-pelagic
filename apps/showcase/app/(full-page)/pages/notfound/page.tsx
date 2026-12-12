import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { Button, Card } from '@nack/theme-next-pelagic';

const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <Card className="flex max-w-md flex-col items-center p-10 text-center shadow-lg">
        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Compass className="size-7" />
        </div>
        <span className="text-5xl font-bold text-primary">404</span>
        <h1 className="mt-2 text-2xl font-bold text-foreground">Not Found</h1>
        <p className="mt-2 text-sm text-muted-foreground">Requested resource is not available.</p>
        <Button asChild className="mt-6">
          <Link href="/">
            <ArrowLeft className="size-4" />
            Go to Dashboard
          </Link>
        </Button>
      </Card>
    </div>
  );
};

export default NotFoundPage;
