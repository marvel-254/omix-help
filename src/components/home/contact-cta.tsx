'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Headphones, Mail, Clock } from 'lucide-react';

export function ContactCTA() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="contact-heading">
      <div className="container-homepage">
        <Card className="bg-accent-primary/5 border-accent-primary/20 max-w-3xl mx-auto">
          <CardContent className="p-8 sm:p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-accent-primary/10 flex items-center justify-center">
                <Headphones className="h-8 w-8 text-accent-primary" aria-hidden="true" />
              </div>
            </div>
            <h2 id="contact-heading" className="text-[28px] sm:text-[36px] font-semibold tracking-tight mb-4">
              Still need help?
            </h2>
            <p className="text-lg text-secondary mb-8 max-w-lg mx-auto">
              Our support team is available to help you resolve issues and answer questions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto">
                  Contact Support
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-6 text-center text-sm">
              <div>
                <div className="flex items-center justify-center gap-1 text-accent-primary mb-1">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="font-medium text-foreground">Typical response</p>
                <p className="text-secondary">Under 24 hours</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 text-accent-primary mb-1">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="font-medium text-foreground">Email support</p>
                <p className="text-secondary">Available 24/7</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 text-accent-primary mb-1">
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="font-medium text-foreground">Priority for</p>
                <p className="text-secondary">Pro customers</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}