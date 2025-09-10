'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    Home, BookOpen, PlusSquare, Users, LogOut, Shield, Briefcase, Building, User, UserSquare, 
    GraduationCap, Contact, HeartHandshake, Wrench, BarChart, Globe, Ticket, Server, 
    DollarSign, UserCheck, MessageSquare, LineChart, Edit, Video, Book, Star,
    Calendar, Folder, Settings, Search, MonitorPlay, Users2, ShieldCheck, Mail, Link as LinkIcon, Bot
} from 'lucide-react';
import React, { useEffect, useState } from 'react';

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

const defaultNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/courses', label: 'Browse Courses', icon: BookOpen },
  { href: '/create', label: 'Create Course', icon: PlusSquare },
  { href: '/roles', label: 'User Roles', icon: Users },
];

const roleNavItems: Record<string, { href: string; label: string; icon: React.ElementType }[]> = {
    Superadmin: [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '#', label: 'Platform Mgt.', icon: Settings },
        { href: '#', label: 'Global Users', icon: Globe },
        { href: '#', label: 'Manage Admins', icon: ShieldCheck },
        { href: '#', label: 'Manage Clients', icon: Briefcase },
        { href: '#', label: 'Global Catalog', icon: BookOpen },
        { href: '#', label: 'Reports', icon: BarChart },
        { href: '#', label: 'All Tickets', icon: Ticket },
        { href: '#', label: 'System Status', icon: Server },
        { href: '#', label: 'Billing', icon: DollarSign },
    ],
    Client: [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '#', label: 'My Admins', icon: ShieldCheck },
        { href: '#', label: 'Reports', icon: BarChart },
        { href: '#', label: 'Billing', icon: DollarSign },
    ],
    Admin: [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '#', label: 'Manage Users', icon: Users },
        { href: '#', label: 'Enrollments', icon: UserCheck },
        { href: '/courses', label: 'Course Catalog', icon: BookOpen },
        { href: '#', label: 'Communication', icon: MessageSquare },
        { href: '#', label: 'Analytics', icon: LineChart },
        { href: '#', label: 'Reports', icon: BarChart },
        { href: '#', label: 'Billing', icon: DollarSign },
        { href: '#', label: 'Grading & Certs', icon: GraduationCap },
    ],
    Instructor: [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '/create', label: 'My Courses', icon: BookOpen },
        { href: '#', label: 'Assessments', icon: Edit },
        { href: '#', label: 'Live Classes', icon: Video },
        { href: '#', label: 'My Students', icon: Users },
        { href: '#', label: 'Grading & Certs', icon: GraduationCap },
        { href: '#', label: 'Communication', icon: MessageSquare },
        { href: '#', label: 'Analytics', icon: LineChart },
        { href: '#', label: 'Support', icon: Wrench },
    ],
    'Independent Instructor': [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '/create', label: 'My Courses', icon: BookOpen },
        { href: '#', label: 'My Website', icon: Globe },
        { href: '#', label: 'Marketing Tools', icon: Star },
        { href: '#', label: 'Live Classes', icon: Video },
        { href: '#', label: 'My Students', icon: Users },
        { href: '#', label: 'Assessments', icon: Edit },
        { href: '#', label: 'Communication', icon: MessageSquare },
        { href: '#', label: 'Billing', icon: DollarSign },
        { href: '#', label: 'Analytics', icon: LineChart },
    ],
    Student: [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '/courses', label: 'My Courses', icon: Book },
        { href: '#', label: 'Live Classes', icon: Video },
        { href: '#', label: 'My Progress', icon: LineChart },
        { href: '#', label: 'My Assessments', icon: Edit },
        { href: '#', label: 'My Schedule', icon: Calendar },
        { href: '/courses', label: 'Course Catalog', icon: Search },
        { href: '#', label: 'Recommended Links', icon: LinkIcon },
        { href: '#', label: 'Communication', icon: Mail },
        { href: '#', label: 'Support', icon: Wrench },
    ],
    'Independent Student': [
        { href: '/courses', label: 'Browse Courses', icon: Search },
        { href: '#', label: 'Live Classes', icon: MonitorPlay },
        { href: '/dashboard', label: 'My Learning', icon: BookOpen },
    ],
    Parent: [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '#', label: 'My Children', icon: Users2 },
        { href: '#', label: 'Progress', icon: LineChart },
        { href: '#', label: 'Meetings', icon: Calendar },
        { href: '#', label: 'Messages', icon: Mail },
    ],
    Staff: [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '#', label: 'Enrollments', icon: UserCheck },
        { href: '#', label: 'Student Directory', icon: Folder },
        { href: '#', label: 'Student Support', icon: Wrench },
    ],
    'Technical Support': [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '#', label: 'Tickets', icon: Ticket },
        { href: '#', label: 'System Status', icon: Server },
        { href: '#', label: 'Knowledge Base', icon: Book },
    ],
};


export function AppSidebar() {
  const pathname = usePathname();
  const [navItems, setNavItems] = useState(defaultNavItems);
  const [currentRole, setCurrentRole] = useState<string | null>(null);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setCurrentRole(role);
    if (role && roleNavItems[role]) {
      setNavItems(roleNavItems[role]);
    } else {
      setNavItems(defaultNavItems);
    }
  }, [pathname]); // Rerender on path change to re-check role

  const isActive = (href: string) => {
    if (href ==='#') return false;
    return pathname === href;
  };

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left" className="border-r">
      <SidebarHeader className="h-16 items-center justify-center p-4">
        <Link href="/" className="flex items-center gap-2 font-heading font-bold text-lg text-primary-foreground group-data-[collapsible=icon]:hidden">
          <Bot className="h-6 w-6 text-primary" />
          Academix
        </Link>
         <Bot className="h-6 w-6 text-primary hidden group-data-[collapsible=icon]:block" />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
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
              <AvatarFallback>{currentRole ? currentRole.charAt(0) : 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <p className="text-sm font-medium text-sidebar-foreground">{currentRole || 'User'}</p>
                <p className="text-xs text-sidebar-foreground/70">{currentRole ? `${currentRole.toLowerCase().replace(/\s/g, '.')}@academix.com` : 'user@email.com'}</p>
            </div>
         </div>
         <Link href="/login" passHref>
            <SidebarMenuButton
              asChild
              onClick={() => localStorage.removeItem('userRole')}
              className="justify-start mt-2"
            >
              <span>
                <LogOut className="h-5 w-5" />
                <span className="group-data-[collapsible=icon]:hidden">Logout</span>
              </span>
            </SidebarMenuButton>
         </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
