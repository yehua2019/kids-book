import './globals.css'
import type { Metadata, Viewport } from 'next'
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export const metadata: Metadata = {
  title: 'Kids Book — Chinese Idiom Stories for Kids',
  description: 'Classic Chinese idioms retold as gentle English picture books for children aged 3-8.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Patrick+Hand&display=swap" 
          rel="stylesheet"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-patrick-hand">{children}</body>
    </html>
  )
}
