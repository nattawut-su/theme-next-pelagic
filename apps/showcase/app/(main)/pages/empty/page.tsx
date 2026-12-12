import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@nack/theme-next-pelagic';

const EmptyPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Empty Page</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Use this page to start from scratch and place your custom content.</p>
      </CardContent>
    </Card>
  );
};

export default EmptyPage;
