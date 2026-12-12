// Layout & Providers
export { default as Layout } from './layout/layout';
export { default as AppTopbar } from './layout/AppTopbar';
export { default as AppSidebar } from './layout/AppSidebar';
export { default as AppMenu } from './layout/AppMenu';
export { default as AppMenuitem } from './layout/AppMenuitem';
export { default as AppFooter } from './layout/AppFooter';
export { default as AppConfig } from './layout/AppConfig';
export { LayoutContext, LayoutProvider } from './layout/context/layoutcontext';
export { MenuContext, MenuProvider } from './layout/context/menucontext';

// Types
export type {
  AppConfigProps,
  AppMenuItem,
  AppMenuItemProps,
  AppTopbarRef,
  ChildContainerProps,
  ColorScheme,
  CommandProps,
  LayoutConfig,
  LayoutContextProps,
  LayoutProps,
  LayoutState,
  MenuContextProps,
  MenuMode,
  MenuModel,
  ThemePreset,
} from './types/layout';

// Utilities
export { cn } from './lib/utils';

// shadcn/ui Components
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './components/ui/accordion';
export { Alert, AlertTitle, AlertDescription } from './components/ui/alert';
export { Avatar, AvatarImage, AvatarFallback } from './components/ui/avatar';
export { Badge, badgeVariants } from './components/ui/badge';
export { Button, buttonVariants, type ButtonProps } from './components/ui/button';
export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent } from './components/ui/card';
export { Checkbox } from './components/ui/checkbox';
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from './components/ui/dialog';
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from './components/ui/dropdown-menu';
export { Input } from './components/ui/input';
export { Label } from './components/ui/label';
export { Popover, PopoverTrigger, PopoverContent } from './components/ui/popover';
export { Progress } from './components/ui/progress';
export { RadioGroup, RadioGroupItem } from './components/ui/radio-group';
export { ScrollArea, ScrollBar } from './components/ui/scroll-area';
export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from './components/ui/select';
export { Separator } from './components/ui/separator';
export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription } from './components/ui/sheet';
export { Skeleton } from './components/ui/skeleton';
export { Slider } from './components/ui/slider';
export { Toaster, toast } from './components/ui/sonner';
export { Switch } from './components/ui/switch';
export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption } from './components/ui/table';
export { Tabs, TabsList, TabsTrigger, TabsContent } from './components/ui/tabs';
export { Textarea } from './components/ui/textarea';
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './components/ui/tooltip';
