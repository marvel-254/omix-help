import { Metadata } from 'next';
import { ContactForm } from './contact-form';

export const metadata: Metadata = {
  title: 'Contact Support',
  description: 'Submit a support request to the OMIX Help team. Our support staff is available to help you resolve issues and answer questions.',
  keywords: ['contact', 'support', 'help', 'submit request', 'OMIX'],
  openGraph: {
    title: 'Contact Support | OMIX Help',
    description: 'Submit a support request to the OMIX Help team.',
    url: 'https://help.omixsystems.store/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="section-spacing">
      <div className="container-homepage">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <div className="eyebrow mb-4">Support</div>
          <h1 className="text-[52px] sm:text-[64px] font-medium tracking-[-0.04em] leading-[1.05] mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
            Contact Support
          </h1>
          <p className="text-lg text-text-muted leading-[1.7] text-pretty">
            Our support team is available to help you resolve issues and answer questions.
          </p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}