'use client';

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@nack/theme-next-pelagic';

const PanelDemo = () => {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Accordion</CardTitle></CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="item-1">
              <AccordionItem value="item-1">
                <AccordionTrigger>Header I</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Header II</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Header III</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Tabs & Separator</CardTitle></CardHeader>
          <CardContent>
            <Tabs defaultValue="tab1">
              <TabsList>
                <TabsTrigger value="tab1">Header I</TabsTrigger>
                <TabsTrigger value="tab2">Header II</TabsTrigger>
                <TabsTrigger value="tab3">Header III</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1" className="pt-3 text-sm text-muted-foreground">
                First tab content with clean shadcn/ui styling.
              </TabsContent>
              <TabsContent value="tab2" className="pt-3 text-sm text-muted-foreground">
                Second tab content powered by Radix Tabs.
              </TabsContent>
              <TabsContent value="tab3" className="pt-3 text-sm text-muted-foreground">
                Third tab content with full keyboard navigation.
              </TabsContent>
            </Tabs>
            <Separator className="my-5" />
            <p className="text-xs text-muted-foreground">Separated section below the tabs.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PanelDemo;
