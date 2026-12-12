'use client';

import React, { useState } from 'react';
import { CheckCircle2, Globe, ShieldCheck } from 'lucide-react';
import { Badge, Button, Card, Checkbox, Input, Label } from '@nack/theme-next-pelagic';
import BlockViewer from '@/demo/components/BlockViewer';

const BlocksPage = () => {
  const [checked, setChecked] = useState(false);

  const heroCode = `<div className="grid items-center gap-8 md:grid-cols-2">
  <div>
    <h1 className="text-4xl font-bold">Create the screens your visitors deserve</h1>
    <p className="mt-4 text-muted-foreground">Built with Pelagic Theme and shadcn/ui.</p>
    <div className="mt-6 flex gap-3">
      <Button>Learn More</Button>
      <Button variant="outline">Live Demo</Button>
    </div>
  </div>
</div>`;

  const signInCode = `<Card className="mx-auto max-w-md p-6">
  <h2 className="text-2xl font-bold">Welcome Back</h2>
  <div className="mt-4 grid gap-4">
    <Input type="email" placeholder="Email address" />
    <Input type="password" placeholder="Password" />
    <Button className="w-full">Sign In</Button>
  </div>
</Card>`;

  return (
    <div className="flex flex-col gap-6">
      <BlockViewer header="Hero Section" code={heroCode} free>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <Badge variant="info" className="mb-3">Pelagic Block</Badge>
            <h2 className="text-3xl font-bold text-foreground">
              Create the screens your <span className="text-primary">visitors deserve to see</span>
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Clean responsive sections powered by Tailwind CSS v4 tokens and shadcn/ui primitives.
            </p>
            <div className="mt-6 flex gap-3">
              <Button>Learn More</Button>
              <Button variant="outline">Live Demo</Button>
            </div>
          </div>
          <div className="flex h-48 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Globe className="size-16" />
          </div>
        </div>
      </BlockViewer>

      <BlockViewer header="Feature Grid" code="<FeatureGrid />" free>
        <div className="grid gap-6 text-center md:grid-cols-3">
          {[
            { title: 'Built for Developers', desc: 'TypeScript first, zero Sass overhead.' },
            { title: 'Accessible by Default', desc: 'Backed by Radix UI primitives.' },
            { title: 'Theme Ready', desc: 'Instant dark mode and color presets.' },
          ].map((f) => (
            <div key={f.title} className="flex flex-col items-center gap-2 rounded-lg border p-5">
              <CheckCircle2 className="size-8 text-primary" />
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-xs text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </BlockViewer>

      <BlockViewer header="Sign-In Card" code={signInCode} free>
        <Card className="mx-auto max-w-md p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="size-6 text-primary" />
            <h3 className="text-xl font-bold">Welcome Back</h3>
          </div>
          <div className="flex flex-col gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="block-email">Email</Label>
              <Input id="block-email" type="email" placeholder="Email address" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="block-pass">Password</Label>
              <Input id="block-pass" type="password" placeholder="Password" />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="block-remember" checked={checked} onCheckedChange={(v) => setChecked(Boolean(v))} />
              <Label htmlFor="block-remember" className="font-normal">Remember me</Label>
            </div>
            <Button className="w-full">Sign In</Button>
          </div>
        </Card>
      </BlockViewer>
    </div>
  );
};

export default BlocksPage;
