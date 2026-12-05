import { Suspense } from 'react'
import type { Metadata, Viewport } from 'next'
import { Inter, Inter_Tight } from 'next/font/google'
import { defaultLocale, dictionaries } from '@/lib/content'
import { LocaleProvider } from '@/lib/i18n'
import { StoreProvider } from '@/lib/store'
import './globals.css'

const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export function generateMetadata(): Metadata {
  const { meta } = dictionaries[defaultLocale]
  return {
    title: meta.title,
    description: meta.description,
    generator: 'v0.app',
    alternates: { languages: { 'es-AR': '/', en: '/' } },
  }
}

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-AR" suppressHydrationWarning className={`${interTight.variable} ${inter.variable} bg-paper`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { const savedTheme = localStorage.getItem('fruity-theme'); const theme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); document.documentElement.dataset.theme = theme; document.documentElement.style.colorScheme = theme; } catch (_) {}`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Suspense>
          <StoreProvider>
            <LocaleProvider initialLocale={defaultLocale}>{children}</LocaleProvider>
          </StoreProvider>
        </Suspense>
      </body>
    </html>
  )
}
