'use client';

import React from 'react';
import {
  AlertCircle,
  Ban,
  BookOpen,
  Boxes,
  CircleOff,
  CreditCard,
  FileText,
  FolderTree,
  FormInput,
  Globe,
  Home,
  Image as ImageIcon,
  Layers,
  List,
  Lock,
  Menu as MenuIcon,
  MessageSquare,
  MousePointerClick,
  PanelTop,
  PieChart,
  Shapes,
  Share2,
  ShieldAlert,
  Sliders,
  Sparkles,
  Square,
  Table2,
  Type,
  Upload,
  UserCheck,
} from 'lucide-react';
import type { AppMenuItem } from '@nack/theme-next-pelagic';

export const showcaseMenu: AppMenuItem[] = [
  {
    label: 'Home',
    items: [{ label: 'Dashboard', icon: <Home className="size-4" />, to: '/' }],
  },
  {
    label: 'UI Components',
    items: [
      { label: 'Form Layout', icon: <FormInput className="size-4" />, to: '/uikit/formlayout' },
      { label: 'Input', icon: <Type className="size-4" />, to: '/uikit/input' },
      { label: 'Float Label', icon: <Sliders className="size-4" />, to: '/uikit/floatlabel' },
      { label: 'Invalid State', icon: <AlertCircle className="size-4" />, to: '/uikit/invalidstate' },
      { label: 'Button', icon: <MousePointerClick className="size-4" />, to: '/uikit/button' },
      { label: 'Table', icon: <Table2 className="size-4" />, to: '/uikit/table' },
      { label: 'List', icon: <List className="size-4" />, to: '/uikit/list' },
      { label: 'Tree', icon: <FolderTree className="size-4" />, to: '/uikit/tree' },
      { label: 'Panel', icon: <PanelTop className="size-4" />, to: '/uikit/panel' },
      { label: 'Overlay', icon: <Layers className="size-4" />, to: '/uikit/overlay' },
      { label: 'Media', icon: <ImageIcon className="size-4" />, to: '/uikit/media' },
      { label: 'Menu', icon: <MenuIcon className="size-4" />, to: '/uikit/menu' },
      { label: 'Message', icon: <MessageSquare className="size-4" />, to: '/uikit/message' },
      { label: 'File', icon: <Upload className="size-4" />, to: '/uikit/file' },
      { label: 'Chart', icon: <PieChart className="size-4" />, to: '/uikit/charts' },
      { label: 'Misc', icon: <Sparkles className="size-4" />, to: '/uikit/misc' },
    ],
  },
  {
    label: 'UI Blocks',
    items: [{ label: 'Free Blocks', icon: <Boxes className="size-4" />, to: '/blocks', badge: 'NEW' }],
  },
  {
    label: 'Utilities',
    items: [{ label: 'Lucide Icons', icon: <Shapes className="size-4" />, to: '/utilities/icons' }],
  },
  {
    label: 'Pages',
    items: [
      { label: 'Landing', icon: <Globe className="size-4" />, to: '/landing' },
      {
        label: 'Auth',
        icon: <Lock className="size-4" />,
        items: [
          { label: 'Login', icon: <UserCheck className="size-4" />, to: '/auth/login' },
          { label: 'Error', icon: <Ban className="size-4" />, to: '/auth/error' },
          { label: 'Access Denied', icon: <ShieldAlert className="size-4" />, to: '/auth/access' },
        ],
      },
      { label: 'Crud', icon: <CreditCard className="size-4" />, to: '/pages/crud' },
      { label: 'Timeline', icon: <Share2 className="size-4" />, to: '/pages/timeline' },
      { label: 'Not Found', icon: <CircleOff className="size-4" />, to: '/pages/notfound' },
      { label: 'Empty', icon: <Square className="size-4" />, to: '/pages/empty' },
    ],
  },
  {
    label: 'Get Started',
    items: [
      { label: 'Documentation', icon: <BookOpen className="size-4" />, to: '/documentation' },
      { label: 'Package Info', icon: <FileText className="size-4" />, to: '/uikit/panel' },
    ],
  },
];
