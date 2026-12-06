import React, { useState } from 'react';
import {
  Mail,
  Github,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  Terminal,
  Send,
  MessageSquare,
} from 'lucide-react';
import { SITE_CONFIG } from '../content/siteConfig';

const COLLABORATION_TOPICS = [
  'Cybersecurity Research & Binary Exploitation Exchange',
  'Internship & Junior Security / Systems Engineering Opportunity',
  'Embedded Systems & Custom PCB Hardware Collaboration (STM32 / ESP32)',
  'Autonomous Systems, UAV Telemetry & Simulation Discussion',
  'CTF Team / Bug Bounty Collaboration',
];

export const ContactPage: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>(COLLABORATION_TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [messageBody, setMessageBody] = useState('');

  const copyValue = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const linksList = Object.entries(SITE_CONFIG.verifiedLinks).map(([key, val]) => ({
    key,
    ...val,
  }));

  const formattedMailtoHref = () => {
    const subject = encodeURIComponent(`[HORUS405 Inquiry] ${selectedTopic}`);
    const body = encodeURIComponent(
      `Hello Ahmed (HORUS405),\n\nName / Organization: ${
        senderName || '[Your Name]'
      }\nTopic: ${selectedTopic}\n\n${
        messageBody || 'I would like to connect regarding...'
      }\n`
    );
    return `mailto:${SITE_CONFIG.verifiedLinks.email.handle}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Header */}
      <header className="space-y-4 border-b border-border-subtle pb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-phosphor">
          <Mail className="w-4 h-4" />
          <span>COMMUNICATIONS &amp; VERIFIED HANDLES // SECTION 14</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
          Contact &amp; Verified Professional Profiles
        </h1>
        <p className="text-base text-text-secondary max-w-3xl leading-relaxed">
          Open to engineering collaboration, cybersecurity discussions, vulnerability research
          exchanges, embedded systems projects, autonomous drone experiments, and internship
          opportunities. Every handle and profile URL listed below has been verified against{' '}
          <code className="font-mono text-xs text-phosphor">horus405.github.io</code>.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Verified Professional & Security Platform Links */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-wider text-phosphor">
              01 // VERIFIED ACCOUNTS &amp; SECURITY HANDLES
            </h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-text-muted">
              <ShieldCheck className="w-3.5 h-3.5 text-phosphor" />
              Handle Verification Active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {linksList.map((item) => {
              const isCopyableOnly = !item.url || item.key === 'email' || item.key === 'discord';
              return (
                <div
                  key={item.key}
                  className="bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm p-4 flex flex-col justify-between space-y-3 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-text-muted uppercase">
                      <span>{item.category}</span>
                      <span className="text-phosphor">VERIFIED</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-text-primary">
                      {item.label}
                    </h3>
                    <p className="font-mono text-xs text-amber break-all">{item.handle}</p>
                  </div>

                  <div className="pt-2 border-t border-border-subtle flex items-center justify-between gap-2 text-xs font-mono">
                    {item.url && item.key !== 'email' ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-phosphor hover:underline"
                      >
                        <span>Open Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : item.key === 'email' ? (
                      <a
                        href={item.url}
                        className="inline-flex items-center gap-1.5 text-phosphor hover:underline"
                      >
                        <span>Launch Mail Client</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-text-muted">Direct Handle</span>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        copyValue(
                          item.key,
                          item.key === 'email' || item.key === 'discord'
                            ? item.handle
                            : item.url
                        )
                      }
                      className="inline-flex items-center gap-1 px-2 py-1 text-[11px] bg-bg-primary border border-border-subtle hover:border-phosphor text-text-secondary hover:text-text-primary rounded-sm transition-colors"
                      aria-label={`Copy ${item.label}`}
                    >
                      {copiedKey === item.key ? (
                        <>
                          <Check className="w-3 h-3 text-phosphor" />
                          <span className="text-phosphor">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Direct Message / Inquiry Dispatch */}
        <div className="lg:col-span-5 bg-bg-secondary border border-border-subtle rounded-sm p-6 sm:p-7 space-y-6">
          <div className="space-y-1 border-b border-border-subtle pb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-amber">
              02 // DIRECT INQUIRY COMPOSER
            </span>
            <h2 className="font-display text-xl font-bold text-text-primary">
              Prepare a Technical Dispatch
            </h2>
            <p className="text-xs text-text-secondary">
              Formats a structured message to{' '}
              <code className="font-mono text-phosphor">
                {SITE_CONFIG.verifiedLinks.email.handle}
              </code>{' '}
              with no third-party tracking or backend storage.
            </p>
          </div>

          <div className="space-y-4 text-xs font-mono">
            <div className="space-y-1.5">
              <label htmlFor="inquiry-topic" className="block text-text-secondary uppercase">
                INQUIRY TOPIC
              </label>
              <select
                id="inquiry-topic"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full p-2.5 bg-bg-primary border border-border-subtle focus:border-phosphor rounded-sm text-text-primary focus:outline-none"
              >
                {COLLABORATION_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sender-name" className="block text-text-secondary uppercase">
                YOUR NAME / TEAM / ORGANIZATION
              </label>
              <input
                id="sender-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g. Security Engineering Team / Researcher"
                className="w-full p-2.5 bg-bg-primary border border-border-subtle focus:border-phosphor rounded-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message-body" className="block text-text-secondary uppercase">
                TECHNICAL CONTEXT / MESSAGE
              </label>
              <textarea
                id="message-body"
                rows={4}
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                placeholder="Describe the project, research topic, or internship opportunity..."
                className="w-full p-2.5 bg-bg-primary border border-border-subtle focus:border-phosphor rounded-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={formattedMailtoHref()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-phosphor text-[#0B0D0C] font-semibold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Open in Email Client</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  copyValue(
                    'full-dispatch',
                    `To: ${SITE_CONFIG.verifiedLinks.email.handle}\nSubject: [HORUS405 Inquiry] ${selectedTopic}\nFrom: ${senderName}\n\n${messageBody}`
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-bg-primary border border-border-strong hover:border-amber text-text-primary rounded-sm transition-colors"
              >
                {copiedKey === 'full-dispatch' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-phosphor" />
                    <span className="text-phosphor">Copied Text</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-amber" />
                    <span>Copy Formatted</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
