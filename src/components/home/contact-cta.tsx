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
        <Card className="border border-border rounded-[var(--radius-card)] bg-canvas-warm max-w-3xl mx-auto">
          <CardContent className="p-8 sm:p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 rounded-[10px] flex items-center justify-center bg-surface border border-border">
                <Headphones className={`${iconSize.xl} text-foreground`} aria-hidden="true" />
              </div>
            </div>
            <h2
              id="contact-heading"
              className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.15] mb-3"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Still need help?
            </h2>
            <p className="text-base text-text-muted mb-9 max-w-md mx-auto leading-[1.6]">
              Our support team is available to help you resolve issues and answer questions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Link href="/contact">
                <Button size="lg" variant="primary" className="w-full sm:w-auto">
                  Contact Support
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-6 text-center text-sm">
              <div>
                <div className="flex items-center justify-center gap-1 text-text-muted mb-1.5">
                  <Clock className={iconSize.sm} aria-hidden="true" />
                </div>
                <p className="font-medium text-foreground">Typical response</p>
                <p className="text-text-muted">Under 24 hours</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 text-text-muted mb-1.5">
                  <Mail className={iconSize.sm} aria-hidden="true" />
                </div>
                <p className="font-medium text-foreground">Email support</p>
                <p className="text-text-muted">Available 24/7</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 text-text-muted mb-1.5">
                  <Headphones className={iconSize.sm} aria-hidden="true" />
                </div>
                <p className="font-medium text-foreground">Priority for</p>
                <p className="text-text-muted">Pro customers</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}