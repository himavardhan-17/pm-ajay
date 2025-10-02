"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { FC, ReactNode } from "react";
import {
  PanelLeft,
  Search,
  GanttChartSquare,
  Globe,
  Wand2,
  Building2,
  Scale,
  ShieldQuestion,
  Home,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type PublicLayoutProps = {
  children: ReactNode;
};

const navItems = [
  { href: "/public", icon: Home, label: "Public Projects" },
  { href: "/public/map", icon: Globe, label: "Project Map" },
  { href: "/public/agencies", icon: Building2, label: "Agencies" },
  { href: "/public/compare", icon: Scale, label: "Compare Projects" },
  { href: "/public/grievance", icon: ShieldQuestion, label: "Submit Grievance" },
  { href: "/public/story-weaver", icon: Wand2, label: "AI Story Weaver" },
];

export default function PublicLayout({ children }: PublicLayoutProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/public") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };
  
  const getPageTitle = () => {
    const sortedNavItems = [...navItems].sort((a, b) => b.href.length - a.href.length);
    const activeItem = sortedNavItems.find(item => pathname.startsWith(item.href));
    
    if (pathname.includes('/public/projects/')) return "Project Details";
    if (pathname.includes('/public/agencies/')) return "Agency Details";

    return activeItem?.label || 'Public Portal';
  }

  const NavContent = () => (
     <nav className="flex flex-col gap-2">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-400 transition-all hover:text-white",
              isActive(item.href) ? "bg-gray-700 text-white" : ""
          )}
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
            <Link href="/public" className="flex items-center gap-2 font-semibold text-white">
              <Image
                src="https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439"
                alt="Emblem"
                width={32}
                height={32}
                className="animate-breathe"
              />
              <span>Public Portal</span>
            </Link>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <NavContent />
          </div>
          <div className="mt-auto p-4">
             <Button size="sm" variant="secondary" className="w-full" asChild>
                <Link href="/login">
                    Admin Login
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
                    <Link href="/public" className="flex items-center gap-2 font-semibold text-white">
                         <Image
                            src="https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439"
                            alt="Emblem"
                            width={32}
                            height={32}
                            className="animate-breathe"
                        />
                        <span>Public Portal</span>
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
        </header>

        {/* Page Content */}
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-muted/40">
          {children}
        </main>
      </div>
    </div>
  );
};
