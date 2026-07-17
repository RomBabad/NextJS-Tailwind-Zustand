import type { Metadata } from 'next';

export const siteMetadata: Metadata = {
  // title: {
  //   default: 'My site',
  //   template: '%s — My Site',
  // },
  applicationName: 'My site',
  metadataBase: new URL('https://site.com'),
  manifest: '/manifest.webmanifest.json',

  openGraph: {
    title: 'My site',
    description: 'My site — this is a simple description',
    url: '/',
    siteName: 'My Site',
    type: 'website',
    locale: 'ru_RU',
    images: ['/og.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },

  icons: {
    icon: [
      { url: '/favicons/favicon.png' },
      // { url: '/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      // { url: '/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/favicons/apple-touch-icon.png' }],
    shortcut: ['/favicons/favicon.png'],
    other: [{ rel: 'mask-icon', url: '/favicons/safari-pinned-tab.svg', color: '#5bbad5' }],
  },
};
