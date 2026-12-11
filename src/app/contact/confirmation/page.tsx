import { Metadata } from 'next';
import { ConfirmationPage } from './confirmation-client';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Request Submitted',
  description: 'Your support request has been submitted successfully. Our team will respond within 24 hours.',
  robots: { index: false, follow: false },
};

export default function ConfirmationPageWrapper() {
  return <ConfirmationPage />;
}