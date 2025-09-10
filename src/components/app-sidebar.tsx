'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, PlusSquare, Users, Bot, LogIn } from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from './ui/separator';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/courses', label: 'Browse Courses', icon: BookOpen },
  { href: '/create', label: 'Create Course', icon: PlusSquare },
  { href: '/roles', label: 'User Roles', icon: Users },
  { href: '/login', label: 'Login', icon: LogIn },
];

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left" className="border-r">
      <SidebarHeader className="h-16 items-center justify-center p-4">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-lg text-primary-foreground group-data-[collapsible=icon]:hidden">
          <Bot className="h-6 w-6 text-accent" />
          Academix
        </Link>
         <Bot className="h-6 w-6 text-accent hidden group-data-[collapsible=icon]:block" />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(item.href)}
                  tooltip={{
                    children: item.label,
                  }}
                  className={cn(
                    'justify-start text-sidebar-foreground/80 hover:text-sidebar-foreground',
                    isActive(item.href) && 'bg-sidebar-accent text-sidebar-accent-foreground'
                  )}
                >
                  <span>
                    <item.icon className="h-5 w-5" />
                    <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                  </span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
         <Separator className="my-2 bg-sidebar-border" />
         <div className="flex items-center gap-3 p-2 group-data-[collapsible=icon]:justify-center">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" alt="User" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <p className="text-sm font-medium text-sidebar-foreground">User Name</p>
                <p className="text-xs text-sidebar-foreground/70">user@email.com</p>
            </div>
         </div>
      </SidebarFooter>
    </Sidebar>
  );
}
