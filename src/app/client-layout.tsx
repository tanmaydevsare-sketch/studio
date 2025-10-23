'use client';

import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { usePathname } from 'next/navigation';

const nonAuthenticatedRoutes = ['/', '/login', '/signup'];

export function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const isAppLayout = pathname ? !nonAuthenticatedRoutes.includes(pathname) && !pathname.startsWith('/instructor-site') : false;

  return (
    <>
        {isAppLayout ? (
        <SidebarProvider>
            <div className="flex min-h-screen w-full">
            <AppSidebar />
            <div className="flex-1 flex flex-col">
                <AppHeader />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                {children}
                </main>
            </div>
            </div>
        </SidebarProvider>
        ) : (
        <>{children}</>
        )}
    </>
  );
}
