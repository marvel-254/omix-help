'use client';

import * as React from 'react';
import Link from 'next/link';
import { ThumbsUp, ThumbsDown, Check, Share2, MessageCircle, ArrowRight } from 'lucide-react';
import { SITE } from '@/content/site';

type Vote = 'up' | 'down' | null;

export function ArticleFeedback({ slug, title }: { slug: string; title: string }) {
  const storageKey = `omix-feedback:${slug}`;
  const [vote, setVote] = React.useState<Vote>(null);
  const [comment, setComment] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === 'up' || saved === 'down') setVote(saved);
    } catch {
      /* storage unavailable */
    }
  }, [storageKey]);

  const choose = (next: Vote) => {
    setVote(next);
    try {
      if (next) window.localStorage.setItem(storageKey, next);
    } catch {
      /* ignore */
    }
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* user cancelled */
    }
  };

  const mailHref = React.useMemo(() => {
    const subject = encodeURIComponent(`Guide feedback: ${title}`);
    const body = encodeURIComponent(
      `${comment}\n\n— Article: ${title}\n${typeof window !== 'undefined' ? window.location.href : ''}`,
    );
    return `mailto:${SITE.supportEmail}?subject=${subject}&body=${body}`;
  }, [comment, title]);

  return (
    <section
      aria-labelledby="feedback-heading"
      className="mt-14 rounded-[26px] border-[3px] border-ink bg-cream p-6 shadow-hard sm:p-9"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="feedback-heading" className="font-serif text-2xl font-bold sm:text-3xl">
            Was this guide helpful?
          </h2>
          <p className="mt-1 text-lg text-ink-soft">
            Your answer helps us improve the manual for everyone.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => choose('up')}
            aria-pressed={vote === 'up'}
            className={`btn-base min-h-[52px] px-6 text-lg ${
              vote === 'up' ? 'btn-accent-hand' : 'btn-primary-hand'
            }`}
          >
            {vote === 'up' ? <Check className="h-5 w-5" /> : <ThumbsUp className="h-5 w-5" />}
            Yes
          </button>
          <button
            type="button"
            onClick={() => choose('down')}
            aria-pressed={vote === 'down'}
            className={`btn-base min-h-[52px] px-6 text-lg ${
              vote === 'down' ? 'btn-ink-hand' : 'btn-secondary-hand'
            }`}
          >
            <ThumbsDown className="h-5 w-5" />
            Not really
          </button>
          <button
            type="button"
            onClick={share}
            className="btn-base btn-ghost-hand min-h-[52px] px-4"
            aria-label="Share this guide"
          >
            {copied ? <Check className="h-5 w-5 text-leaf" /> : <Share2 className="h-5 w-5" />}
            <span className="hidden sm:inline">{copied ? 'Link copied' : 'Share'}</span>
          </button>
        </div>
      </div>

      {vote === 'up' && (
        <div className="animate-pop-in mt-6 flex flex-col gap-4 rounded-2xl border-2 border-ink bg-leaf-soft p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-bold text-ink">
            Great — thanks! If a teammate would benefit, share this guide.
          </p>
          <Link href="/articles" className="btn-base btn-primary-hand shrink-0">
            More guides <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      )}

      {vote === 'down' && (
        <div className="animate-pop-in mt-6 rounded-2xl border-2 border-ink bg-card p-5">
          <label htmlFor="feedback-comment" className="font-serif text-xl font-bold">
            What was missing or unclear?
          </label>
          <textarea
            id="feedback-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="Tell us what you were trying to do and where you got stuck…"
            className="mt-3 min-h-[110px] resize-y"
          />
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={mailHref} className="btn-base btn-accent-hand">
              <MessageCircle className="h-5 w-5" /> Email this feedback
            </a>
            <Link href="/contact" className="btn-base btn-secondary-hand">
              Open a support request <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <p className="mt-3 text-sm text-ink-soft">
            Feedback opens your email app with the article link attached, so our team can follow up.
          </p>
        </div>
      )}
    </section>
  );
}
