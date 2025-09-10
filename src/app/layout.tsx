'use client';

import type { Metadata } from 'next';
import './globals.css';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { usePathname } from 'next/navigation';
import { PT_Sans as FontSans } from 'next/font/google';
import { cn } from '@/lib/utils';

const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '700'],
});

const fontHeading = FontSans({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['700'],
});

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
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          fontSans.variable,
          fontHeading.variable
        )}
      >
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
            <>{children}</>
          )}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
