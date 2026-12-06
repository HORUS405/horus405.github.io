import React, { useState } from 'react';
import { Mail, ExternalLink, Copy, Check, Send } from 'lucide-react';
import { SITE_CONFIG } from '../content/siteConfig';

const INQUIRY_TOPICS = [
  'Security Research & Binary Analysis Exchange',
  'Internship / Junior Security or Systems Role',
  'Embedded Systems & Hardware Collaboration',
  'Autonomous Systems & UAV Telemetry Discussion',
  'General Technical Inquiry',
];

export const ContactPage: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>(INQUIRY_TOPICS[0]);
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

  // Only render entries that have a real, non-empty URL
  const externalProfiles = Object.entries(SITE_CONFIG.verifiedLinks)
    .filter(([key, val]) => key !== 'email' && Boolean(val.url))
    .map(([key, val]) => ({ key, ...val }));

  const emailAddress = SITE_CONFIG.verifiedLinks.email.handle;

  const formattedMailtoHref = () => {
    const subject = encodeURIComponent(`[HORUS405] ${selectedTopic}`);
    const body = encodeURIComponent(
      `Hello Ahmed,\n\nFrom: ${senderName || '[Your Name]'}\nTopic: ${selectedTopic}\n\n${
        messageBody || 'I would like to connect regarding...'
      }\n`
    );
    return `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <header className="space-y-4 border-b border-border-subtle pb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-phosphor block">
          CONTACT // PROFILES &amp; DIRECT EMAIL
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
          Contact &amp; Links
        </h1>
        <p className="text-base text-text-secondary max-w-2xl leading-relaxed">
          Open to security research discussions, systems or embedded collaboration, and
          engineering internship opportunities.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Direct Email & Verified Profiles */}
        <div className="lg:col-span-7 space-y-8">
          {/* Direct Email Card */}
          <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-phosphor uppercase">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Direct Email</span>
            </div>
            <p className="font-mono text-sm sm:text-base text-text-primary break-all">
              {emailAddress}
            </p>
            <p className="text-xs text-text-secondary">
              Clicking the email link opens your default local mail application via{' '}
              <code className="font-mono text-text-primary">mailto:</code> — no web form
              backend or third-party tracking is used.
            </p>
            <div className="pt-1 flex flex-wrap gap-3 text-xs font-mono">
              <a
                href={`mailto:${emailAddress}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-phosphor text-[#0B0D0C] font-semibold rounded-sm hover:opacity-90 transition-opacity"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Email App</span>
              </a>
              <button
                type="button"
                onClick={() => copyValue('email', emailAddress)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-bg-primary border border-border-strong hover:border-phosphor text-text-primary rounded-sm transition-colors"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-phosphor" aria-hidden="true" />
                    <span className="text-phosphor">Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* External Profiles */}
          <div className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Verified Profiles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {externalProfiles.map((item) => (
                <a
                  key={item.key}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-bg-secondary border border-border-subtle hover:border-phosphor/60 rounded-sm p-4 flex items-center justify-between gap-3 transition-colors group"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono uppercase text-text-muted">
                      {item.category}
                    </span>
                    <span className="font-display text-sm font-bold text-text-primary group-hover:text-phosphor transition-colors block">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-text-secondary truncate block">
                      {item.handle}
                    </span>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-text-muted group-hover:text-phosphor shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Mailto Draft Composer */}
        <div className="lg:col-span-5 bg-bg-secondary border border-border-subtle rounded-sm p-6 space-y-5">
          <div className="space-y-1 border-b border-border-subtle pb-4">
            <h2 className="font-display text-lg font-bold text-text-primary">
              Compose Email Draft
            </h2>
            <p className="text-xs text-text-secondary">
              Pre-fills a <code className="font-mono text-text-primary">mailto:</code> draft
              in your email client (or lets you copy the formatted text).
            </p>
          </div>

          <div className="space-y-4 text-xs font-mono">
            <div className="space-y-1.5">
              <label htmlFor="inquiry-topic" className="block text-text-secondary uppercase">
                Topic
              </label>
              <select
                id="inquiry-topic"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full p-2.5 bg-bg-primary border border-border-subtle focus:border-phosphor rounded-sm text-text-primary focus:outline-none"
              >
                {INQUIRY_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sender-name" className="block text-text-secondary uppercase">
                Your Name / Organization
              </label>
              <input
                id="sender-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g. Security Engineering Team"
                className="w-full p-2.5 bg-bg-primary border border-border-subtle focus:border-phosphor rounded-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message-body" className="block text-text-secondary uppercase">
                Message
              </label>
              <textarea
                id="message-body"
                rows={4}
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                placeholder="Share details about the topic, project, or opportunity..."
                className="w-full p-2.5 bg-bg-primary border border-border-subtle focus:border-phosphor rounded-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={formattedMailtoHref()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-phosphor text-[#0B0D0C] font-semibold rounded-sm hover:opacity-90 transition-opacity"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open in Mail App</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  copyValue(
                    'draft',
                    `To: ${emailAddress}\nSubject: [HORUS405] ${selectedTopic}\nFrom: ${senderName}\n\n${messageBody}`
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-bg-primary border border-border-strong hover:border-phosphor text-text-primary rounded-sm transition-colors"
              >
                {copiedKey === 'draft' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-phosphor" aria-hidden="true" />
                    <span className="text-phosphor">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Text</span>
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
