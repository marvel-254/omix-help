'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useForm, ValidationError } from '@formspree/react';
import { AlertCircle, Loader2, Send, CheckCircle2 } from 'lucide-react';
import { SITE } from '@/content/site';

const issueCategories = [
  { value: 'Technical', label: 'Technical problem' },
  { value: 'Account', label: 'Account & sign-in' },
  { value: 'Billing', label: 'Billing and payment' },
  { value: 'Feature', label: 'How do I…?' },
  { value: 'Bug', label: 'Bug report' },
  { value: 'Other', label: 'Something else' },
];

const fieldClass =
  'mt-2 w-full rounded-xl border-[2.5px] border-ink bg-card px-4 py-3 text-[1.02rem] shadow-hard-sm transition-shadow placeholder:text-ink-faint focus-visible:outline-none focus-visible:shadow-hard disabled:cursor-not-allowed disabled:opacity-50';

export function ContactFormClient() {
  const router = useRouter();
  const [state, handleSubmit] = useForm(SITE.formspreeId);

  React.useEffect(() => {
    if (state.succeeded) {
      router.push('/contact/confirmation');
    }
  }, [state.succeeded, router]);

  if (state.succeeded) {
    return (
      <div className="card flex flex-col items-center p-10 text-center">
        <CheckCircle2 className="mb-4 h-12 w-12 text-accent" />
        <p className="font-serif text-2xl font-bold">Message sent — redirecting…</p>
      </div>
    );
  }

  const formErrors = state.errors?.getFormErrors?.() ?? [];

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate={false}>
      {formErrors.length > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border-[2.5px] border-ink bg-red-soft p-4 shadow-hard-sm">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <p className="font-bold">Submission failed</p>
            <p className="text-sm text-ink-soft">
              {formErrors.map((e: { message?: string }) => e.message).filter(Boolean).join(', ') ||
                'Please try again, or email us directly.'}
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-[0.95rem] font-bold">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            disabled={state.submitting}
            placeholder="Wanjiku Kamau"
            className={fieldClass}
          />
          <ValidationError field="name" errors={state.errors} className="mt-1.5 block text-sm font-bold text-accent" />
        </div>
        <div>
          <label htmlFor="email" className="block text-[0.95rem] font-bold">
            Email address <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            disabled={state.submitting}
            placeholder="you@example.com"
            className={fieldClass}
          />
          <ValidationError field="email" errors={state.errors} className="mt-1.5 block text-sm font-bold text-accent" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="product" className="block text-[0.95rem] font-bold">
            Product
          </label>
          <select id="product" name="product" disabled={state.submitting} className={fieldClass} defaultValue="">
            <option value="">Choose a product (optional)</option>
            <option value="Aide">Aide</option>
            <option value="Bro">Bro</option>
            <option value="OMIX Websites">OMIX Websites</option>
            <option value="General">General / other</option>
          </select>
        </div>
        <div>
          <label htmlFor="category" className="block text-[0.95rem] font-bold">
            Issue type <span className="text-accent">*</span>
          </label>
          <select id="category" name="category" required disabled={state.submitting} className={fieldClass} defaultValue="">
            <option value="">What is this about?</option>
            {issueCategories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          <ValidationError field="category" errors={state.errors} className="mt-1.5 block text-sm font-bold text-accent" />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-[0.95rem] font-bold">
          Subject <span className="text-accent">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          disabled={state.submitting}
          placeholder="One line that sums up the issue"
          className={fieldClass}
        />
        <ValidationError field="subject" errors={state.errors} className="mt-1.5 block text-sm font-bold text-accent" />
      </div>

      <div>
        <label htmlFor="message" className="block text-[0.95rem] font-bold">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          disabled={state.submitting}
          rows={6}
          placeholder="What happened, what did you expect, and what have you tried? Include any error message and your device/browser."
          className={`${fieldClass} min-h-[150px] resize-y`}
        />
        <ValidationError field="message" errors={state.errors} className="mt-1.5 block text-sm font-bold text-accent" />
      </div>

      <input type="hidden" name="_subject" value="OMIX Help Center — new support request" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={state.submitting}
          className="btn-base btn-accent-hand w-full text-lg disabled:opacity-60 sm:w-auto"
        >
          {state.submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" /> Sending…
            </>
          ) : (
            <>
              <Send className="h-5 w-5" /> Send message
            </>
          )}
        </button>
        <p className="text-sm text-ink-soft">
          Or message us on{' '}
          <a
            href={`https://wa.me/${SITE.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-blue-deep underline decoration-2 underline-offset-2"
          >
            WhatsApp
          </a>{' '}
          for urgent issues.
        </p>
      </div>
    </form>
  );
}
