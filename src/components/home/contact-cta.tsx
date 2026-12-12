'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Headphones, Mail, Clock } from 'lucide-react';
import { iconSize } from '@/lib/icons';

export function ContactCTA() {
  return (
    <section className="section-spacing" aria-labelledby="contact-heading">
      <div className="container-homepage">
        <div className="max-w-4xl mx-auto">
          <div className="card-shell reveal">
            <div className="card-core p-8 sm:p-14 text-center bg-canvas-warm">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-surface border border-border">
                  <Headphones className={`${iconSize.xl} text-foreground`} aria-hidden="true" />
                </div>
              </div>
              <div className="eyebrow mb-3">Support</div>
              <h2
                id="contact-heading"
                className="text-[40px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] mb-4"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Still need help?
              </h2>
              <p className="text-base text-text-muted mb-10 max-w-md mx-auto leading-[1.6]">
                Our support team is available to help you resolve issues and answer questions.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <Link href="/contact">
                  <Button size="lg" variant="primary" className="w-full sm:w-auto btn-with-icon">
                    Contact Support
                    <span className="btn-icon-wrapper">
                      <Mail className={iconSize.sm} aria-hidden="true" />
                    </span>
                  </Button>
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-6 text-center text-sm pt-8 border-t border-border">
                <div>
                  <div className="flex items-center justify-center gap-1 text-text-muted mb-2">
                    <Clock className={iconSize.sm} aria-hidden="true" />
                  </div>
                  <p className="font-medium text-foreground">Typical response</p>
                  <p className="text-text-muted">Under 24 hours</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-text-muted mb-2">
                    <Mail className={iconSize.sm} aria-hidden="true" />
                  </div>
                  <p className="font-medium text-foreground">Email support</p>
                  <p className="text-text-muted">Available 24/7</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-text-muted mb-2">
                    <Headphones className={iconSize.sm} aria-hidden="true" />
                  </div>
                  <p className="font-medium text-foreground">Priority for</p>
                  <p className="text-text-muted">Pro customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}