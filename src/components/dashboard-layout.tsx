"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { FC, ReactNode } from "react";
import {
  TrendingUp,
  Heart,
  Users,
  FileText,
  GanttChartSquare,
  Globe,
  LayoutDashboard,
  LogOut,
  Map,
  PanelLeft,
  Search,
  Settings,
  ShieldAlert,
  Zap,
  Hammer,
  Palette,
  Lightbulb,
} from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ModeToggle } from "./mode-toggle";

type DashboardLayoutProps = {
  children: ReactNode;
};

const emblemUrl =
  "https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/projects", icon: GanttChartSquare, label: "Projects" },
  { href: "/dashboard/agencies", icon: Users, label: "Agencies" },
  { href: "/dashboard/funds", icon: TrendingUp, label: "Fund Flow" },
  { href: "/dashboard/tenders", icon: Hammer, label: "Tenders" },
  { href: "/dashboard/map", icon: Globe, label: "Geospatial Map" },
];

const aiTools = [
  { href: "/dashboard/predictive-analysis", icon: Zap, label: "Predictive Analysis" },
  { href: "/dashboard/sentiment-analysis", icon: Heart, label: "Sentiment Analysis" },
  { href: "/dashboard/resource-allocation", icon: Users, label: "Resource Allocation" },
  { href: "/dashboard/cultural-analysis", icon: Palette, label: "Cultural Analysis" },
  { href: "/dashboard/economic-synergy", icon: Lightbulb, label: "Economic Synergy" },
];

const otherRoutes = [
  { href: "/dashboard/reports", icon: FileText, label: "Reports" },
  { href: "/dashboard/grievances", icon: ShieldAlert, label: "Grievances" },
  { href: "/public", icon: Globe, label: "Public Portal" },
];

export const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar-1");

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const SidebarNav = ({ items }: { items: typeof navItems }) => (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            href={item.href}
            isActive={isActive(item.href)}
            icon={<item.icon />}
            tooltip={{ children: item.label }}
          >
            {item.label}
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );

  const getPageTitle = () => {
    const allRoutes = [...navItems, ...aiTools, ...otherRoutes];
    const currentRoute = allRoutes.find(
      (item) => pathname.startsWith(item.href) && item.href !== "/dashboard"
    );

    if (pathname.includes("/dashboard/tenders/")) {
      return "Tender Details";
    }

    if (currentRoute) return currentRoute.label;

    return "Dashboard";
  };

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="icon">
        <SidebarHeader className="p-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 font-bold text-lg text-sidebar-foreground group-data-[collapsible=icon]:hidden"
          >
            <Image
              src={emblemUrl}
              alt="Indian Emblem"
              width={36}
              height={36}
              className="animate-breathe"
            />
            <span className="font-headline">PM-AJAY</span>
          </Link>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <div className="mb-4">
            <SidebarNav items={navItems} />
          </div>
          <div className="mb-4">
            <p className="px-4 py-2 text-xs text-sidebar-foreground/50 group-data-[collapsible=icon]:hidden">
              AI Tools
            </p>
            <SidebarNav items={aiTools} />
          </div>
          <div className="mb-4">
            <p className="px-4 py-2 text-xs text-sidebar-foreground/50 group-data-[collapsible=icon]:hidden">
              General
            </p>
            <SidebarNav items={otherRoutes} />
          </div>
        </SidebarContent>
        <SidebarFooter className="p-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/login" icon={<LogOut />} tooltip={{ children: "Logout" }}>
                Logout
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <div className="flex flex-col flex-1">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <nav className="flex items-center gap-4">
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <PanelLeft className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="w-72 p-0 bg-sidebar text-sidebar-foreground"
                >
                  <SidebarHeader className="p-4">
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 font-bold text-lg text-sidebar-foreground"
                    >
                      <Image
                        src={emblemUrl}
                        alt="Indian Emblem"
                        width={36}
                        height={36}
                        className="animate-breathe"
                      />
                      <span className="font-headline">PM-AJAY</span>
                    </Link>
                  </SidebarHeader>
                  <SidebarContent className="p-2">
                    <SidebarNav items={navItems} />
                    <p className="px-4 py-2 text-xs text-sidebar-foreground/50">AI Tools</p>
                    <SidebarNav items={aiTools} />
                    <p className="px-4 py-2 text-xs text-sidebar-foreground/50">General</p>
                    <SidebarNav items={otherRoutes} />
                  </SidebarContent>
                </SheetContent>
              </Sheet>
            </div>
            <div className="hidden md:block">
              <h1 className="text-lg font-semibold md:text-xl font-headline">
                {getPageTitle()}
              </h1>
            </div>
          </nav>
          <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <form className="ml-auto flex-1 sm:flex-initial">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search projects..."
                  className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]"
                />
              </div>
            </form>
            <ModeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-8 w-8">
                    {userAvatar && (
                      <AvatarImage
                        src={userAvatar.imageUrl}
                        alt="User avatar"
                        data-ai-hint={userAvatar.imageHint}
                      />
                    )}
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Admin Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/public" className="flex items-center">
                    <Globe className="mr-2 h-4 w-4" />
                    <span>Public Portal</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/login" className="flex items-center">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <SidebarInset>
          <main className="flex-1 p-4 md:p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};
