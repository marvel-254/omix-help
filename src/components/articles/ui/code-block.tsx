'use client';

import * as React from 'react';
import { codeToHtml } from 'shiki';
import { cn } from '@/lib/utils';
import { iconSize } from '@/lib/icons';
import { Copy, Check, Download, Maximize2, Minimize2 } from 'lucide-react';

const languageNames: Record<string, string> = {
  js: 'JavaScript',
  ts: 'TypeScript',
  jsx: 'React JSX',
  tsx: 'React TSX',
  py: 'Python',
  rb: 'Ruby',
  go: 'Go',
  rs: 'Rust',
  java: 'Java',
  cs: 'C#',
  cpp: 'C++',
  c: 'C',
  php: 'PHP',
  sh: 'Shell',
  bash: 'Bash',
  zsh: 'Zsh',
  fish: 'Fish',
  ps1: 'PowerShell',
  sql: 'SQL',
  html: 'HTML',
  css: 'CSS',
  scss: 'SCSS',
  less: 'Less',
  json: 'JSON',
  yaml: 'YAML',
  yml: 'YAML',
  toml: 'TOML',
  ini: 'INI',
  xml: 'XML',
  md: 'Markdown',
  mdx: 'MDX',
  dockerfile: 'Dockerfile',
  makefile: 'Makefile',
  tf: 'Terraform',
  hcl: 'HCL',
  graphql: 'GraphQL',
  proto: 'Protobuf',
  swift: 'Swift',
  kt: 'Kotlin',
  dart: 'Dart',
  lua: 'Lua',
  r: 'R',
  vim: 'Vim',
};

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
  theme?: 'github-dark' | 'github-light';
  wrapLines?: boolean;
}

export function CodeBlock({
  code,
  language = 'text',
  filename,
  showLineNumbers = true,
  highlightLines = [],
  theme = 'github-dark',
  wrapLines = true,
}: CodeBlockProps) {
  const [highlightedCode, setHighlightedCode] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const preRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMounted(true);
    const themeKey = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'github-dark'
      : 'github-light';
    
    codeToHtml(code, {
      lang: language,
      theme: themeKey,
    }).then((html) => {
      setHighlightedCode(html);
    });
  }, [code, language, theme]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `code.${language}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExpand = () => {
    setExpanded(!expanded);
  };

  if (!mounted) {
    return (
      <div className="code-block-skeleton" aria-hidden="true">
        <div className="h-8 bg-muted/50 rounded-t-[var(--radius-card)] animate-pulse" />
        <div className="h-32 bg-muted/50 animate-pulse" />
      </div>
    );
  }

  const displayLanguage = languageNames[language.toLowerCase()] || language;

  return (
    <div className={cn('code-block relative rounded-[var(--radius-card)] overflow-hidden border border-border', {
      'shadow-lg': expanded,
      'z-10': expanded,
    })}>
      <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border-b border-border">
        <div className="flex items-center gap-3">
          {filename && (
            <span className="font-mono text-xs text-text-muted truncate max-w-[200px]">
              {filename}
            </span>
          )}
          <span className="text-xs font-medium text-text-muted uppercase tracking-wide">
            {displayLanguage}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="btn-ghost h-8 w-8 p-0 flex items-center justify-center rounded-lg text-text-muted hover:text-foreground hover:bg-surface transition-colors"
            aria-label={copied ? 'Copied!' : 'Copy code'}
            title={copied ? 'Copied!' : 'Copy code'}
          >
            {copied ? (
              <Check className={iconSize.sm} style={{ color: '#22c55e' }} aria-hidden="true" />
            ) : (
              <Copy className={iconSize.sm} aria-hidden="true" />
            )}
          </button>
          <button
            onClick={handleDownload}
            className="btn-ghost h-8 w-8 p-0 flex items-center justify-center rounded-lg text-text-muted hover:text-foreground hover:bg-surface transition-colors"
            aria-label="Download code"
            title="Download code"
          >
            <Download className={iconSize.sm} aria-hidden="true" />
          </button>
          <button
            onClick={handleExpand}
            className="btn-ghost h-8 w-8 p-0 flex items-center justify-center rounded-lg text-text-muted hover:text-foreground hover:bg-surface transition-colors"
            aria-label={expanded ? 'Minimize' : 'Expand'}
            title={expanded ? 'Minimize' : 'Expand'}
          >
            {expanded ? (
              <Minimize2 className={iconSize.sm} aria-hidden="true" />
            ) : (
              <Maximize2 className={iconSize.sm} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <div
        ref={preRef}
        className={cn(
          'overflow-x-auto',
          wrapLines ? '' : 'whitespace-pre'
        )}
        style={{
          maxHeight: expanded ? 'none' : '500px',
        }}
      >
        {highlightedCode ? (
          <div
            className={cn('shiki-code', {
              'line-numbers': showLineNumbers,
            })}
            dangerouslySetInnerHTML={{ __html: highlightedCode }}
          />
        ) : (
          <pre className="p-4 m-0 font-mono text-sm">
            <code>{code}</code>
          </pre>
        )}
      </div>
      {expanded && (
        <div
          className="fixed inset-0 bg-black/80 z-[9] flex items-center justify-center p-4"
          onClick={() => setExpanded(false)}
          aria-hidden="true"
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] rounded-[var(--radius-card)] overflow-hidden border border-border bg-background"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border-b border-border">
              <div className="flex items-center gap-3">
                {filename && (
                  <span className="font-mono text-xs text-text-muted truncate max-w-[300px]">
                    {filename}
                  </span>
                )}
                <span className="text-xs font-medium text-text-muted uppercase tracking-wide">
                  {displayLanguage}
                </span>
              </div>
              <button
                onClick={() => setExpanded(false)}
                className="btn-ghost h-8 w-8 p-0 flex items-center justify-center rounded-lg text-text-muted hover:text-foreground hover:bg-surface transition-colors"
                aria-label="Close expanded view"
              >
                <Minimize2 className={iconSize.sm} aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-x-auto overflow-y-auto max-h-[calc(90vh_-_48px)]">
              <div
                className={cn('shiki-code p-4', {
                  'line-numbers': showLineNumbers,
                })}
                dangerouslySetInnerHTML={{ __html: highlightedCode || '' }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function InlineCode({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <code className={cn('bg-muted px-1.5 py-0.5 rounded text-sm font-mono', className)}>
      {children}
    </code>
  );
}