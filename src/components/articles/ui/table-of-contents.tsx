'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { iconSize } from '@/lib/icons';
import { ChevronRight, Minus, FileText } from 'lucide-react';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  items: TocItem[];
  className?: string;
}

function generateId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function extractHeadings(content: React.ReactNode): TocItem[] {
  const headings: TocItem[] = [];
  
  function traverse(node: React.ReactNode) {
    if (!node) return;
    
    if (React.isValidElement(node)) {
      const element = node as React.ReactElement<{ children?: React.ReactNode; id?: string }>;
      const tagName = element.type as string;
      const props = element.props;
      
      if (typeof tagName === 'string' && tagName.match(/^h[1-6]$/i)) {
        const level = parseInt(tagName.charAt(1), 10);
        const text = React.Children.toArray(props.children)
          .filter(child => typeof child === 'string')
          .join('');
        
        if (text.trim()) {
          const id = props.id || generateId(text);
          headings.push({ id, text: text.trim(), level });
        }
      }
      
      if (props.children) {
        React.Children.forEach(props.children, traverse);
      }
    } else if (Array.isArray(node)) {
      node.forEach(traverse);
    }
  }
  
  traverse(content);
  return headings;
}

export function TableOfContents({ items: providedItems, className }: TableOfContentsProps) {
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [items, setItems] = React.useState<TocItem[]>(providedItems);
  const observerRef = React.useRef<IntersectionObserver | null>(null);

  React.useEffect(() => {
    setItems(providedItems);
  }, [providedItems]);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-80px 0px -80% 0px',
        threshold: 0,
      }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  const scrollToHeading = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  const maxLevel = items.reduce((max, item) => Math.max(max, item.level), 1);
  const minLevel = items.reduce((min, item) => Math.min(min, item.level), 6);

  if (items.length === 0) return null;

  return (
    <nav
      className={cn(
        'toc-container sticky top-24 max-h-[calc(100vh_-_8rem)] overflow-y-auto',
        'space-y-1 pr-2',
        className
      )}
      aria-label="Table of contents"
    >
      <div className="flex items-center justify-between px-2 py-2 mb-2 border-b border-border">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          On this page
        </h3>
        <span className="text-xs text-text-muted">
          {items.length} sections
        </span>
      </div>
      <ul className="space-y-1" role="list">
        {items.map((item, index) => {
          const isActive = activeId === item.id;
          const indentLevel = item.level - minLevel;
          
          return (
            <li
              key={item.id}
              className={cn(
                'transition-all duration-150',
                isActive && 'text-foreground'
              )}
              style={{ 
                paddingLeft: `${indentLevel * 16 + 8}px`,
                fontSize: indentLevel > 0 ? '0.8125rem' : '0.875rem',
                fontWeight: isActive ? 600 : 400,
              }}
            >
              <a
                href={`#${item.id}`}
                onClick={(e) => scrollToHeading(item.id, e)}
                className={cn(
                  'flex items-center gap-2 px-2 py-1.5 rounded-lg',
                  'text-text-muted hover:text-foreground transition-colors',
                  isActive && 'text-foreground bg-canvas-warm/50'
                )}
                style={{
                  borderLeft: isActive ? '2px solid currentColor' : '2px solid transparent',
                }}
              >
                <span className="flex-shrink-0" style={{ width: '6px', height: '6px' }}>
                  {isActive ? (
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full border border-border/50 hover:border-foreground/30 transition-colors" />
                  )}
                </span>
                <span className="truncate block">{item.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function useTableOfContents(content: React.ReactNode): TocItem[] {
  return React.useMemo(() => extractHeadings(content), [content]);
}

export function AutoTableOfContents({ 
  children, 
  className,
  minLevel = 2,
  maxLevel = 3 
}: { 
  children: React.ReactNode;
  className?: string;
  minLevel?: number;
  maxLevel?: number;
}) {
  const [headings, setHeadings] = React.useState<TocItem[]>([]);
  
  React.useEffect(() => {
    const extracted = extractHeadings(children);
    const filtered = extracted.filter(h => h.level >= minLevel && h.level <= maxLevel);
    setHeadings(filtered);
  }, [children, minLevel, maxLevel]);
  
  if (headings.length === 0) return null;
  
  return (
    <TableOfContents items={headings} className={className} />
  );
}