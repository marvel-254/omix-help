'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { iconSize } from '@/lib/icons';

const FORMSPREE_FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || 'YOUR_FORM_ID';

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

  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = React.useState('');

  if (isConfirmed) {
    return (
      <div className="max-w-2xl mx-auto reveal">
        <div className="card-shell">
          <div className="card-core p-10 sm:p-14 text-center">
            <div className="w-16 h-16 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className={`${iconSize.xl} text-green-600 dark:text-green-400`} aria-hidden="true" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Message Sent!
            </h2>
            <p className="text-text-muted leading-[1.7] mb-4">
              Thank you for reaching out. Our support team will review your message and get back to you within 24 hours.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-canvas-warm border border-border text-sm font-medium text-foreground mb-8">
              Reference: <span className="font-mono text-text-muted">{contactRef}</span>
            </div>
            <a href="/contact" className="btn-secondary h-11 px-6 text-sm">
              Send another message
            </a>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
        window.location.href = '/contact/confirmation';
      } else {
        const data = await response.json();
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  };

  return (
    <div className="max-w-2xl mx-auto reveal">
      <div className="card-shell">
        <div className="card-core p-6 sm:p-8 sm:p-10">
          <div className="mb-8">
            <div className="text-xs font-medium uppercase tracking-[0.1em] text-text-muted mb-2">Or fill out the form</div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
              Send us a message
            </h2>
            <p className="text-sm text-text-muted">
              Describe your issue and our team will get back to you within 24 hours.
            </p>
          </div>

          {status === 'error' && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 flex items-start gap-3">
              <AlertCircle className={`${iconSize.md} text-red-600 dark:text-red-400 shrink-0 mt-0.5`} aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-red-800 dark:text-red-200">Submission failed</p>
                <p className="text-sm text-red-700 dark:text-red-300 mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}

          <form
            action={`https://formspree.io/f/${FORMSPREE_FORM_ID}`}
            method="POST"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-foreground mb-2 block">
                  Full name <span className="text-text-muted font-normal">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  disabled={status === 'submitting'}
                  placeholder="Your full name"
                  className="mt-2 w-full border border-border rounded-[var(--radius-input)] px-4 py-3 text-sm bg-surface focus:outline-none focus:border-foreground h-12 disabled:opacity-50"
                />
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                  Email address <span className="text-text-muted font-normal">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  disabled={status === 'submitting'}
                  placeholder="you@example.com"
                  className="mt-2 w-full border border-border rounded-[var(--radius-input)] px-4 py-3 text-sm bg-surface focus:outline-none focus:border-foreground h-12 disabled:opacity-50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="product" className="text-sm font-medium text-foreground mb-2 block">
                  Product
                </label>
                <select
                  id="product"
                  name="product"
                  disabled={status === 'submitting'}
                  className="mt-2 w-full border border-border rounded-[var(--radius-input)] px-3 py-3 text-sm bg-surface focus:outline-none focus:border-foreground h-12 disabled:opacity-50"
                >
                  <option value="">Select a product (optional)</option>
                  <option value="Aide">Aide</option>
                  <option value="Bro">Bro</option>
                  <option value="OMIX Websites">OMIX Websites</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div>
                <label htmlFor="category" className="text-sm font-medium text-foreground mb-2 block">
                  Issue type <span className="text-text-muted font-normal">*</span>
                </label>
                <select
                  id="category"
                  name="category"
                  required
                  disabled={status === 'submitting'}
                  className="mt-2 w-full border border-border rounded-[var(--radius-input)] px-3 py-3 text-sm bg-surface focus:outline-none focus:border-foreground h-12 disabled:opacity-50"
                >
                  <option value="">Select category</option>
                  {issueCategories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="text-sm font-medium text-foreground mb-2 block">
                Subject <span className="text-text-muted font-normal">*</span>
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                disabled={status === 'submitting'}
                placeholder="Brief description of your issue"
                className="mt-2 w-full border border-border rounded-[var(--radius-input)] px-4 py-3 text-sm bg-surface focus:outline-none focus:border-foreground h-12 disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-medium text-foreground mb-2 block">
                Message <span className="text-text-muted font-normal">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                disabled={status === 'submitting'}
                placeholder="Describe your issue in detail. Include error messages, steps to reproduce, or any context that will help us assist you faster."
                className="mt-2 w-full border border-border rounded-[var(--radius-input)] px-4 py-3 text-sm bg-surface focus:outline-none focus:border-foreground min-h-[140px] resize-none disabled:opacity-50"
              />
            </div>

            <input type="hidden" name="_subject" value="OMIX Help Center - New Support Request" />

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary w-full h-12 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                  Sending...
                </span>
              ) : (
                'Send Message'
              )}
            </button>

            <p className="text-xs text-text-muted text-center">
              We typically respond within 24 hours. For urgent issues, use{' '}
              <a
                href="https://wa.me/25468213649?text=Hello%2C%20I%20need%20help%20with%20OMIX"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-2 hover:text-text-muted"
              >
                WhatsApp
              </a>
              .
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}