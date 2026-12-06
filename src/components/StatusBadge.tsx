import React from 'react';
import { ProjectStatus, ArticleKind, ToolboxStatus } from '../types/content';

export const StatusBadge: React.FC<{ status: ProjectStatus; className?: string }> = ({
  status,
  className = '',
}) => {
  const styles: Record<ProjectStatus, string> = {
    Completed:
      'border-phosphor/40 bg-phosphor-surface text-phosphor',
    'In Progress':
      'border-amber/40 bg-amber-surface text-amber',
    Experimental:
      'border-sky-400/40 bg-sky-400/10 text-sky-300',
    Planned:
      'border-border-strong bg-bg-secondary text-text-secondary',
  };

  const dotColors: Record<ProjectStatus, string> = {
    Completed: 'bg-phosphor',
    'In Progress': 'bg-amber',
    Experimental: 'bg-sky-400',
    Planned: 'bg-text-muted',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-wider border rounded-sm ${styles[status]} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColors[status]}`} />
      {status}
    </span>
  );
};

export const ArticleKindBadge: React.FC<{ kind: ArticleKind }> = ({ kind }) => {
  const isPublished = kind === 'Published Write-up';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider border rounded-sm ${
        isPublished
          ? 'border-phosphor/40 bg-phosphor-surface text-phosphor'
          : 'border-amber/40 bg-amber-surface text-amber'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${isPublished ? 'bg-phosphor' : 'bg-amber'}`} />
      {kind}
    </span>
  );
};

export const ToolboxStatusBadge: React.FC<{ status: ToolboxStatus }> = ({ status }) => {
  const map: Record<ToolboxStatus, string> = {
    'Used in Projects': 'border-phosphor/40 bg-phosphor-surface text-phosphor',
    'Practiced in Labs': 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
    'Actively Learning': 'border-amber/40 bg-amber-surface text-amber',
    'Currently Exploring': 'border-border-strong bg-bg-primary text-text-secondary',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border rounded-sm ${map[status]}`}
    >
      {status}
    </span>
  );
};
