"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { FC, ReactNode } from "react";
import {
  LayoutDashboard,
  Map,
  MessageSquareWarning,
  PenSquare,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/public", icon: LayoutDashboard, label: "Projects" },
  { href: "/public/map", icon: Map, label: "Project Map" },
  { href: "/public/story-weaver", icon: Wand2, label: "AI Story Weaver" },
  { href: "/public/grievance", icon: MessageSquareWarning, label: "File Grievance" },
];

const emblemUrl =
  "https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439";

export const PublicLayout: FC<{ children: ReactNode }> = ({ children }) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return href === '/public' ? pathname === href : pathname.startsWith(href);
  };
  
  const getPageTitle = () => {
    if (pathname.startsWith('/public/projects/')) return "Project Details";
    const activeItem = navItems.find(item => isActive(item.href));
    return activeItem?.label || 'Public Portal';
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-background md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/public" className="flex items-center gap-2 font-semibold text-primary">
              <Image
                src={emblemUrl}
                alt="Indian Emblem"
                width={32}
                height={32}
              />
              <span className="font-headline">Public Portal</span>
            </Link>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${isActive(item.href) ? "bg-muted text-primary" : ""}`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
           <div className="w-full flex-1">
             <h1 className="text-lg font-semibold md:text-xl font-headline">
                { getPageTitle() }
            </h1>
          </div>
          <Button asChild>
            <Link href="/login">Admin Login</Link>
          </Button>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-muted/40">
          {children}
        </main>
      </div>
    </div>
  );
};
