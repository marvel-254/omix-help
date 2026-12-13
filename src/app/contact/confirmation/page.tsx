import { Metadata } from 'next';
import { Suspense } from 'react';
import { ConfirmationPage } from './confirmation-client';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Request Submitted',
  description: 'Your support request has been submitted successfully. Our team will respond within 24 hours.',
  robots: { index: false, follow: false },
};

export default function ConfirmationPageWrapper() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" aria-hidden="true" /></div>}>
      <ConfirmationPage />
    </Suspense>
  );
}