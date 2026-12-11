'use client';

import * as React from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Mail, Paperclip, X } from 'lucide-react';
import { iconSize } from '@/lib/icons';

const issueCategories = [
  { value: 'technical', label: 'Technical problem' },
  { value: 'account', label: 'Account problem' },
  { value: 'billing', label: 'Billing and payment' },
  { value: 'feature', label: 'Feature assistance' },
  { value: 'bug', label: 'Bug report' },
  { value: 'other', label: 'Other' },
];

const maxFileSize = 10 * 1024 * 1024;
const allowedTypes = ['image/png', 'image/jpeg', 'application/pdf', 'text/plain'];

export function ContactForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [attachment, setAttachment] = React.useState<File | null>(null);
  const [dragActive, setDragActive] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const subject = formData.get('subject') as string;
    const description = formData.get('description') as string;

    if (!name || !email || !subject || !description) {
      toast({
        title: 'Missing required fields',
        description: 'Please fill in all required fields before submitting.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    const data = new FormData();
    data.append('name', name);
    data.append('email', email);
    data.append('product', formData.get('product') as string || '');
    data.append('category', formData.get('category') as string || '');
    data.append('subject', subject);
    data.append('description', description);

    if (attachment) {
      data.append('attachment', attachment);
    }

    try {
      const response = await fetch('/api/support/submit', {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        const result = await response.json();
        window.location.href = `/contact/confirmation?ref=${encodeURIComponent(result.referenceNumber)}`;
      } else {
        const error = await response.json();
        toast({
          title: 'Submission failed',
          description: error.error || 'Please try again later.',
          variant: 'destructive',
        });
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Submission error:', error);
      toast({
        title: 'Network error',
        description: 'Please check your connection and try again.',
        variant: 'destructive',
      });
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > maxFileSize) {
        toast({
          title: 'File too large',
          description: 'Please upload a file smaller than 10MB.',
          variant: 'destructive',
        });
        return;
      }

      if (!allowedTypes.includes(file.type)) {
        toast({
          title: 'Invalid file type',
          description: 'Please upload an image (PNG, JPEG), PDF, or text file.',
          variant: 'destructive',
        });
        return;
      }

      setAttachment(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.size > maxFileSize) {
        toast({
          title: 'File too large',
          description: 'Please upload a file smaller than 10MB.',
          variant: 'destructive',
        });
        return;
      }
      if (!allowedTypes.includes(file.type)) {
        toast({
          title: 'Invalid file type',
          description: 'Please upload an image (PNG, JPEG), PDF, or text file.',
          variant: 'destructive',
        });
        return;
      }
      setAttachment(file);
    }
  };

  return (
    <div className="section-spacing">
      <div className="container-homepage">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-14 h-14 rounded-[10px] flex items-center justify-center mx-auto mb-6 bg-canvas-warm border border-border">
              <Mail className={`${iconSize.xl} text-foreground`} aria-hidden="true" />
            </div>
            <h1 className="text-[44px] sm:text-[56px] font-medium tracking-[-0.04em] leading-[1.1] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Contact Support
            </h1>
            <p className="text-base text-text-muted leading-[1.6] max-w-md mx-auto">
              Our support team is available to help you resolve issues and answer questions.
            </p>
          </div>

          <Card className="border border-border rounded-[var(--radius-card)] bg-surface">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-foreground mb-2 block">
                    Full name <span className="text-text-muted font-normal">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="mt-2 h-12"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                    Email address <span className="text-text-muted font-normal">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="mt-2 h-12"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="product" className="text-sm font-medium text-foreground mb-2 block">
                      Product
                    </Label>
                    <select
                      id="product"
                      name="product"
                      className="mt-2 w-full border border-border rounded-[var(--radius-input)] px-3 py-2.5 text-sm bg-surface focus:outline-none focus:border-foreground focus:ring-0 h-12"
                    >
                      <option value="">Select a product (optional)</option>
                      <option value="aide">Aide</option>
                      <option value="bro">Bro</option>
                      <option value="omix-websites">OMIX Websites</option>
                      <option value="general">General</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="category" className="text-sm font-medium text-foreground mb-2 block">
                      Issue category <span className="text-text-muted font-normal">*</span>
                    </Label>
                    <select
                      id="category"
                      name="category"
                      required
                      className="mt-2 w-full border border-border rounded-[var(--radius-input)] px-3 py-2.5 text-sm bg-surface focus:outline-none focus:border-foreground focus:ring-0 h-12"
                    >
                      <option value="">Select category</option>
                      {issueCategories.map((cat) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject" className="text-sm font-medium text-foreground mb-2 block">
                    Subject <span className="text-text-muted font-normal">*</span>
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Brief description of your issue"
                    className="mt-2 h-12"
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="text-sm font-medium text-foreground mb-2 block">
                    Detailed description <span className="text-text-muted font-normal">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    required
                    placeholder="Describe your issue or question in detail. Include any error messages, steps to reproduce, or context that will help our team assist you."
                    className="mt-2 min-h-[140px] resize-none"
                  />
                </div>

                <div>
                  <Label htmlFor="attachment" className="text-sm font-medium text-foreground mb-2 block">
                    Attachment (optional)
                  </Label>
                  <div
                    className={`mt-2 border-2 border-dashed rounded-[var(--radius-card)] p-6 text-center transition-colors ${
                      dragActive ? 'border-foreground bg-canvas-warm' : 'border-border'
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                  >
                    <input
                      id="attachment"
                      name="attachment"
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      aria-label="Upload attachment"
                    />
                    <button
                      type="button"
                      onClick={() => document.getElementById('attachment')?.click()}
                      className="text-sm text-foreground hover:opacity-70 transition-opacity flex items-center justify-center gap-1"
                    >
                      <Paperclip className={iconSize.sm} aria-hidden="true" />
                      {attachment ? attachment.name : 'Click to upload or drag and drop'}
                    </button>
                    <p className="text-xs text-text-muted mt-2">
                      PNG, JPEG, PDF, or TXT (max 10MB)
                    </p>
                    {attachment && (
                      <div className="mt-3 flex items-center justify-center gap-2 text-sm">
                        <span className="text-foreground">{attachment.name}</span>
                        <button
                          type="button"
                          onClick={() => setAttachment(null)}
                          className="text-text-muted hover:text-foreground transition-colors"
                          aria-label="Remove attachment"
                        >
                          <X className={iconSize.sm} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className={`${iconSize.md} mr-2 animate-spin`} aria-hidden="true" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Support Request'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}