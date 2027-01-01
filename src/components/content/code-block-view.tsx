'use client';

import * as React from 'react';
import { Check, Copy } from 'lucide-react';

const LANGUAGE_LABELS: Record<string, string> = {
  js: 'JavaScript',
  ts: 'TypeScript',
  tsx: 'TSX',
  jsx: 'JSX',
  css: 'CSS',
  json: 'JSON',
  bash: 'Bash',
  sh: 'Shell',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
};

export function CodeBlockView({ code, lang, filename }: { code: string; lang?: string; filename?: string }) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const label = filename || LANGUAGE_LABELS[(lang || '').toLowerCase()] || lang || 'Code';

  return (
    <div className="group/code relative mb-6 overflow-hidden rounded-2xl border-[2.5px] border-ink shadow-hard">
      <div className="flex items-center justify-between gap-3 border-b-2 border-ink/80 bg-ink px-4 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-accent" />
            <span className="h-3 w-3 rounded-full bg-sun" />
            <span className="h-3 w-3 rounded-full bg-leaf" />
          </span>
          <span className="truncate font-mono text-xs font-bold uppercase tracking-wider text-paper/70">
            {label}
          </span>
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-paper/25 px-2.5 py-1 font-mono text-xs font-bold text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
          aria-label={copied ? 'Code copied' : 'Copy code'}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto bg-[#2b2722] p-4 text-[0.9rem] leading-relaxed text-[#f7f1e3]">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}
