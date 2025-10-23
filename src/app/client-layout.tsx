
'use client';

import { SidebarProvider, useSidebar } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const nonAuthenticatedRoutes = ['/', '/login', '/signup'];

function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStaffRoute = pathname ? pathname.startsWith('/staff') : false;

  return (
    <div className="flex min-h-screen w-full">
      {!isStaffRoute && <AppSidebar />}
      <div className={cn("flex-1 flex flex-col", isStaffRoute && "min-h-screen")}>
        <AppHeader />
        <main className={cn("flex-1 overflow-y-auto", isStaffRoute ? "p-4 md:p-6 lg:p-8 bg-muted/40" : "p-4 md:p-6 lg:p-8")}>
          {children}
        </main>
      </div>
    </div>
  );
}

export function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAppRoute = pathname ? !nonAuthenticatedRoutes.includes(pathname) && !pathname.startsWith('/instructor-site') : false;

  if (isAppRoute) {
    return (
      <SidebarProvider>
        <AppLayout>{children}</AppLayout>
      </SidebarProvider>
    );
  }

  return <>{children}</>;
}
