'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Mail, Clock, Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { iconSize } from '@/lib/icons';

export function ConfirmationPage() {
  const searchParams = useSearchParams();
  const referenceNumber = searchParams.get('ref') || searchParams.get('_id') || searchParams.get('id');

  return (
    <div className="section-spacing min-h-[60vh] flex items-center">
      <div className="container-homepage">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="border border-border rounded-[var(--radius-card)] bg-surface">
            <CardContent className="p-8 sm:p-12">
              <div className="w-16 h-16 rounded-[10px] flex items-center justify-center mx-auto mb-6 bg-canvas-warm border border-border">
                <CheckCircle className={`${iconSize.xl} text-foreground`} aria-hidden="true" />
              </div>

              <h1 className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.1] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                Request Submitted Successfully
              </h1>

              <p className="text-base text-text-muted mb-8 max-w-md mx-auto leading-[1.6]">
                Thank you for contacting OMIX Support. We've received your request and will get back to you shortly.
              </p>

              {referenceNumber && (
                <div className="border border-border rounded-[var(--radius-card)] p-6 mb-8 bg-canvas-warm">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <Shield className={`${iconSize.md} text-foreground`} aria-hidden="true" />
                    <span className="text-sm font-medium text-foreground">Your Reference</span>
                  </div>
                  <Badge variant="secondary" className="text-base px-4 py-2 font-mono bg-surface text-foreground border border-border">
                    {referenceNumber}
                  </Badge>
                  <p className="text-xs text-text-muted mt-3">
                    Please save this reference for future correspondence.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-3 gap-6 mb-8 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-text-muted mb-1.5">
                    <Mail className={iconSize.sm} aria-hidden="true" />
                  </div>
                  <p className="font-medium text-foreground">Email confirmation</p>
                  <p className="text-sm text-text-muted">Sent to your email</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-text-muted mb-1.5">
                    <Clock className={iconSize.sm} aria-hidden="true" />
                  </div>
                  <p className="font-medium text-foreground">Response time</p>
                  <p className="text-sm text-text-muted">Under 24 hours</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-text-muted mb-1.5">
                    <Shield className={`${iconSize.sm} text-foreground`} aria-hidden="true" />
                  </div>
                  <p className="font-medium text-foreground">Priority</p>
                  <p className="text-sm text-text-muted">Standard</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/" className="text-sm font-medium text-foreground hover:text-foreground/70 transition-colors flex items-center gap-1">
                  <ArrowRight className={iconSize.sm} aria-hidden="true" />
                  Back to Help Center
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}