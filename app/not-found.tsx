import type { Metadata } from 'next';
import Link from 'next/link';

import { Intro } from '@/components/intro';
import { buttonVariants } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col gap-6">
      <div className="space-y-1.5">
        <h1 data-intro="hero" className="text-3xl font-semibold tracking-tighter text-pretty sm:text-5xl">
          <span className="text-primary font-bold">404.</span> Page not found.
        </h1>
        <p data-intro="hero" className="text-muted-foreground text-pretty">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
      </div>
      <div data-intro="section">
        <Link href="/" className={buttonVariants({ variant: 'outline' })}>
          Back home
        </Link>
      </div>
      <Intro />
    </main>
  );
}
