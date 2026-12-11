'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Mail, Clock, Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function ConfirmationPage() {
  const searchParams = useSearchParams();
  const referenceNumber = searchParams.get('ref');

  return (
    <div className="py-12 sm:py-16 min-h-[60vh] flex items-center">
      <div className="container-homepage">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="bg-success/5 border-success/20">
            <CardContent className="p-8 sm:p-12">
              <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-success" aria-hidden="true" />
              </div>

              <h1 className="text-[32px] sm:text-[40px] font-semibold tracking-tight mb-4">
                Request Submitted Successfully
              </h1>

              <p className="text-lg text-secondary mb-8">
                Thank you for contacting OMIX Support. We've received your request and will get back to you shortly.
              </p>

              {referenceNumber && (
                <div className="bg-background border border-border rounded-[var(--radius-card)] p-6 mb-8">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Shield className="h-5 w-5 text-success" aria-hidden="true" />
                    <span className="text-sm font-medium text-foreground">Your Reference Number</span>
                  </div>
                  <Badge variant="default" className="text-lg px-4 py-2 font-mono">
                    {referenceNumber}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-3">
                    Please save this reference number for future correspondence.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-3 gap-6 mb-8 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-success mb-1">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="font-medium text-foreground">Email confirmation</p>
                  <p className="text-sm text-secondary">Sent to your email</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-success mb-1">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="font-medium text-foreground">Response time</p>
                  <p className="text-sm text-secondary">Under 24 hours</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-success mb-1">
                    <Shield className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="font-medium text-foreground">Priority</p>
                  <p className="text-sm text-secondary">Standard</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/">
                  <ArrowRight className="h-4 w-4 mr-1" aria-hidden="true" />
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