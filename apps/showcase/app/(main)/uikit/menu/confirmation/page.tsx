import React from 'react';
import Link from 'next/link';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@nack/theme-next-pelagic';

const ConfirmationDemo = () => {
  return (
    <Card>
      <CardHeader><CardTitle>Confirmation Step</CardTitle></CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-sm text-muted-foreground">Review and confirm your reservation details.</p>
        <div className="flex gap-2">
          <Button asChild variant="outline"><Link href="/uikit/menu">Back to Steps</Link></Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ConfirmationDemo;
