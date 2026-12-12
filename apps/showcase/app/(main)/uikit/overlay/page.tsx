'use client';

import React, { useState } from 'react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
} from '@nack/theme-next-pelagic';

const OverlayDemo = () => {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Dialog & Confirmation</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>Open Dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Pelagic Dialog</DialogTitle>
                  <DialogDescription>This modal is built on Radix Dialog and Tailwind CSS v4.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button
                    onClick={() => {
                      setDialogOpen(false);
                      toast.success('Confirmed!');
                    }}
                  >
                    Confirm
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Open Popover</Button>
              </PopoverTrigger>
              <PopoverContent>
                <h4 className="font-semibold">Popover Info</h4>
                <p className="mt-1 text-sm text-muted-foreground">Lightweight floating content anchored to the trigger button.</p>
              </PopoverContent>
            </Popover>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Sheet (Sidebar) & Tooltip</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            {(['left', 'right', 'top', 'bottom'] as const).map((side) => (
              <Sheet key={side}>
                <SheetTrigger asChild>
                  <Button variant="secondary" className="capitalize">{side}</Button>
                </SheetTrigger>
                <SheetContent side={side}>
                  <SheetHeader>
                    <SheetTitle className="capitalize">{side} Sheet</SheetTitle>
                    <SheetDescription>Slide-over drawer panel from the {side}.</SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>
            ))}

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover Tooltip</Button>
              </TooltipTrigger>
              <TooltipContent>Tooltip powered by Radix UI</TooltipContent>
            </Tooltip>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OverlayDemo;
