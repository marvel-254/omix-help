'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { iconSize } from '@/lib/icons';
import { 
  Info, 
  AlertTriangle, 
  AlertCircle, 
  CheckCircle2, 
  Lightbulb, 
  BookOpen,
  Flag,
  Zap,
  Shield,
  GitBranch,
  Terminal,
  Globe,
  Lock,
  Database,
  Mail,
  User,
  Settings,
  HelpCircle,
  ExternalLink 
} from 'lucide-react';

type CalloutType = 
  | 'info' 
  | 'warning' 
  | 'danger' 
  | 'success' 
  | 'tip' 
  | 'note'
  | 'example'
  | 'code'
  | 'security'
  | 'api'
  | 'database'
  | 'email'
  | 'user'
  | 'settings'
  | 'deployment'
  | 'domain'
  | 'integration';

const CALLOUT_CONFIG: Record<CalloutType, {
  icon: React.ReactNode;
  borderColor: string;
  bgColor: string;
  textColor: string;
  iconColor: string;
  label: string;
}> = {
  info: {
    icon: <Info className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-blue',
    bgColor: 'bg-accent-pale-blue/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-blue',
    label: 'Information',
  },
  warning: {
    icon: <AlertTriangle className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-yellow',
    bgColor: 'bg-accent-pale-yellow/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-yellow',
    label: 'Warning',
  },
  danger: {
    icon: <AlertCircle className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-red',
    bgColor: 'bg-accent-pale-red/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-red',
    label: 'Danger',
  },
  success: {
    icon: <CheckCircle2 className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-green',
    bgColor: 'bg-accent-pale-green/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-green',
    label: 'Success',
  },
  tip: {
    icon: <Lightbulb className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-purple',
    bgColor: 'bg-accent-pale-purple/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-purple',
    label: 'Tip',
  },
  note: {
    icon: <BookOpen className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-border',
    bgColor: 'bg-canvas-warm/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-text-muted',
    label: 'Note',
  },
  example: {
    icon: <Zap className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-orange',
    bgColor: 'bg-accent-pale-orange/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-orange',
    label: 'Example',
  },
  code: {
    icon: <Terminal className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-teal',
    bgColor: 'bg-accent-pale-teal/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-teal',
    label: 'Code Example',
  },
  security: {
    icon: <Shield className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-red',
    bgColor: 'bg-accent-pale-red/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-red',
    label: 'Security',
  },
  api: {
    icon: <GitBranch className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-blue',
    bgColor: 'bg-accent-pale-blue/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-blue',
    label: 'API Reference',
  },
  database: {
    icon: <Database className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-green',
    bgColor: 'bg-accent-pale-green/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-green',
    label: 'Database',
  },
  email: {
    icon: <Mail className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-purple',
    bgColor: 'bg-accent-pale-purple/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-purple',
    label: 'Email',
  },
  user: {
    icon: <User className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-blue',
    bgColor: 'bg-accent-pale-blue/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-blue',
    label: 'User',
  },
  settings: {
    icon: <Settings className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-border',
    bgColor: 'bg-muted/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-text-muted',
    label: 'Settings',
  },
  deployment: {
    icon: <Globe className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-green',
    bgColor: 'bg-accent-pale-green/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-green',
    label: 'Deployment',
  },
  domain: {
    icon: <Globe className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-orange',
    bgColor: 'bg-accent-pale-orange/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-orange',
    label: 'Domain',
  },
  integration: {
    icon: <GitBranch className={iconSize.md} aria-hidden="true" />,
    borderColor: 'border-accent-pale-purple',
    bgColor: 'bg-accent-pale-purple/50',
    textColor: 'text-text-secondary',
    iconColor: 'text-accent-pale-purple',
    label: 'Integration',
  },
};

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
  icon?: React.ReactNode;
}

export function Callout({ 
  type = 'info', 
  title, 
  children, 
  className,
  collapsible = false,
  defaultOpen = true,
  icon: customIcon,
}: CalloutProps) {
  const config = CALLOUT_CONFIG[type];
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  
  const icon = customIcon || config.icon;

  if (collapsible && !isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          'w-full text-left p-4 border rounded-[var(--radius-card)] transition-colors',
          config.borderColor,
          config.bgColor,
          'hover:border-foreground/20',
          className
        )}
        aria-expanded="false"
        aria-controls={`callout-${type}`}
      >
        <div className="flex items-center gap-3">
          <span className={cn('flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center', config.iconColor)}>
            {icon}
          </span>
          <span className={cn('font-medium', config.textColor)}>
            {title || config.label}
          </span>
          <span className="ml-auto text-text-muted text-sm">
            Click to expand
          </span>
        </div>
      </button>
    );
  }

  return (
    <div
      id={`callout-${type}`}
      className={cn(
        'relative rounded-[var(--radius-card)] p-4 border-l-4 transition-colors',
        config.borderColor,
        config.bgColor,
        className
      )}
      role="note"
      aria-label={title || config.label}
    >
      <div className="flex gap-3">
        <span className={cn('flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5', config.iconColor)}>
          {icon}
        </span>
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className={cn('font-medium mb-2', config.textColor)}>
              {title}
            </h4>
          )}
          <div className={cn('prose-custom', config.textColor)}>
            {children}
          </div>
        </div>
        {collapsible && (
          <button
            onClick={() => setIsOpen(false)}
            className="flex-shrink-0 p-1 rounded-lg text-text-muted hover:text-foreground hover:bg-surface transition-colors"
            aria-label="Collapse"
            aria-expanded="true"
          >
            <ExternalLink className={iconSize.sm} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export const InfoCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="info" title={title} {...props}>{children}</Callout>;

export const WarningCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="warning" title={title} {...props}>{children}</Callout>;

export const DangerCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="danger" title={title} {...props}>{children}</Callout>;

export const SuccessCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="success" title={title} {...props}>{children}</Callout>;

export const TipCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="tip" title={title} {...props}>{children}</Callout>;

export const NoteCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="note" title={title} {...props}>{children}</Callout>;

export const ExampleCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="example" title={title} {...props}>{children}</Callout>;

export const CodeCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="code" title={title} {...props}>{children}</Callout>;

export const SecurityCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="security" title={title} {...props}>{children}</Callout>;

export const ApiCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="api" title={title} {...props}>{children}</Callout>;

export const DeploymentCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="deployment" title={title} {...props}>{children}</Callout>;

export const DomainCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="domain" title={title} {...props}>{children}</Callout>;

export const IntegrationCallout = ({ children, title, ...props }: Omit<CalloutProps, 'type'>) => 
  <Callout type="integration" title={title} {...props}>{children}</Callout>;