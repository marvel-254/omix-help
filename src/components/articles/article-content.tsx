'use client';

import * as React from 'react';

export interface Attrs {
  level?: number;
  language?: string;
  src?: string;
  alt?: string;
  title?: string;
  type?: string;
  href?: string;
  [key: string]: unknown;
}

export interface Mark {
  type: string;
  attrs?: Attrs;
}

export interface Node {
  type: string;
  attrs?: Attrs;
  content?: Node[];
  text?: string;
  marks?: Mark[];
}

interface ArticleContentProps {
  content: Node;
}

function HeadingComponent({ level, children, className, style }: { level: number; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;
  return React.createElement(Tag, { className, style }, children);
}

export function ArticleContent({ content }: ArticleContentProps) {
  const renderNode = (node: Node, index: number): React.ReactNode => {
    const type = node.type;

    switch (type) {
      case 'doc':
        return (
          <div key={index} className="prose-custom">
            {node.content?.map(renderNode)}
          </div>
        );

      case 'heading':
        const level = node.attrs?.level || 1;
        const headingSizes = {
          1: 'text-[36px] sm:text-[44px] font-serif font-bold tracking-[-0.03em] leading-[1.1] mt-12 mb-6 text-foreground',
          2: 'text-[28px] sm:text-[32px] font-serif font-bold tracking-[-0.025em] leading-[1.2] mt-10 mb-4 text-foreground',
          3: 'text-[22px] sm:text-[24px] font-serif font-bold tracking-[-0.02em] leading-[1.3] mt-8 mb-3 text-foreground',
        };
        return (
          <HeadingComponent
            key={index}
            level={level}
            className={`${headingSizes[level as keyof typeof headingSizes] || headingSizes[3]}`}
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {node.content?.map(renderInlineNode)}
          </HeadingComponent>
        );

      case 'paragraph':
        return (
          <p key={index} className="leading-[1.7] text-foreground mb-6 text-pretty">
            {node.content?.map(renderInlineNode)}
          </p>
        );

      case 'bulletList':
        return (
          <ul key={index} className="list-disc pl-8 space-y-3 mb-6 text-foreground">
            {node.content?.map(renderNode)}
          </ul>
        );

      case 'orderedList':
        return (
          <ol key={index} className="list-decimal pl-8 space-y-3 mb-6 text-foreground">
            {node.content?.map(renderNode)}
          </ol>
        );

      case 'listItem':
        return (
          <li key={index} className="leading-[1.7] text-foreground pl-2">
            {node.content?.map(renderNode)}
          </li>
        );

      case 'codeBlock':
        const language = node.attrs?.language || '';
        return (
          <pre key={index} className="card reveal mb-8 p-4 lg:p-6 overflow-x-auto wobbly-md shadow-hard border-2 border-border">
            <code className={`language-${language} text-sm font-mono`}>
              {node.content?.[0]?.text || ''}
            </code>
          </pre>
        );

      case 'blockquote':
        return (
          <blockquote key={index} className="card reveal my-8 p-5 wobbly-md shadow-hard border-2 border-border">
            <p className="text-lg leading-[1.6] text-foreground">{node.content?.map(renderInlineNode)}</p>
          </blockquote>
        );

      case 'horizontalRule':
        return <hr key={index} className="border-border my-12" />;

      case 'table':
        return (
          <div key={index} className="overflow-x-auto mb-8">
            <table className="w-full border-collapse border border-border shadow-hard wobbly">
              <thead>
                <tr>
                  {node.content?.[0]?.content?.map((cell: Node, ci: number) => (
                    <th key={ci} className="border border-border px-5 py-3 text-left bg-muted font-serif font-bold text-foreground">
                      {cell.content?.map(renderInlineNode)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {node.content?.slice(1).map((row: Node, ri: number) => (
                  <tr key={ri}>
                    {row.content?.map((cell: Node, ci: number) => (
                      <td key={ci} className="border border-border px-5 py-3 text-foreground">
                        {cell.content?.map(renderInlineNode)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'tableRow':
        return null;

      case 'tableCell':
      case 'tableHeader':
        return null;

      case 'image':
        const src = node.attrs?.src || '';
        const alt = node.attrs?.alt || '';
        const title = node.attrs?.title || '';
        return (
          <figure key={index} className="my-10">
            <div className="relative wobbly shadow-hard border-2 border-border overflow-hidden">
              <img
                src={src}
                alt={alt}
                title={title}
                className="max-w-full h-auto"
                loading="lazy"
              />
            </div>
            {(alt || title) && (
              <figcaption className="text-sm text-foreground/80 text-center mt-3 text-pretty">
                {alt || title}
              </figcaption>
            )}
          </figure>
        );

      case 'callout':
        const calloutType = node.attrs?.type || 'info';
        const calloutStyles: Record<string, string> = {
          info: 'border-accent bg-accent/50 text-foreground',
          warning: 'border-accent bg-accent/50 text-foreground',
          danger: 'border-accent bg-accent/50 text-foreground',
          success: 'border-accent bg-accent/50 text-foreground',
          note: 'border-border bg-muted text-foreground',
        };
        const calloutIcons: Record<string, React.ReactNode> = {
          info: <span className="font-mono text-xs">i</span>,
          warning: <span className="font-mono text-xs">!</span>,
          danger: <span className="font-mono text-xs">×</span>,
          success: <span className="font-mono text-xs">✓</span>,
          note: <span className="font-mono text-xs">~</span>,
        };
        return (
          <div
            key={index}
            className={`card reveal pl-4 my-8 wobbly-md shadow-hard border-2 border-border ${calloutStyles[calloutType] || calloutStyles.info} flex gap-3 p-4`}
          >
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono" style={{ background: 'currentColor', color: 'inherit' }}>
              {calloutIcons[calloutType] || calloutIcons.info}
            </span>
            <div className="text-foreground">{node.content?.map(renderNode)}</div>
          </div>
        );

      default:
        return (
          <div key={index} className="text-sm text-foreground/60">
            Unknown node type: {type}
          </div>
        );
    }
  };

  const renderInlineNode = (node: Node, index: number): React.ReactNode => {
    const type = node.type;

    switch (type) {
      case 'text':
        let text = node.text || '';
        let marks = node.marks || [];

        let result: React.ReactNode = text;

        marks.forEach((mark) => {
          const markType = mark.type;
          if (markType === 'bold') {
            result = <strong key={index}>{result}</strong>;
          } else if (markType === 'italic') {
            result = <em key={index}>{result}</em>;
          } else if (markType === 'code') {
            result = <code key={index} className="bg-muted px-1.5 py-0.5 wobbly-md font-mono text-sm border border-border text-foreground">{result}</code>;
          } else if (markType === 'link') {
            const href = mark.attrs?.href || '#';
            result = (
              <a
                key={index}
                href={href}
                className="text-accent underline underline-offset-2 decoration-accent hover:text-accent-foreground decoration-accent/30 transition-colors"
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {result}
              </a>
            );
          } else if (markType === 'strike') {
            result = <del key={index}>{result}</del>;
          }
        });

        return result;

      case 'hardBreak':
        return <br key={index} />;

      default:
        return <span key={index}>{JSON.stringify(node)}</span>;
    }
  };

  return <>{renderNode(content, 0)}</>;
}
