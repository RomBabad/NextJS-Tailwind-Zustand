import '@/app/globals.css';

import { Metadata } from 'next';
import { Onest } from 'next/font/google';

import { PostLoadResources } from '@/app/postload-resources';
import { PreLoadResources } from '@/app/preload-resources';
import { Providers } from '@/app/providers';
import { siteMetadata } from '@/shared/config/metadata';
import { cn } from '@/shared/lib/cn';
import { Toaster } from '@/shared/ui/shadcn/sonner';

const onest = Onest({ subsets: ['latin'] });

export const metadata: Metadata = siteMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className={cn(onest.className, 'h-full text-primary')}>
        <Providers>
          <PreLoadResources />
          <div className="space-y-4 p-4 select-none">{children}</div>
          <PostLoadResources />
          <Toaster position="top-right" richColors expand={true} visibleToasts={5} />
        </Providers>
      </body>
    </html>
  );
}
