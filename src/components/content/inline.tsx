import * as React from 'react';
import Link from 'next/link';

// Minimal, safe inline formatter: **bold**, *italic*, `code`, [label](href).
// No dangerouslySetInnerHTML — everything becomes React nodes.

const TOKEN_RE = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)\s]+\))/g;

function renderToken(token: string, keyPrefix: string): React.ReactNode {
  if (token.startsWith('`') && token.endsWith('`')) {
    return <code key={keyPrefix}>{token.slice(1, -1)}</code>;
  }
  if (token.startsWith('**') && token.endsWith('**')) {
    return <strong key={keyPrefix}>{token.slice(2, -2)}</strong>;
  }
  if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
    return <em key={keyPrefix}>{token.slice(1, -1)}</em>;
  }
  const linkMatch = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token);
  if (linkMatch) {
    const [, label, href] = linkMatch;
    const external = /^https?:\/\//.test(href);
    if (external) {
      return (
        <a key={keyPrefix} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      );
    }
    return (
      <Link key={keyPrefix} href={href}>
        {label}
      </Link>
    );
  }
  return token;
}

const CODE_RE = /^`[^`]+`$/;
const BOLD_RE = /^\*\*[^*]+\*\*$/;
const ITALIC_RE = /^\*[^*\n]+\*$/;
const LINK_RE = /^\[[^\]]+\]\([^)\s]+\)$/;

export function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN_RE);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        const isToken =
          CODE_RE.test(part) || BOLD_RE.test(part) || ITALIC_RE.test(part) || LINK_RE.test(part);
        if (isToken) return renderToken(part, `t-${i}`);
        return <React.Fragment key={`x-${i}`}>{part}</React.Fragment>;
      })}
    </>
  );
}

export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
