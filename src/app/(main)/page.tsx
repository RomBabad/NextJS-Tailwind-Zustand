import Link from 'next/link';

import { serverMetadata } from '@/shared/config/seo';
import { routes } from '@/shared/routes';
import { Button } from '@/shared/ui/shadcn/button';

export const metadata = serverMetadata({
  title: 'My Site',
  description: 'My Site — description',
});

const technologies = ['TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Zod', 'TanStack Query', 'Zustand'];

export default function Home() {
  return (
    <div className="max-w-3xl text-center space-y-8">
      <div>
        <h1 className="text-5xl font-bold tracking-tight">Next.js Starter</h1>

        <p className="mt-4 text-muted-foreground text-lg">
          Modern production-ready starter template
          <br />
          by <span className="font-semibold">Roman BAD</span>
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {technologies.map((item) => (
          <span key={item} className="rounded-full border px-4 py-2 text-sm">
            {item}
          </span>
        ))}
      </div>

      <div className="flex justify-center gap-4">
        <Button asChild>
          <Link href={routes.auth.login}>Sign In Demo</Link>
        </Button>

        <Button variant="outline" asChild>
          <Link href={routes.auth.register}>Sign Up Demo</Link>
        </Button>

        <Button variant="outline" asChild>
          <Link href={routes.user.me}>Profile</Link>
        </Button>
      </div>
    </div>
  );
}
