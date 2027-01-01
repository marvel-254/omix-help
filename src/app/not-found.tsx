import Link from 'next/link';
import { Home, Search, BookOpen } from 'lucide-react';
import { CurvedArrow, SparkDoodle } from '@/components/brand/art';

export default function NotFound() {
  return (
    <div className="section-spacing">
      <div className="container-x max-w-3xl text-center">
        <div className="relative inline-block">
          <span className="block select-none font-serif text-[7rem] font-bold leading-none text-ink/10 sm:text-[11rem]">
            404
          </span>
          <span className="absolute inset-0 grid place-items-center">
            <span className="rotate-[-5deg] rounded-2xl border-[3px] border-ink bg-postit px-5 py-2 font-serif text-2xl font-bold shadow-hard sm:text-3xl">
              Page not found
            </span>
          </span>
          <SparkDoodle className="absolute -right-8 -top-4 h-10 w-10 text-accent" />
        </div>

        <h1 className="mt-6 text-[2.1rem] font-bold leading-tight sm:text-[2.9rem]">
          This page slipped out of the notebook.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">
          The link may be old or mistyped. Try searching the manual, or jump straight to the guides.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/search" className="btn-base btn-accent-hand text-lg">
            <Search className="h-5 w-5" /> Search the manual
          </Link>
          <Link href="/articles" className="btn-base btn-ink-hand text-lg">
            <BookOpen className="h-5 w-5" /> Browse guides
          </Link>
          <Link href="/" className="btn-base btn-primary-hand text-lg">
            <Home className="h-5 w-5" /> Home
          </Link>
        </div>

        <div className="mx-auto mt-12 flex max-w-md items-center justify-center gap-2 text-lg font-bold text-ink-soft">
          <span>Popular starts</span>
          <CurvedArrow className="h-8 w-14 text-accent" />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {[
            ['/articles/getting-started-with-aide', 'Getting started with Aide'],
            ['/articles/getting-started-with-bro', 'Getting started with Bro'],
            ['/articles/getting-started-with-omix-websites', 'Build your first website'],
            ['/categories', 'All topics'],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-full border-2 border-ink bg-card px-4 py-1.5 text-[0.95rem] font-bold shadow-hard-sm transition-all hover:-translate-y-0.5 hover:bg-postit"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
