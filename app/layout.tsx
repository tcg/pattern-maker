import type { Metadata, Viewport } from 'next'
import { Fraunces, Nunito } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-fraunces',
  display: 'swap',
})

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Pattern-maker — Seamless Pattern Studio',
  description: 'Create a seamless repeat pattern from a library of icons.',
  generator: 'Pattern-maker',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  colorScheme: 'light',
  themeColor: '#F5EEE1',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png?v=20261129" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20261129" />
        <link rel="shortcut icon" href="/favicon.ico?v=20261129" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=20261129" />
        <link rel="manifest" href="/site.webmanifest?v=20261129" />
      </head>
      <body className={`${fraunces.variable} ${nunito.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
