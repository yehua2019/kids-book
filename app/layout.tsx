import './globals.css'
import type { Metadata, Viewport } from 'next'
import SubscribePopup from './components/SubscribePopup'
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

const SITE = 'https://yehua2019.github.io/kids-book'
const OG_IMAGE = `${SITE}/books/Barnaby_and_the_Whispering_Woods/cover.webp`

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Kids Book — Chinese Idiom Stories for Kids',
  description: '32 classic Chinese idioms retold as gentle English picture books for children aged 3-8. Read free, with Read to Me voice.',
  openGraph: {
    title: 'Kids Book — Chinese Idiom Stories for Kids',
    description: '32 classic Chinese idioms retold as gentle English picture books for children aged 3-8. Read free, with Read to Me voice.',
    url: SITE,
    siteName: 'Kids Book',
    type: 'website',
    images: [{ url: OG_IMAGE, alt: 'Chinese Idiom Stories for Kids' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kids Book — Chinese Idiom Stories for Kids',
    description: '32 classic Chinese idioms retold as gentle English picture books for children aged 3-8. Read free.',
    images: [OG_IMAGE],
  },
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
      <body className="font-patrick-hand">
        {children}
        <SubscribePopup />
        <script data-goatcounter="https://3dsculptnz.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
      </body>
    </html>
  )
}
