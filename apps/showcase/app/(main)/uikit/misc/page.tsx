'use client';

import React, { useEffect, useState } from 'react';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Progress,
  Skeleton,
} from '@nack/theme-next-pelagic';

const MiscDemo = () => {
  const [progress, setProgress] = useState(25);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 10 : prev + 15));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader><CardTitle>ProgressBar</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <Progress value={progress} />
            <Progress value={68} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Badges</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader><CardTitle>Avatars</CardTitle></CardHeader>
          <CardContent className="flex items-center gap-4">
            <Avatar className="size-12">
              <AvatarImage src="/demo/images/avatar/amyelsner.png" alt="Amy" />
              <AvatarFallback>AE</AvatarFallback>
            </Avatar>
            <Avatar className="size-10">
              <AvatarImage src="/demo/images/avatar/onyamalimba.png" alt="Onyama" />
              <AvatarFallback>OL</AvatarFallback>
            </Avatar>
            <Avatar className="size-9">
              <AvatarFallback>PL</AvatarFallback>
            </Avatar>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Skeleton</CardTitle></CardHeader>
          <CardContent className="flex items-center gap-4">
            <Skeleton className="size-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MiscDemo;
