'use client';

import React, { useState } from 'react';
import {
  Activity, AlertCircle, Archive, ArrowRight, Bell, BookOpen, Calendar, Check, ChevronDown,
  Clock, Code, Compass, Copy, CreditCard, Database, Download, Edit, Eye, FileText, Filter,
  Folder, Globe, Heart, Home, Image, Inbox, Info, Layers, LayoutGrid, Link, Lock, Mail,
  MapPin, Menu, MessageSquare, Moon, MoreVertical, Package, Palette, Plus, Search, Settings,
  Share2, Shield, ShoppingCart, Sparkles, Star, Sun, Trash2, Upload, User, Users, Zap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Input, toast } from '@nack/theme-next-pelagic';

const ICONS = [
  { name: 'Activity', Icon: Activity },
  { name: 'AlertCircle', Icon: AlertCircle },
  { name: 'Archive', Icon: Archive },
  { name: 'ArrowRight', Icon: ArrowRight },
  { name: 'Bell', Icon: Bell },
  { name: 'BookOpen', Icon: BookOpen },
  { name: 'Calendar', Icon: Calendar },
  { name: 'Check', Icon: Check },
  { name: 'ChevronDown', Icon: ChevronDown },
  { name: 'Clock', Icon: Clock },
  { name: 'Code', Icon: Code },
  { name: 'Compass', Icon: Compass },
  { name: 'Copy', Icon: Copy },
  { name: 'CreditCard', Icon: CreditCard },
  { name: 'Database', Icon: Database },
  { name: 'Download', Icon: Download },
  { name: 'Edit', Icon: Edit },
  { name: 'Eye', Icon: Eye },
  { name: 'FileText', Icon: FileText },
  { name: 'Filter', Icon: Filter },
  { name: 'Folder', Icon: Folder },
  { name: 'Globe', Icon: Globe },
  { name: 'Heart', Icon: Heart },
  { name: 'Home', Icon: Home },
  { name: 'Image', Icon: Image },
  { name: 'Inbox', Icon: Inbox },
  { name: 'Info', Icon: Info },
  { name: 'Layers', Icon: Layers },
  { name: 'LayoutGrid', Icon: LayoutGrid },
  { name: 'Link', Icon: Link },
  { name: 'Lock', Icon: Lock },
  { name: 'Mail', Icon: Mail },
  { name: 'MapPin', Icon: MapPin },
  { name: 'Menu', Icon: Menu },
  { name: 'MessageSquare', Icon: MessageSquare },
  { name: 'Moon', Icon: Moon },
  { name: 'MoreVertical', Icon: MoreVertical },
  { name: 'Package', Icon: Package },
  { name: 'Palette', Icon: Palette },
  { name: 'Plus', Icon: Plus },
  { name: 'Search', Icon: Search },
  { name: 'Settings', Icon: Settings },
  { name: 'Share2', Icon: Share2 },
  { name: 'Shield', Icon: Shield },
  { name: 'ShoppingCart', Icon: ShoppingCart },
  { name: 'Sparkles', Icon: Sparkles },
  { name: 'Star', Icon: Star },
  { name: 'Sun', Icon: Sun },
  { name: 'Trash2', Icon: Trash2 },
  { name: 'Upload', Icon: Upload },
  { name: 'User', Icon: User },
  { name: 'Users', Icon: Users },
  { name: 'Zap', Icon: Zap },
];

const IconsPage = () => {
  const [search, setSearch] = useState('');
  const filtered = ICONS.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));

  const copyImport = (name: string) => {
    navigator.clipboard.writeText(`<${name} className="size-4" />`);
    toast.success(`Copied <${name} />`);
  };

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>Lucide Icons</CardTitle>
        <div className="relative w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search icons..." className="pl-9" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {filtered.map(({ name, Icon }) => (
            <button
              key={name}
              type="button"
              onClick={() => copyImport(name)}
              className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center transition-colors hover:bg-accent cursor-pointer"
            >
              <Icon className="size-6 text-foreground" />
              <span className="text-xs text-muted-foreground">{name}</span>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default IconsPage;
