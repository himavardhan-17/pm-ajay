"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { FC, ReactNode } from "react";
import {
  LogOut,
  Settings,
  PanelLeft,
  LayoutDashboard,
  FileText,
  GanttChartSquare,
  Hammer,
  Users,
  BrainCircuit,
  Info,
} from "lucide-react";

import { Button } from "@/components/ui/button";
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
import Image from "next/image";

type AgencyDashboardNavProps = {
  children: ReactNode;
};

const navItems = [
  { href: "/agency/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/agency/tenders", icon: Hammer, label: "Tenders" },
  { href: "/agency/workers", icon: Users, label: "Workers" },
  { href: "/agency/reports", icon: FileText, label: "Reports" },
  { href: "/agency/competitor-analysis", icon: BrainCircuit, label: "Analyze" },
  { href: "/agency/about", icon: Info, label: "About" },
];

export const AgencyDashboardNav: FC<AgencyDashboardNavProps> = ({ children }) => {
  const pathname = usePathname();
  const agencyLogo = PlaceHolderImages.find(img => img.id === 'agency-logo-1');

  const isActive = (href: string) => {
    // This logic ensures that the 'Dashboard' link is only active for the main dashboard page
    // and not for its subpages like project details.
    if (href === '/agency/dashboard') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };
  
  const getPageTitle = () => {
    // Sort items by href length descending to match specific paths first
    const sortedNavItems = [...navItems].sort((a, b) => b.href.length - a.href.length);
    const activeItem = sortedNavItems.find(item => pathname.startsWith(item.href));
    
    // Handle dynamic routes
    if (pathname.includes('/agency/dashboard/PROJ')) return "Project Details";
    if (pathname.includes('/agency/tenders/TND')) return "Tender Details";

    return activeItem?.label || 'Dashboard';
  }

  const NavContent = () => (
     <nav className="flex flex-col gap-2">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-gray-400 transition-all hover:text-white ${isActive(item.href) ? "bg-gray-700 text-white" : ""}`}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      {/* Sidebar */}
      <div className="hidden border-r bg-gray-900 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/agency/dashboard" className="flex items-center gap-2 font-semibold text-white">
              <Image
                src="https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439"
                alt="Agency Logo"
                width={32}
                height={32}
                className="animate-breathe"
              />
              <span>Agency Portal</span>
            </Link>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <NavContent />
          </div>
          <div className="mt-auto p-4">
             <Button size="sm" className="w-full" asChild>
                <Link href="/login">
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col">
        {/* Header */}
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col bg-gray-900 text-white p-0">
                <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                    <Link href="/agency/dashboard" className="flex items-center gap-2 font-semibold text-white">
                        <Image
                          src="https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439"
                          alt="Agency Logo"
                          width={32}
                          height={32}
                          className="animate-breathe"
                        />
                        <span>Agency Portal</span>
                    </Link>
                </div>
                <div className="flex-1 overflow-auto py-2 px-4">
                    <NavContent />
                </div>
            </SheetContent>
          </Sheet>

          <div className="w-full flex-1">
             <h1 className="text-lg font-semibold md:text-xl font-headline">
                { getPageTitle() }
            </h1>
          </div>

          <ModeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <Avatar>
                    {agencyLogo && <AvatarImage src={agencyLogo.imageUrl} alt="Agency Logo" data-ai-hint={agencyLogo.imageHint}/>}
                    <AvatarFallback>IB</AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>InfraBuilders Ltd.</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/login">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page Content */}
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-muted/40">
          {children}
        </main>
      </div>
    </div>
  );
};
