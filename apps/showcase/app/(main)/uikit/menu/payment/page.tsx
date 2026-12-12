import React from 'react';
import Link from 'next/link';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@nack/theme-next-pelagic';

const PaymentDemo = () => {
  return (
    <Card>
      <CardHeader><CardTitle>Payment Step</CardTitle></CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-sm text-muted-foreground">Payment details step in the menu wizard.</p>
        <div className="flex gap-2">
          <Button asChild variant="outline"><Link href="/uikit/menu">Back to Steps</Link></Button>
          <Button asChild><Link href="/uikit/menu/confirmation">Next: Confirmation</Link></Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PaymentDemo;
