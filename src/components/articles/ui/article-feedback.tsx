'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { iconSize } from '@/lib/icons';
import { ThumbsUp, ThumbsDown, MessageSquare, Send, Check, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface ArticleFeedbackProps {
  articleId: string;
  articleSlug: string;
  initialHelpful?: boolean | null;
  initialCount?: { helpful: number; notHelpful: number };
}

export function ArticleFeedback({ 
  articleId, 
  articleSlug,
  initialHelpful = null,
  initialCount = { helpful: 0, notHelpful: 0 },
}: ArticleFeedbackProps) {
  const [userVote, setUserVote] = React.useState<'helpful' | 'not-helpful' | null>(initialHelpful === true ? 'helpful' : initialHelpful === false ? 'not-helpful' : null);
  const [showComment, setShowComment] = React.useState(false);
  const [comment, setComment] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [counts, setCounts] = React.useState(initialCount);
  const router = useRouter();

  const handleVote = async (vote: 'helpful' | 'not-helpful') => {
    if (submitting) return;
    
    if (userVote === vote) {
      setUserVote(null);
      setCounts(prev => ({ ...prev, [vote === 'helpful' ? 'helpful' : 'notHelpful']: prev[vote === 'helpful' ? 'helpful' : 'notHelpful'] - 1 }));
      try {
        await fetch(`/api/articles/${articleSlug}/feedback`, {
          method: 'DELETE',
        });
      } catch {}
      return;
    }

    setSubmitting(true);
    const previousVote = userVote;
    setUserVote(vote);
    
    setCounts(prev => {
      const next = { ...prev };
      if (previousVote) {
        next[previousVote === 'helpful' ? 'helpful' : 'notHelpful']--;
      }
      next[vote === 'helpful' ? 'helpful' : 'notHelpful']++;
      return next;
    });

    try {
      const response = await fetch(`/api/articles/${articleSlug}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ helpful: vote === 'helpful', comment: undefined }),
      });
      
      if (!response.ok) throw new Error('Failed to submit');
      
      if (vote === 'not-helpful') {
        setShowComment(true);
      } else {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
      }
    } catch {
      setUserVote(previousVote);
      setCounts(prev => {
        const next = { ...prev };
        if (previousVote) {
          next[previousVote === 'helpful' ? 'helpful' : 'notHelpful']++;
        }
        next[vote === 'helpful' ? 'helpful' : 'notHelpful']--;
        return next;
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || submitting) return;
    
    setSubmitting(true);
    try {
      await fetch(`/api/articles/${articleSlug}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ helpful: false, comment: comment.trim() }),
      });
      setShowComment(false);
      setComment('');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch {
      // Error handled silently
    } finally {
      setSubmitting(false);
    }
  };

  const total = counts.helpful + counts.notHelpful;
  const helpfulPercent = total > 0 ? Math.round((counts.helpful / total) * 100) : 0;

  return (
    <section className="feedback-section py-12 border-t border-border" aria-labelledby="feedback-heading">
      <div className="max-w-[var(--max-width-article)]">
        <div className="eyebrow mb-3">Feedback</div>
        <h2 id="feedback-heading" className="text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
          Was this article helpful?
        </h2>

        {submitted && (
          <div className="mb-6 p-4 rounded-[var(--radius-card)] bg-accent-pale-green/50 border border-accent-pale-green/50 flex items-center gap-3 animate-slide-down">
            <Check className={`${iconSize.md} text-accent-pale-green`} aria-hidden="true" />
            <span className="text-text-secondary">Thank you for your feedback!</span>
          </div>
        )}

        <div className="flex gap-3 mb-6">
          <Button
            variant={userVote === 'helpful' ? 'primary' : 'secondary'}
            size="lg"
            className="flex-1 flex items-center justify-center gap-2"
            onClick={() => handleVote('helpful')}
            disabled={submitting}
            aria-pressed={userVote === 'helpful'}
          >
            <ThumbsUp className={iconSize.md} aria-hidden="true" />
            <span>Yes, helpful</span>
            {counts.helpful > 0 && (
              <span className={cn('text-sm font-medium', userVote === 'helpful' ? 'text-primary-foreground' : 'text-text-muted')}>
                {counts.helpful}
              </span>
            )}
          </Button>

          <Button
            variant={userVote === 'not-helpful' ? 'primary' : 'secondary'}
            size="lg"
            className="flex-1 flex items-center justify-center gap-2"
            onClick={() => handleVote('not-helpful')}
            disabled={submitting}
            aria-pressed={userVote === 'not-helpful'}
          >
            <ThumbsDown className={iconSize.md} aria-hidden="true" />
            <span>No, not helpful</span>
            {counts.notHelpful > 0 && (
              <span className={cn('text-sm font-medium', userVote === 'not-helpful' ? 'text-primary-foreground' : 'text-text-muted')}>
                {counts.notHelpful}
              </span>
            )}
          </Button>
        </div>

        {showComment && (
          <form onSubmit={handleSubmitComment} className="space-y-4 animate-slide-down">
            <p className="text-sm text-text-muted">
              We're sorry to hear that. Please tell us what we can improve:
            </p>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What was missing or incorrect? (Optional)"
              className="min-h-[100px]"
              disabled={submitting}
              aria-label="Feedback comment"
            />
            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={submitting}
                className="flex-1"
              >
                {submitting ? (
                  <>
                    <Loader2 className={`${iconSize.md} mr-2 animate-spin`} aria-hidden="true" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className={`${iconSize.md} mr-2`} aria-hidden="true" />
                    Submit Feedback
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => { setShowComment(false); setComment(''); }}
                disabled={submitting}
                className="flex-1"
              >
                <X className={`${iconSize.md} mr-2`} aria-hidden="true" />
                Cancel
              </Button>
            </div>
          </form>
        )}

        {total > 0 && (
          <div className="mt-8 pt-8 border-t border-border">
            <div className="flex items-center justify-between text-sm text-text-muted mb-2">
              <span>Helpfulness rating</span>
              <span className="font-medium text-foreground">{helpfulPercent}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-accent-pale-green to-accent-pale-blue rounded-full transition-all duration-500"
                style={{ width: `${helpfulPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-text-muted mt-1">
              <span>{counts.helpful} helpful</span>
              <span>{counts.notHelpful} not helpful</span>
              <span>{total} votes total</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function FeedbackButton({ 
  articleId, 
  articleSlug,
  initialHelpful = null,
  initialCount = { helpful: 0, notHelpful: 0 },
}: ArticleFeedbackProps) {
  const [showDialog, setShowDialog] = React.useState(false);

  return (
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
      <DialogTrigger asChild>
        <Button 
          variant="secondary" 
          size="sm" 
          className="gap-1.5"
          onClick={() => setShowDialog(true)}
        >
          <MessageSquare className={iconSize.sm} aria-hidden="true" />
          Feedback
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Article Feedback</DialogTitle>
        </DialogHeader>
        <ArticleFeedback 
          articleId={articleId} 
          articleSlug={articleSlug}
          initialHelpful={initialHelpful}
          initialCount={initialCount}
        />
      </DialogContent>
    </Dialog>
  );
}