import React from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, ShieldCheck, Rss, MapPin, Terminal } from 'lucide-react';
import { HorusEmblem } from './HorusEmblem';
import { SITE_CONFIG } from '../content/siteConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-border-subtle bg-bg-secondary text-text-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border-subtle">
          {/* Brand Identity Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <HorusEmblem size={32} variant="dual" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-bold text-lg text-text-primary">
                    HORUS405
                  </span>
                  <span className="font-mono text-xs text-phosphor">
                    // {SITE_CONFIG.identity.fullName}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-text-muted flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber" />
                  {SITE_CONFIG.identity.university} · Egypt
                </p>
              </div>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed max-w-md">
              “{SITE_CONFIG.identity.philosophy}”
            </p>

            <div className="p-3 bg-bg-primary border border-border-subtle rounded-sm text-xs font-mono space-y-1">
              <div className="flex items-center gap-1.5 text-phosphor">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>RESEARCH ETHICS & AUTHENTICITY NOTICE</span>
              </div>
              <p className="text-text-muted leading-relaxed">
                All security research and binary analysis documented on this platform are
                conducted in local laboratories, academic coursework, or authorized CTF/bug-bounty
                scopes. Project statuses distinguish verified implementations from planned
                simulation templates.
              </p>
            </div>
          </div>

          {/* Three Technical Pillars */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary">
              01 // Technical Pillars
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/security" className="hover:text-phosphor transition-colors">
                  Security Research & Pwn
                </Link>
              </li>
              <li>
                <Link to="/embedded" className="hover:text-amber transition-colors">
                  Embedded Systems & Hardware PCBs
                </Link>
              </li>
              <li>
                <Link to="/autonomous" className="hover:text-amber transition-colors">
                  Autonomous Systems & Drones
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-phosphor transition-colors">
                  Complete Project Archive
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-phosphor transition-colors">
                  Technical Blog & Write-ups
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-phosphor transition-colors">
                  Engineering Lab Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Profiles */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary">
              02 // Verified Profiles & Feeds
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <a
                href={SITE_CONFIG.verifiedLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 bg-bg-primary border border-border-subtle hover:border-phosphor/50 rounded-sm transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-phosphor" />
              </a>
              <a
                href={SITE_CONFIG.verifiedLinks.hackTheBox.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 bg-bg-primary border border-border-subtle hover:border-phosphor/50 rounded-sm transition-colors"
              >
                <span>Hack The Box</span>
                <ExternalLink className="w-3 h-3 text-phosphor" />
              </a>
              <a
                href={SITE_CONFIG.verifiedLinks.tryHackMe.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 bg-bg-primary border border-border-subtle hover:border-phosphor/50 rounded-sm transition-colors"
              >
                <span>TryHackMe</span>
                <ExternalLink className="w-3 h-3 text-phosphor" />
              </a>
              <a
                href={SITE_CONFIG.verifiedLinks.picoCtf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 bg-bg-primary border border-border-subtle hover:border-phosphor/50 rounded-sm transition-colors"
              >
                <span>picoCTF</span>
                <ExternalLink className="w-3 h-3 text-phosphor" />
              </a>
              <a
                href={SITE_CONFIG.verifiedLinks.hackerOne.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 bg-bg-primary border border-border-subtle hover:border-phosphor/50 rounded-sm transition-colors"
              >
                <span>HackerOne</span>
                <ExternalLink className="w-3 h-3 text-phosphor" />
              </a>
              <a
                href={SITE_CONFIG.verifiedLinks.bugcrowd.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 bg-bg-primary border border-border-subtle hover:border-phosphor/50 rounded-sm transition-colors"
              >
                <span>Bugcrowd</span>
                <ExternalLink className="w-3 h-3 text-phosphor" />
              </a>
              <a
                href={SITE_CONFIG.verifiedLinks.linkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 bg-bg-primary border border-border-subtle hover:border-phosphor/50 rounded-sm transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-phosphor" />
              </a>
              <a
                href="/feed.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 bg-bg-primary border border-border-subtle hover:border-amber/50 rounded-sm transition-colors"
              >
                <span>RSS Feed</span>
                <Rss className="w-3 h-3 text-amber" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-text-muted">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-phosphor" />
            <span>
              HORUS405 DIGITAL RESEARCH WORKSTATION · ALEXANDRIA, EGYPT
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-text-primary">
              About
            </Link>
            <Link to="/contact" className="hover:text-text-primary">
              Contact
            </Link>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary">
              Sitemap.xml
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
