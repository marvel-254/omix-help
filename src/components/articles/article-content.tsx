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

function HeadingComponent({ level, children, className }: { level: number; children: React.ReactNode; className?: string }) {
  const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;
  return React.createElement(Tag, { className }, children);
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
        return (
          <HeadingComponent key={index} level={level} className="font-semibold tracking-tight">
            {node.content?.map(renderInlineNode)}
          </HeadingComponent>
        );

      case 'paragraph':
        return (
          <p key={index}>
            {node.content?.map(renderInlineNode)}
          </p>
        );

      case 'bulletList':
        return (
          <ul key={index} className="list-disc pl-6 space-y-2">
            {node.content?.map(renderNode)}
          </ul>
        );

      case 'orderedList':
        return (
          <ol key={index} className="list-decimal pl-6 space-y-2">
            {node.content?.map(renderNode)}
          </ol>
        );

      case 'listItem':
        return (
          <li key={index} className="leading-[1.7]">
            {node.content?.map(renderNode)}
          </li>
        );

      case 'codeBlock':
        const language = node.attrs?.language || '';
        return (
          <pre key={index} className="bg-muted p-4 rounded-lg overflow-x-auto mb-6">
            <code className={`language-${language} text-sm font-mono`}>
              {node.content?.[0]?.text || ''}
            </code>
          </pre>
        );

      case 'blockquote':
        return (
          <blockquote key={index} className="border-l-4 border-accent-primary pl-4 italic text-secondary my-6">
            {node.content?.map(renderInlineNode)}
          </blockquote>
        );

      case 'horizontalRule':
        return <hr key={index} className="border-border my-10" />;

      case 'table':
        return (
          <div key={index} className="overflow-x-auto mb-6">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {node.content?.[0]?.content?.map((cell: Node, ci: number) => (
                    <th key={ci} className="border border-border px-4 py-2 text-left bg-muted font-semibold">
                      {cell.content?.map(renderInlineNode)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {node.content?.slice(1).map((row: Node, ri: number) => (
                  <tr key={ri}>
                    {row.content?.map((cell: Node, ci: number) => (
                      <td key={ci} className="border border-border px-4 py-2">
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
          <figure key={index} className="my-6">
            <img
              src={src}
              alt={alt}
              title={title}
              className="rounded-lg max-w-full h-auto"
            />
            {(alt || title) && (
              <figcaption className="text-sm text-muted-foreground text-center mt-2">
                {alt || title}
              </figcaption>
            )}
          </figure>
        );

      case 'callout':
        const calloutType = node.attrs?.type || 'info';
        const calloutStyles: Record<string, string> = {
          info: 'border-accent-primary bg-accent-primary/5',
          warning: 'border-warning bg-warning/5',
          danger: 'border-danger bg-danger/5',
          success: 'border-success bg-success/5',
          note: 'border-secondary bg-secondary/5',
        };
        return (
          <div
            key={index}
            className={`border-l-4 pl-4 my-6 rounded-r-lg ${calloutStyles[calloutType] || calloutStyles.info}`}
          >
            {node.content?.map(renderNode)}
          </div>
        );

      default:
        return (
          <div key={index} className="text-sm text-muted-foreground">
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
            result = <code key={index} className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">{result}</code>;
          } else if (markType === 'link') {
            const href = mark.attrs?.href || '#';
            result = (
              <a
                key={index}
                href={href}
                className="text-accent-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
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