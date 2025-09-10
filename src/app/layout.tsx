'use client';

import type { Metadata } from 'next';
import './globals.css';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { usePathname } from 'next/navigation';

const metadata: Metadata = {
  title: 'Academix',
  description: 'The future of learning, powered by AI.',
};

const nonAuthenticatedRoutes = ['/', '/login', '/signup'];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const isAppLayout = !nonAuthenticatedRoutes.includes(pathname);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {isAppLayout ? (
            <SidebarProvider>
              <div className="flex min-h-screen w-full">
                <AppSidebar />
                <main className="flex-1 flex flex-col">
                  <AppHeader />
                  <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                    {children}
                  </div>
                </main>
              </div>
            </SidebarProvider>
          ) : (
            <>
              {children}
            </>
          )}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
