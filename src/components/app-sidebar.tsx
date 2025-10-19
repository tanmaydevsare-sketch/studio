
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    Home, BookOpen, Users, Shield, Building, User, UserSquare, 
    GraduationCap, Contact, HeartHandshake, Wrench, BarChart, Globe, Ticket, Server, 
    DollarSign, UserCheck, MessageSquare, LineChart, Edit, Book, Search, 
    MonitorPlay, Users2, ShieldCheck, Mail, Calendar, Folder, BookCheck
} from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  useSidebar,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSkeleton,
} from '@/components/ui/sidebar';
import { Bot } from 'lucide-react';


const roleNavItems: Record<string, { href: string; label: string; icon: React.ElementType }[]> = {
    Superadmin: [
        { href: '/superadmin/dashboard', label: 'Dashboard', icon: Home },
        { href: '/superadmin/platform', label: 'Platform Mgt.', icon: Wrench },
        { href: '/superadmin/users', label: 'Global Users', icon: Globe },
        { href: '/superadmin/admins', label: 'Manage Admins', icon: ShieldCheck },
        { href: '/superadmin/catalog', label: 'Global Catalog', icon: BookOpen },
        { href: '/superadmin/reports', label: 'Reports', icon: BarChart },
        { href: '/superadmin/tickets', label: 'All Tickets', icon: Ticket },
        { href: '/superadmin/status', label: 'System Status', icon: Server },
        { href: '/superadmin/billing', label: 'Billing', icon: DollarSign },
    ],
    Admin: [
        { href: '/admin/dashboard', label: 'Dashboard', icon: Home },
        { href: '/admin/users', label: 'Manage Users', icon: Users },
        { href: '/admin/enrollments', label: 'Enrollments', icon: UserCheck },
        { href: '/admin/courses', label: 'Courses', icon: BookOpen },
        { href: '/admin/communication', label: 'Communication', icon: MessageSquare },
        { href: '/admin/billing', label: 'Billing', icon: DollarSign },
        { href: '/admin/grading', label: 'Grading & Certs', icon: GraduationCap },
        { href: '/admin/settings', label: 'Settings', icon: Wrench },
    ],
    Instructor: [
        { href: '/instructor/dashboard', label: 'Dashboard', icon: Home },
        { href: '/instructor/courses', label: 'My Courses', icon: BookOpen },
        { href: '/instructor/students', label: 'My Students', icon: Users },
        { href: '/instructor/assignments', label: 'My Assignments', icon: BookCheck },
        { href: '/instructor/assessments', label: 'Examinations', icon: Edit },
    ],
    'Independent Instructor': [
        { href: '/instructor/dashboard', label: 'Dashboard', icon: Home },
        { href: '/instructor/courses', label: 'My Courses', icon: BookOpen },
        { href: '/independent-instructor/students', label: 'My Students', icon: Users },
        { href: '/independent-instructor/assessments', label: 'Examinations', icon: Edit },
    ],
    Student: [
        { href: '/dashboard', label: 'My Learning', icon: Home },
        { href: '/courses', label: 'Browse Courses', icon: Book },
        { href: '/student/assignments', label: 'My Assignments', icon: BookCheck },
        { href: '/student/assessments', label: 'My Examinations', icon: Edit },
    ],
    'Independent Student': [
        { href: '/courses', label: 'Browse Courses', icon: Search },
        { href: '/independent-student/live-classes', label: 'Live Classes', icon: MonitorPlay },
        { href: '/dashboard', label: 'My Learning', icon: BookOpen },
    ],
    Parent: [
        { href: '/parent/dashboard', label: 'Dashboard', icon: Home },
        { href: '/parent/children', label: 'My Children', icon: Users2 },
        { href: '/parent/meetings', label: 'Meetings', icon: Calendar },
        { href: '/parent/messages', label: 'Messages', icon: MessageSquare },
    ],
    Staff: [
        { href: '/staff/dashboard', label: 'Dashboard', icon: Home },
        { href: '/staff/directory', label: 'Student Directory', icon: Folder },
        { href: '/staff/enrollments', label: 'Enrollments', icon: UserCheck },
        { href: '/staff/support', label: 'Student Support', icon: Wrench },
    ],
    'Technical Support': [
        { href: '/support/tickets', label: 'Tickets', icon: Ticket },
        { href: '/support/status', label: 'System Status', icon: Server },
        { href: '/support/knowledge-base', label: 'Knowledge Base', icon: Book },
    ],
};

const defaultNavItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/courses', label: 'Browse Courses', icon: BookOpen },
];


export function AppSidebar() {
  const pathname = usePathname();
  const { state: sidebarState } = useSidebar();
  const [navItems, setNavItems] = useState<{ href: string; label: string; icon: React.ElementType }[]>([]);
  const [currentRole, setCurrentRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This effect runs only on the client after hydration
    const role = localStorage.getItem('userRole');
    setCurrentRole(role);
    if (role && roleNavItems[role]) {
      setNavItems(roleNavItems[role]);
    } else {
      // Fallback or default items if no role or role not found
      setNavItems(defaultNavItems);
    }
    setIsLoading(false);
  }, []);

  const isActive = (href: string) => {
    if (href ==='#') return false;
    // Special case for dashboard to avoid matching all sub-routes
    if (href.endsWith('/dashboard') || href.endsWith('/courses')) {
        return pathname === href;
    }
    if (href !== '/' && pathname.startsWith(href)) {
      return true;
    }
    return pathname === href;
  };
  
  const isCollapsed = sidebarState === 'collapsed';

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left" className="border-r">
      <SidebarHeader className="h-16 items-center justify-center p-4">
        <Link href="/" className={cn("flex items-center gap-2 font-heading font-bold text-lg text-sidebar-primary", isCollapsed && "hidden")}>
          <Bot className="h-6 w-6 text-primary" />
          Academix
        </Link>
         <Bot className={cn("h-6 w-6 text-primary", !isCollapsed && "hidden")} />
      </SidebarHeader>
      <SidebarContent className="p-2">
            <SidebarMenu>
            {isLoading ? (
                <>
                    <SidebarMenuItem><SidebarMenuSkeleton showIcon={true} /></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuSkeleton showIcon={true} /></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuSkeleton showIcon={true} /></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuSkeleton showIcon={true} /></SidebarMenuItem>
                </>
            ) : (
                navItems.map((item) => (
                    <SidebarMenuItem key={item.label}>
                        <Link href={item.href} className="w-full">
                            <SidebarMenuButton
                                isActive={isActive(item.href)}
                                className={cn(
                                    "w-full justify-start",
                                    isCollapsed && "justify-center"
                                )}
                                tooltip={item.label}
                            >
                                <item.icon className="h-5 w-5 shrink-0" />
                                <span className={cn("truncate", isCollapsed && "hidden")}>{item.label}</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                ))
            )}
            </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
