import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { AuthProvider } from '@/components/auth-provider'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeToggle } from '@/components/theme-toggle'
import { WindowControls } from '@/components/window-controls'
import './globals.css'

export const metadata: Metadata = {
  title: 'SuperPOS',
  description: 'SuperPOS - Modern Point of Sale System',
  generator: 'SuperPOS',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AuthProvider>
            {/* Custom title bar (default OS menu is already removed in main.js) */}
            <div className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
              <div
                className="mx-auto px-4 py-2 flex items-center justify-between"
                style={{ ['-webkit-app-region' as any]: 'drag' as any }}
              >
                <div className="text-sm font-medium text-foreground">SuperPOS</div>
                <div
                  className="flex items-center gap-2"
                  style={{ ['-webkit-app-region' as any]: 'no-drag' as any }}
                >
                  <ThemeToggle />
                  <WindowControls />
                </div>
              </div>
            </div>
            {children}
          </AuthProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
