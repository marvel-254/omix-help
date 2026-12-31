'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Headphones, Mail, Clock } from 'lucide-react';
import { iconSize } from '@/lib/icons';

export function ContactCTA() {
  return (
    <section className="section-spacing" aria-labelledby="contact-heading">
      <div className="container-homepage">
        <div className="max-w-4xl mx-auto">
          <Card className="reveal p-8 sm:p-14 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 wobbly-md flex items-center justify-center bg-card border-2 border-border">
                <Headphones className={`${iconSize.xl} text-foreground`} aria-hidden="true" />
              </div>
            </div>
            <div className="eyebrow mb-3">Support</div>
            <h2
              id="contact-heading"
              className="text-[40px] sm:text-[48px] font-serif font-bold tracking-[-0.03em] leading-[1.1] mb-4 text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Still need help?
            </h2>
            <p className="text-base text-foreground mb-10 max-w-md mx-auto leading-[1.6]">
              Our support team is available to help you resolve issues and answer questions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/contact">
                <Button size="lg" variant="primary" className="w-full sm:w-auto">
                  Contact Support
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-6 text-center text-base pt-8 border-t-2 border-border">
              <div>
                <div className="flex items-center justify-center gap-1 text-foreground mb-2">
                  <Clock className={iconSize.sm} aria-hidden="true" />
                </div>
                <p className="font-serif font-bold text-foreground">Typical response</p>
                <p className="text-foreground">Under 24 hours</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 text-foreground mb-2">
                  <Mail className={iconSize.sm} aria-hidden="true" />
                </div>
                <p className="font-serif font-bold text-foreground">Email support</p>
                <p className="text-foreground">Available 24/7</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 text-foreground mb-2">
                  <Headphones className={iconSize.sm} aria-hidden="true" />
                </div>
                <p className="font-serif font-bold text-foreground">Priority for</p>
                <p className="text-foreground">Pro customers</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
