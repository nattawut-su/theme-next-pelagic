'use client';

import React, { useContext } from 'react';
import { Minus, Plus, Sun, Moon } from 'lucide-react';
import { LayoutContext } from './context/layoutcontext';
import type { AppConfigProps, ColorScheme, MenuMode, ThemePreset } from '@/types/layout';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const THEME_PRESETS: {
  id: ThemePreset;
  label: string;
  topbarColor: string;
  primaryColor: string;
}[] = [
  { id: 'pelagic', label: 'Pelagic Blue', topbarColor: '#0369a1', primaryColor: '#0284c7' },
  { id: 'teal', label: 'Teal Reef', topbarColor: '#0f766e', primaryColor: '#0d9488' },
  { id: 'indigo', label: 'Deep Indigo', topbarColor: '#4338ca', primaryColor: '#4f46e5' },
  { id: 'emerald', label: 'Emerald', topbarColor: '#047857', primaryColor: '#059669' },
  { id: 'amber', label: 'Amber Sun', topbarColor: '#b45309', primaryColor: '#d97706' },
  { id: 'rose', label: 'Coral Rose', topbarColor: '#be123c', primaryColor: '#e11d48' },
];

const LayoutPreviewLogo = ({ topbarColor, primaryColor }: { topbarColor: string; primaryColor: string }) => (
  <span
    className="flex h-7 w-10 shrink-0 flex-col overflow-hidden rounded border border-border/80 bg-background shadow-2xs"
    aria-hidden="true"
  >
    {/* Topbar */}
    <span className="h-2 w-full" style={{ backgroundColor: topbarColor }} />
    {/* Body: Sidebar + Content */}
    <span className="flex flex-1 gap-0.5 p-0.5">
      <span className="flex w-3 flex-col gap-0.5 rounded-[2px] bg-muted p-0.5">
        <span className="h-1 w-full rounded-[1px]" style={{ backgroundColor: primaryColor }} />
        <span className="h-0.5 w-full rounded-[1px] bg-muted-foreground/30" />
      </span>
      <span className="flex flex-1 flex-col justify-between p-0.5">
        <span className="h-0.5 w-3/4 rounded-[1px] bg-muted-foreground/30" />
        <span className="h-1.5 w-3 self-end rounded-[1px]" style={{ backgroundColor: primaryColor }} />
      </span>
    </span>
  </span>
);

const AppConfig = ({ simple = false }: AppConfigProps) => {
  const scales = [12, 13, 14, 15, 16];
  const { layoutConfig, setLayoutConfig, layoutState, setLayoutState } = useContext(LayoutContext);

  const onConfigSidebarHide = (open: boolean) => {
    setLayoutState((prev) => ({ ...prev, configSidebarVisible: open }));
  };

  const changeMenuMode = (mode: MenuMode) => {
    setLayoutConfig((prev) => ({ ...prev, menuMode: mode }));
    setLayoutState((prev) => ({
      ...prev,
      overlayMenuActive: false,
      staticMenuDesktopInactive: false,
      staticMenuMobileActive: false,
    }));
  };

  const changeColorScheme = (colorScheme: ColorScheme) => {
    setLayoutConfig((prev) => ({ ...prev, colorScheme }));
  };

  const changeTheme = (theme: ThemePreset) => {
    setLayoutConfig((prev) => ({ ...prev, theme }));
  };

  const decrementScale = () => {
    setLayoutConfig((prev) => ({ ...prev, scale: Math.max(12, prev.scale - 1) }));
  };

  const incrementScale = () => {
    setLayoutConfig((prev) => ({ ...prev, scale: Math.min(16, prev.scale + 1) }));
  };

  return (
    <Sheet open={layoutState.configSidebarVisible} onOpenChange={onConfigSidebarHide}>
      <SheetContent side="right" className="w-80 overflow-y-auto p-6">
        <SheetHeader className="p-0 pb-4">
          <SheetTitle>Theme Configurator</SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-6">
          <div>
            <h5 className="mb-3 text-sm font-semibold text-foreground">Scale</h5>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={decrementScale}
                disabled={layoutConfig.scale === scales[0]}
                aria-label="Decrease scale"
              >
                <Minus className="size-4" />
              </Button>
              <div className="flex flex-1 items-center justify-center gap-1.5">
                {scales.map((item) => (
                  <span
                    key={item}
                    className={cn(
                      'size-2.5 rounded-full transition-colors',
                      item === layoutConfig.scale ? 'bg-primary' : 'bg-muted-foreground/30'
                    )}
                  />
                ))}
              </div>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={incrementScale}
                disabled={layoutConfig.scale === scales[scales.length - 1]}
                aria-label="Increase scale"
              >
                <Plus className="size-4" />
              </Button>
            </div>
          </div>

          {!simple && (
            <div>
              <h5 className="mb-3 text-sm font-semibold text-foreground">Menu Type</h5>
              <RadioGroup value={layoutConfig.menuMode} onValueChange={(v) => changeMenuMode(v as MenuMode)} className="flex gap-4">
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="static" id="mode-static" />
                  <Label htmlFor="mode-static">Static</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="overlay" id="mode-overlay" />
                  <Label htmlFor="mode-overlay">Overlay</Label>
                </div>
              </RadioGroup>
            </div>
          )}

          <div>
            <h5 className="mb-3 text-sm font-semibold text-foreground">Color Scheme</h5>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant={layoutConfig.colorScheme === 'light' ? 'default' : 'outline'}
                size="sm"
                onClick={() => changeColorScheme('light')}
              >
                <Sun className="size-4" />
                Light
              </Button>
              <Button
                type="button"
                variant={layoutConfig.colorScheme === 'dark' ? 'default' : 'outline'}
                size="sm"
                onClick={() => changeColorScheme('dark')}
              >
                <Moon className="size-4" />
                Dark
              </Button>
            </div>
          </div>

          <div>
            <h5 className="mb-1 text-sm font-semibold text-foreground">Color Preset</h5>
            <p className="mb-3 text-xs text-muted-foreground">Topbar, active sidebar &amp; primary accents</p>
            <div className="grid grid-cols-2 gap-2">
              {THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => changeTheme(preset.id)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-lg border p-2 text-left text-xs font-medium transition-colors cursor-pointer',
                    layoutConfig.theme === preset.id ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:bg-accent'
                  )}
                >
                  <LayoutPreviewLogo topbarColor={preset.topbarColor} primaryColor={preset.primaryColor} />
                  <span className="truncate">{preset.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default AppConfig;
