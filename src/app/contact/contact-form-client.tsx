'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm, ValidationError } from '@formspree/react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { iconSize } from '@/lib/icons';
import { Button } from '@/components/ui/button';

const FORMSPREE_FORM_ID = 'xbgyolyg';

const issueCategories = [
  { value: 'Technical', label: 'Technical problem' },
  { value: 'Account', label: 'Account problem' },
  { value: 'Billing', label: 'Billing and payment' },
  { value: 'Feature', label: 'Feature assistance' },
  { value: 'Bug', label: 'Bug report' },
  { value: 'Other', label: 'Other' },
];

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const contactRef = searchParams.get('ref');
  const isConfirmed = contactRef !== null;

  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);

  React.useEffect(() => {
    if (state.succeeded) {
      window.location.href = '/contact/confirmation';
    }
  }, [state.succeeded]);

  if (isConfirmed) {
    return (
      <div className="max-w-2xl mx-auto reveal">
        <div className="card reveal p-10 sm:p-14 text-center">
          <div className="w-16 h-16 wobbly-md flex items-center justify-center mx-auto mb-6 bg-card border-2 border-border">
            <CheckCircle2 className={`${iconSize.xl} text-accent`} aria-hidden="true" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-[-0.03em] mb-4 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
            Message Sent!
          </h2>
          <p className="text-base text-foreground leading-[1.7] mb-4">
            Thank you for reaching out. Our support team will review your message and get back to you within 24 hours.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 wobbly-md bg-muted border-2 border-border text-base font-sans text-foreground mb-8 shadow-hard">
            Reference: <span className="font-sans font-bold text-foreground">{contactRef}</span>
          </div>
          <Button size="sm" variant="primary" className="w-full sm:w-auto">Send another message</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto reveal">
      <div className="card reveal p-6 sm:p-8 sm:p-10">
        <div className="mb-8">
          <div className="eyebrow mb-2">Or fill out the form</div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-[-0.02em] mb-2 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
            Send us a message
          </h2>
          <p className="text-base text-foreground">
            Describe your issue and our team will get back to you within 24 hours.
          </p>
        </div>

        {state.errors && state.errors.getFormErrors().length > 0 && (
          <div className="mb-6 p-4 wobbly-md bg-accent border-2 border-border text-foreground shadow-hard flex items-start gap-3">
            <AlertCircle className={`${iconSize.md} text-accent-foreground shrink-0 mt-0.5`} aria-hidden="true" />
            <div>
              <p className="text-base font-sans font-bold text-accent-foreground">Submission failed</p>
              <p className="text-sm text-accent-foreground mt-0.5">
                {state.errors.getFormErrors().map(e => e.message).join(', ')}
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="text-base font-sans font-bold text-foreground mb-2 block">
                Full name <span className="text-foreground/60 font-sans">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                disabled={state.submitting}
                placeholder="Your full name"
                className="mt-2 w-full p-3 text-base placeholder-foreground/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                aria-describedby={state.errors?.getFieldErrors('name').length ? 'name-error' : undefined}
                aria-invalid={state.errors?.getFieldErrors('name').length ? 'true' : 'false'}
              />
              <ValidationError field="name" errors={state.errors} id="name-error" className="mt-1.5 text-sm text-accent" />
            </div>

            <div>
              <label htmlFor="email" className="text-base font-sans font-bold text-foreground mb-2 block">
                Email address <span className="text-foreground/60 font-sans">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                disabled={state.submitting}
                placeholder="you@example.com"
                className="mt-2 w-full p-3 text-base placeholder-foreground/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                aria-describedby={state.errors?.getFieldErrors('email').length ? 'email-error' : undefined}
                aria-invalid={state.errors?.getFieldErrors('email').length ? 'true' : 'false'}
              />
              <ValidationError field="email" errors={state.errors} id="email-error" className="mt-1.5 text-sm text-accent" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="product" className="text-base font-sans font-bold text-foreground mb-2 block">
                Product
              </label>
              <select
                id="product"
                name="product"
                disabled={state.submitting}
                className="mt-2 w-full p-3 text-base placeholder-foreground/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select a product (optional)</option>
                <option value="Aide">Aide</option>
                <option value="Bro">Bro</option>
                <option value="OMIX Websites">OMIX Websites</option>
                <option value="General">General</option>
              </select>
            </div>

            <div>
              <label htmlFor="category" className="text-base font-sans font-bold text-foreground mb-2 block">
                Issue type <span className="text-foreground/60 font-sans">*</span>
              </label>
              <select
                id="category"
                name="category"
                required
                disabled={state.submitting}
                className="mt-2 w-full p-3 text-base placeholder-foreground/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                aria-describedby={state.errors?.getFieldErrors('category').length ? 'category-error' : undefined}
                aria-invalid={state.errors?.getFieldErrors('category').length ? 'true' : 'false'}
              >
                <option value="">Select category</option>
                {issueCategories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <ValidationError field="category" errors={state.errors} id="category-error" className="mt-1.5 text-sm text-accent" />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="text-base font-sans font-bold text-foreground mb-2 block">
              Subject <span className="text-foreground/60 font-sans">*</span>
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              disabled={state.submitting}
              placeholder="Brief description of your issue"
              className="mt-2 w-full p-3 text-base placeholder-foreground/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              aria-describedby={state.errors?.getFieldErrors('subject').length ? 'subject-error' : undefined}
              aria-invalid={state.errors?.getFieldErrors('subject').length ? 'true' : 'false'}
            />
            <ValidationError field="subject" errors={state.errors} id="subject-error" className="mt-1.5 text-sm text-accent" />
          </div>

          <div>
            <label htmlFor="message" className="text-base font-sans font-bold text-foreground mb-2 block">
              Message <span className="text-foreground/60 font-sans">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              disabled={state.submitting}
              placeholder="Describe your issue in detail. Include error messages, steps to reproduce, or any context that will help us assist you faster."
              className="mt-2 w-full p-3 text-base placeholder-foreground/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 min-h-[140px] resize-none"
              aria-describedby={state.errors?.getFieldErrors('message').length ? 'message-error' : undefined}
              aria-invalid={state.errors?.getFieldErrors('message').length ? 'true' : 'false'}
            />
            <ValidationError field="message" errors={state.errors} id="message-error" className="mt-1.5 text-sm text-accent" />
          </div>

          <input type="hidden" name="_subject" value="OMIX Help Center - New Support Request" />

          <Button type="submit" variant="primary" className="w-full disabled:opacity-50 disabled:cursor-not-allowed">
            {state.submitting ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className={`${iconSize.md} animate-spin`} aria-hidden="true" />
                Sending...
              </span>
            ) : (
              'Send Message'
            )}
          </Button>

          <p className="text-sm text-foreground/80 text-center">
            We typically respond within 24 hours. For urgent issues, use{' '}
            <a
              href="https://wa.me/25468213649?text=Hello%2C%20I%20need%20help%20with%20OMIX"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-2 hover:text-accent-foreground decoration-accent/30"
            >
              WhatsApp
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  );
}
