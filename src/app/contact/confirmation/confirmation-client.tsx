'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Mail, Clock, ArrowRight, BookOpen } from 'lucide-react';

export function ConfirmationPage() {
  const searchParams = useSearchParams();
  const referenceNumber = searchParams.get('ref') || searchParams.get('id');

  return (
    <div className="section-spacing">
      <div className="container-x max-w-2xl">
        <div className="relative overflow-hidden rounded-[30px] border-[3px] border-ink bg-card p-8 text-center shadow-hard-lg sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-leaf-soft blur-2xl"
          />
          <span className="relative mx-auto mb-6 grid h-20 w-20 place-items-center rounded-[26px] border-[3px] border-ink bg-leaf-soft shadow-hard">
            <CheckCircle2 className="h-10 w-10 text-leaf" />
          </span>
          <span className="eyebrow eyebrow-sun relative">Message received</span>
          <h1 className="relative mt-4 font-serif text-[2.2rem] font-bold leading-[1.05] sm:text-[3rem]">
            Thanks — we’ve got it.
          </h1>
          <p className="relative mx-auto mt-4 max-w-md text-lg leading-relaxed text-ink-soft">
            Your request landed with the OMIX support team. We usually reply within one business
            day from <span className="font-bold text-ink">omixsystems@gmail.com</span>.
          </p>

          {referenceNumber && (
            <div className="relative mx-auto mt-7 inline-flex flex-col items-center rounded-2xl border-[2.5px] border-ink bg-cream px-6 py-4 shadow-hard-sm">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
                Your reference
              </span>
              <span className="mt-1 font-serif text-2xl font-bold tracking-wide">
                {referenceNumber}
              </span>
            </div>
          )}

          <div className="relative mt-8 grid gap-3 border-t-2 border-dashed border-ink/15 pt-7 text-left sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border-2 border-ink/15 bg-cream p-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <div className="font-serif font-bold">Check your inbox</div>
                <div className="text-sm text-ink-soft">
                  We reply from omixsystems@gmail.com — check spam if it’s quiet.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border-2 border-ink/15 bg-cream p-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <div className="font-serif font-bold">Need it faster?</div>
                <div className="text-sm text-ink-soft">
                  WhatsApp +254 682 136 49 for urgent, time-sensitive issues.
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/articles" className="btn-base btn-ink-hand text-lg">
              <BookOpen className="h-5 w-5" /> Browse guides
            </Link>
            <Link href="/" className="btn-base btn-primary-hand text-lg">
              Back to Help Center <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
