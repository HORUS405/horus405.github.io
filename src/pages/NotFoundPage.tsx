import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Terminal, FolderGit2, BookOpen } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-surface border border-amber/40 rounded-sm text-xs font-mono text-amber">
        <Terminal className="w-3.5 h-3.5" />
        <span>SIGSEGV // 0x00000404 UNMAPPED_VIRTUAL_ADDRESS</span>
      </div>

      <h1 className="font-display text-4xl sm:text-6xl font-bold text-text-primary tracking-tight">
        404 — Segment Not Mapped
      </h1>

      <p className="text-sm sm:text-base text-text-secondary max-w-xl mx-auto leading-relaxed">
        The requested route does not correspond to a valid memory page or published
        document in the HORUS405 workstation index.
      </p>

      <div className="pt-4 flex flex-wrap items-center justify-center gap-4 font-mono text-xs">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-phosphor text-[#0B0D0C] font-semibold uppercase tracking-wider rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Home</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-bg-secondary border border-border-strong text-text-primary rounded-sm hover:border-phosphor"
        >
          <FolderGit2 className="w-4 h-4 text-phosphor" />
          <span>Browse Projects</span>
        </Link>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-bg-secondary border border-border-strong text-text-primary rounded-sm hover:border-phosphor"
        >
          <BookOpen className="w-4 h-4 text-phosphor" />
          <span>Read Technical Blog</span>
        </Link>
      </div>
    </div>
  );
};
