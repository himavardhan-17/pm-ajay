"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  LayoutDashboard,
  GanttChartSquare,
  PenSquare,
  Info,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const emblemUrl =
  "https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439";

const navItems = [
  { href: "/public", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/public/projects", icon: GanttChartSquare, label: "Projects" },
  { href: "/public/story-weaver", icon: PenSquare, label: "Story Weaver" },
  { href: "/public/about", icon: Info, label: "About PM-AJAY" },
];

export function PublicSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/public") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Link
          href="/public"
          className="flex items-center gap-2 font-bold text-lg text-sidebar-foreground group-data-[collapsible=icon]:hidden"
        >
          <Image
            src={emblemUrl}
            alt="Indian Emblem"
            width={36}
            height={36}
            className="animate-breathe"
          />
          <span className="font-headline">Public Portal</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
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
      </SidebarContent>
    </Sidebar>
  );
}
