import { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactFormClient } from './contact-form-client';

export const metadata: Metadata = {
  title: 'Contact Support',
  description: 'Get in touch with the OMIX support team. We offer email, WhatsApp, and social support for Aide, Bro, and OMIX Websites.',
  keywords: ['contact', 'support', 'help', 'email', 'whatsapp', 'OMIX'],
  openGraph: {
    title: 'Contact Support | OMIX Help',
    description: 'Get in touch with the OMIX support team.',
    url: 'https://help.omixsystems.store/contact',
  },
};

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=100094450200931',
    iconPath: 'M24 12.073c0-6.627-5.373-12-12-12s-12 6.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/omix_systems',
    iconPath: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@marvelmiscellany123',
    iconPath: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61 .19-.33 .4-.67 .41-1.06 .1-1.79 .06-3.57 .07-5.36 .01-4.03-.01-8.05 .02-12.07z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gideon-langat-5b32b3301',
    iconPath: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@omix',
    iconPath: 'M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/marvel-254/chat-app',
    iconPath: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998 .108-.776 .417-1.305 .76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31 .465-2.38 1.235-3.22 -.135-.303-.54-1.523 .105-3.176 0 0 1.005-.322 3.3 1.23 .96-.267 1.98-.399 3-.405 1.02.006 2.04 .138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23 .645 1.653 .24 2.873 .12 3.176 .765 .84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92 .42 .36 .81 1.096 .81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315 .21 .69 .825 .57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
];

function ContactFormSuspense() {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto"><div className="card reveal p-12 text-center"><div className="w-8 h-8 border-2 border-foreground border-t-foreground wobbly-md animate-spin mx-auto" aria-hidden="true" /></div></div>}>
      <ContactFormClient />
    </Suspense>
  );
}

export default function ContactPage() {
  return (
    <div className="section-spacing">
      <div className="container-homepage">

        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <div className="eyebrow mb-4">Get in Touch</div>
          <h1 className="text-[52px] sm:text-[64px] font-serif font-bold tracking-[-0.04em] leading-[1.05] mb-6 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
            Contact Support
          </h1>
          <p className="text-lg text-foreground leading-[1.7] text-pretty">
            Have a question or need help? Reach out through any channel below.
          </p>
        </div>

        {/* Direct Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16 reveal">
          {/* Email */}
          <a href="mailto:omixsystems@gmail.com" className="card reveal h-full">
            <div className="p-6 sm:p-8 flex items-start gap-5 group">
              <div className="w-12 h-12 wobbly-md flex items-center justify-center bg-card border-2 border-border shrink-0 transition-transform duration-100 group-hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-foreground">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-serif font-bold uppercase tracking-[0.1em] text-foreground mb-1">Email</div>
                <div className="text-base font-serif font-bold text-foreground mb-1">omixsystems@gmail.com</div>
                <div className="text-sm text-foreground">Response within 24 hours</div>
              </div>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/25468213649?text=Hello%2C%20I%20need%20help%20with%20OMIX"
            target="_blank"
            rel="noopener noreferrer"
            className="card reveal h-full"
          >
            <div className="p-6 sm:p-8 flex items-start gap-5 group">
              <div className="w-12 h-12 wobbly-md flex items-center justify-center bg-card border-2 border-border shrink-0 transition-transform duration-100 group-hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-foreground">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074 .149 .198 2.096 3.2 5.077 4.487 .709 .306 1.262 .489 1.694 .625 .712 .227 1.36 .195 1.871 .118 .571-.085 1.758-.719 2.006-1.413 .248-.694 .248-1.289 .173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741 .982 .998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c .001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335 .157 11.892c0 2.096 .547 4.142 1.588 5.945L .057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h .005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div>
                <div className="text-xs font-serif font-bold uppercase tracking-[0.1em] text-foreground mb-1">WhatsApp</div>
                <div className="text-base font-serif font-bold text-foreground mb-1">+254 682 136 49</div>
                <div className="text-sm text-foreground">Instant reply, 24/7</div>
              </div>
            </div>
          </a>
        </div>

        {/* Support Form */}
        <ContactFormSuspense />

        {/* Social Links */}
        <div className="max-w-xl mx-auto mt-20 text-center reveal">
          <div className="text-xs font-serif font-bold uppercase tracking-[0.1em] text-foreground mb-6">Follow us on social media</div>
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-12 h-12 wobbly-md flex items-center justify-center bg-card border-2 border-border transition-all duration-100 hover:border-accent hover:translate-[2px_2px] active:shadow-none active:translate-[4px_4px]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="text-foreground"
                >
                  <path d={social.iconPath} />
                </svg>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
