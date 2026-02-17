import type { Metadata } from 'next'
import './globals.css'
import { StoreProvider } from './providers'

export const metadata: Metadata = {
  title: 'Product Search - Multilingual',
  description: 'Multilingual product search with language persistence',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  )
}
