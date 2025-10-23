
'use client';

import './globals.css';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { ThemeProvider } from '@/components/theme-provider';
import { usePathname } from 'next/navigation';
import { PT_Sans as FontSans } from 'next/font/google';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';

const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '700'],
});


const nonAuthenticatedRoutes = ['/', '/login', '/signup'];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const isAppLayout = pathname ? !nonAuthenticatedRoutes.includes(pathname) && !pathname.startsWith('/instructor-site') : false;

  return (
    <html lang="en" suppressHydrationWarning>
       <head>
        <title>Academix</title>
        <meta name="description" content="The future of learning, powered by AI." />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          fontSans.variable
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
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

    