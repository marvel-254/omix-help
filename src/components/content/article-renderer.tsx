import * as React from 'react';
import type { Block, CalloutTone } from '@/content/types';
import { Inline, headingId } from './inline';
import { CodeBlockView } from './code-block-view';
import { Icon } from '@/components/brand/icon';

const CALLOUT_META: Record<CalloutTone, { icon: string; label: string }> = {
  tip: { icon: 'tip', label: 'Tip' },
  info: { icon: 'info', label: 'Good to know' },
  warning: { icon: 'alert', label: 'Heads up' },
  danger: { icon: 'alert', label: 'Important' },
  success: { icon: 'check-circle', label: 'Success' },
};

function Callout({ tone, title, text }: { tone: CalloutTone; title?: string; text: string }) {
  const meta = CALLOUT_META[tone];
  return (
    <aside className={`callout callout-${tone}`} role="note">
      <span className="callout-icon" aria-hidden>
        <Icon name={meta.icon} className="h-4 w-4" strokeWidth={2.6} />
      </span>
      <div className="min-w-0">
        <p className="callout-title">{title || meta.label}</p>
        <div className="callout-body">
          <p>
            <Inline text={text} />
          </p>
        </div>
      </div>
    </aside>
  );
}

export function ArticleRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-custom">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={i} id={headingId(block.text)}>
                <Inline text={block.text} />
              </h2>
            );
          case 'h3':
            return (
              <h3 key={i} id={headingId(block.text)}>
                <Inline text={block.text} />
              </h3>
            );
          case 'p':
            return (
              <p key={i}>
                <Inline text={block.text} />
              </p>
            );
          case 'ul':
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Inline text={item} />
                  </li>
                ))}
              </ol>
            );
          case 'steps':
            return (
              <ol key={i} className="steps" aria-label="Step by step">
                {block.items.map((step, j) => (
                  <li key={j} className="step">
                    <span className="step-num" aria-hidden>
                      {j + 1}
                    </span>
                    <div>
                      <p className="step-title">{step.title}</p>
                      {step.body && (
                        <div className="step-body">
                          <Inline text={step.body} />
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            );
          case 'checklist':
            return (
              <ul key={i} className="checklist">
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            );
          case 'callout':
            return <Callout key={i} tone={block.tone} title={block.title} text={block.text} />;
          case 'code':
            return <CodeBlockView key={i} code={block.code} lang={block.lang} filename={block.filename} />;
          case 'quote':
            return (
              <blockquote key={i}>
                <Inline text={block.text} />
                {block.cite && <cite>— {block.cite}</cite>}
              </blockquote>
            );
          case 'table':
            return (
              <div key={i} className="my-7 overflow-x-auto rounded-2xl">
                <table>
                  <thead>
                    <tr>
                      {block.head.map((h, j) => (
                        <th key={j}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c}>
                            <Inline text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {block.caption && (
                  <p className="mt-2 text-center text-sm text-ink-soft">{block.caption}</p>
                )}
              </div>
            );
          case 'hr':
            return <hr key={i} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
