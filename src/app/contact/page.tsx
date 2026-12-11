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
  return <ContactForm />;
}