'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Layers, Palette, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@nack/theme-next-pelagic';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-foreground no-underline">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm text-primary-foreground">P</span>
            <span>PELAGIC</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#pricing" className="hover:text-foreground">Pricing</a>
            <Link href="/documentation" className="hover:text-foreground">Docs</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/auth/login">Login</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/">Dashboard</Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <Badge variant="info" className="mb-4">Next.js 16 + Tailwind v4 + shadcn/ui</Badge>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Build modern Next.js dashboards with <span className="text-primary">Pelagic Theme</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          A clean, packable theme library combining a responsive Sakai-inspired layout shell with accessible shadcn/ui components.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              Explore Showcase <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/documentation">Read Documentation</Link>
          </Button>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">Core Features</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Zap className="mb-2 size-8 text-primary" />
              <CardTitle>Next.js 16 & React 19</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Built for App Router, Server Components, and standalone Docker deployments.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Palette className="mb-2 size-8 text-primary" />
              <CardTitle>Dynamic Theme Presets</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Instant Light/Dark mode, scale adjustment, and 6 Pelagic color presets via CSS variables.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Layers className="mb-2 size-8 text-primary" />
              <CardTitle>Packable Monorepo</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Pack <code className="font-mono text-xs">@nack/theme-next-pelagic</code> and reuse across any Next.js project.
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">Simple Plans</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: 'Starter', price: '$0', desc: 'Open source theme & components', items: ['Layout Shell', '25+ shadcn UI', 'Tailwind v4 Tokens'] },
            { name: 'Pro', price: '$29', desc: 'For growing product teams', items: ['Everything in Starter', 'Priority Updates', 'Docker Templates'] },
            { name: 'Enterprise', price: '$99', desc: 'Custom design system support', items: ['Everything in Pro', 'Custom Presets', 'Dedicated Support'] },
          ].map((plan) => (
            <Card key={plan.name} className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <Sparkles className="size-5 text-primary" />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{plan.desc}</p>
                <p className="mt-6 text-4xl font-bold">{plan.price}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
                <ul className="mt-6 flex flex-col gap-2.5 text-sm">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button className="mt-8 w-full" variant={plan.name === 'Pro' ? 'default' : 'outline'}>
                <ShieldCheck className="size-4" />
                Get Started
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
