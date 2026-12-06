import React, { useState } from 'react';
import { Check, Copy, AlertTriangle, Info, ShieldAlert, Lightbulb } from 'lucide-react';

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function extractTocFromMarkdown(markdown: string): TocHeading[] {
  const lines = markdown.split('\n');
  const headings: TocHeading[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const rawText = match[2].replace(/[`*]/g, '').trim();
      headings.push({
        id: slugifyHeading(rawText),
        text: rawText,
        level,
      });
    }
  }
  return headings;
}

/**
 * Lightweight, dependency-free syntax highlighter for C, C++, Python, Bash, x86 ASM, TS/JS, JSON, YAML, VHDL
 */
function highlightCodeLine(line: string, lang: string): React.ReactNode {
  const trimmed = line.trim();
  if (
    (lang !== 'x86asm' && trimmed.startsWith('//')) ||
    trimmed.startsWith('# ') ||
    trimmed.startsWith('/*') ||
    trimmed.startsWith('*')
  ) {
    return <span className="text-text-muted italic">{line}</span>;
  }

  if (trimmed.startsWith('#include') || trimmed.startsWith('#define')) {
    return <span className="text-amber">{line}</span>;
  }

  // Tokenize strings, numbers/hex, and keywords cleanly
  const pattern =
    /(".*?"|'.*?'|\b0x[0-9a-fA-F]+\b|\b\d+\b|\b(?:int|char|void|struct|typedef|static|const|return|if|else|switch|case|break|for|while|uint8_t|uint16_t|uint32_t|uint64_t|size_t|bool|true|false|NULL|def|import|from|print|sudo|gcc|nmap|curl|ssh|gdb|pwndbg|mov|lea|xor|push|pop|call|jmp|ret|hlt|endbr64)\b)/g;

  const parts = line.split(pattern);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('"') || part.startsWith("'")) {
      return (
        <span key={idx} className="text-emerald-300">
          {part}
        </span>
      );
    }
    if (/^0x[0-9a-fA-F]+$/.test(part) || /^\d+$/.test(part)) {
      return (
        <span key={idx} className="text-amber">
          {part}
        </span>
      );
    }
    if (
      /^(int|char|void|struct|typedef|static|const|return|if|else|switch|case|break|for|while|uint8_t|uint16_t|uint32_t|uint64_t|size_t|bool|true|false|NULL|def|import|from|print|sudo|gcc|nmap|curl|ssh|gdb|pwndbg|mov|lea|xor|push|pop|call|jmp|ret|hlt|endbr64)$/.test(
        part
      )
    ) {
      return (
        <span key={idx} className="text-phosphor font-semibold">
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const CodeBlock: React.FC<{
  language: string;
  code: string;
  filename?: string;
}> = ({ language, code, filename }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const lines = code.replace(/\n$/, '').split('\n');

  return (
    <div className="my-5 rounded-sm border border-border-subtle bg-[#080A09] text-[#E9ECE7] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-[#121613] border-b border-[#292E29] text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-phosphor/15 text-[#B8FF5C] border border-[#B8FF5C]/30 rounded-sm">
            {language || 'text'}
          </span>
          {filename && <span className="text-[#969D96]">{filename}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono text-[#969D96] hover:text-[#E9ECE7] bg-[#0B0D0C] border border-[#292E29] hover:border-[#B8FF5C]/50 rounded-sm transition-colors"
          aria-label="Copy code to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#B8FF5C]" />
              <span className="text-[#B8FF5C]">COPIED</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>COPY</span>
            </>
          )}
        </button>
      </div>

      <div className="p-4 overflow-x-auto font-mono text-xs sm:text-[13px] leading-relaxed">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, i) => (
              <tr key={i} className="hover:bg-white/[0.02]">
                <td className="select-none pr-4 text-right text-[#646B64] w-8 align-top">
                  {i + 1}
                </td>
                <td className="whitespace-pre text-[#E9ECE7]">
                  {highlightCodeLine(line, language.toLowerCase())}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/**
 * Formats inline Markdown tokens: `code`, **bold**, *italic*, $math$, and [links](url)
 */
function renderInline(text: string): React.ReactNode {
  // Handle images ![alt](url), inline math $...$, inline code `...`, bold **...**, links [label](url)
  const tokenRegex =
    /(!\[[^\]]*\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\$[^$]+\$|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    const imgMatch = part.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      return (
        <img
          key={idx}
          src={imgMatch[2]}
          alt={imgMatch[1] || 'Article illustration'}
          loading="lazy"
          className="my-4 max-w-full rounded-sm border border-border-subtle bg-bg-secondary block"
        />
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 text-[0.875em] font-mono bg-bg-secondary text-phosphor border border-border-subtle rounded-sm"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-text-primary">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('$') && part.endsWith('$')) {
      const mathExpr = part
        .slice(1, -1)
        .replace(/\\text\{([^}]+)\}/g, '$1')
        .replace(/\\Delta/g, 'Δ')
        .replace(/\\Omega/g, 'Ω')
        .replace(/\\mu/g, 'µ')
        .replace(/\\le/g, '≤')
        .replace(/\\ge/g, '≥')
        .replace(/\\rightarrow/g, '→')
        .replace(/_\{([^}]+)\}/g, '₍$1₎');
      return (
        <span
          key={idx}
          className="font-mono text-amber px-1 bg-amber-surface rounded-sm"
        >
          {mathExpr}
        </span>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-phosphor underline underline-offset-4 hover:text-amber transition-colors"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip empty lines
    if (!line.trim()) {
      i++;
      continue;
    }

    // Display Math Block $$...$$
    if (line.trim().startsWith('$$')) {
      const mathContent = line
        .trim()
        .replace(/^\$\$/, '')
        .replace(/\$\$$/, '')
        .replace(/\\text\{([^}]+)\}/g, '$1')
        .replace(/\\max/g, 'max');
      elements.push(
        <div
          key={`math-${i}`}
          className="my-4 p-3.5 bg-bg-secondary border-l-2 border-amber font-mono text-xs sm:text-sm text-amber overflow-x-auto"
        >
          {mathContent}
        </div>
      );
      i++;
      continue;
    }

    // Fenced Code Block ```lang
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      elements.push(
        <CodeBlock key={`code-${i}`} language={lang} code={codeLines.join('\n')} />
      );
      continue;
    }

    // GitHub-style Callout Blockquote > [!NOTE] / > [!IMPORTANT] / > [!WARNING] / > [!TIP]
    if (line.trim().startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      const firstLine = quoteLines[0] || '';
      const alertMatch = firstLine.match(/^\[!(NOTE|IMPORTANT|WARNING|TIP)\]/i);
      const alertType = alertMatch ? alertMatch[1].toUpperCase() : 'NOTE';
      const bodyText = alertMatch ? quoteLines.slice(1).join(' ') : quoteLines.join(' ');

      const alertConfig: Record<
        string,
        { border: string; bg: string; text: string; icon: React.ReactNode }
      > = {
        IMPORTANT: {
          border: 'border-phosphor',
          bg: 'bg-phosphor-surface',
          text: 'text-phosphor',
          icon: <ShieldAlert className="w-4 h-4 text-phosphor shrink-0" />,
        },
        WARNING: {
          border: 'border-amber',
          bg: 'bg-amber-surface',
          text: 'text-amber',
          icon: <AlertTriangle className="w-4 h-4 text-amber shrink-0" />,
        },
        TIP: {
          border: 'border-emerald-400',
          bg: 'bg-emerald-500/10',
          text: 'text-emerald-300',
          icon: <Lightbulb className="w-4 h-4 text-emerald-300 shrink-0" />,
        },
        NOTE: {
          border: 'border-border-strong',
          bg: 'bg-bg-secondary',
          text: 'text-text-primary',
          icon: <Info className="w-4 h-4 text-phosphor shrink-0" />,
        },
      };

      const cfg = alertConfig[alertType] || alertConfig.NOTE;
      elements.push(
        <aside
          key={`callout-${i}`}
          className={`my-5 p-4 border-l-4 ${cfg.border} ${cfg.bg} rounded-r-sm space-y-1.5`}
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
            {cfg.icon}
            <span className={cfg.text}>{alertType}</span>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">
            {renderInline(bodyText)}
          </p>
        </aside>
      );
      continue;
    }

    // Markdown Table | ... |
    if (line.trim().startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      if (tableLines.length >= 2) {
        const parseRow = (row: string) =>
          row
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((cell) => cell.trim());

        const headers = parseRow(tableLines[0]);
        const dataRows = tableLines.slice(2).map(parseRow);

        elements.push(
          <div
            key={`table-${i}`}
            className="my-6 overflow-x-auto border border-border-subtle rounded-sm"
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-bg-secondary border-b border-border-subtle font-mono text-xs uppercase text-text-primary">
                  {headers.map((h, hIdx) => (
                    <th key={hIdx} className="py-3 px-4 font-semibold">
                      {renderInline(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle bg-bg-primary/60">
                {dataRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-bg-secondary/60">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-2.5 px-4 text-text-secondary">
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    }

    // Headings #, ##, ###
    const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const rawText = hMatch[2].trim();
      const cleanId = slugifyHeading(rawText);

      if (level === 1) {
        // Skip duplicate H1 inside article body since ArticlePage renders the main H1 header
        i++;
        continue;
      } else if (level === 2) {
        elements.push(
          <h2
            key={`h2-${i}`}
            id={cleanId}
            className="scroll-mt-24 mt-10 mb-4 pt-4 border-t border-border-subtle font-display text-xl sm:text-2xl font-bold text-text-primary tracking-tight"
          >
            {renderInline(rawText)}
          </h2>
        );
      } else {
        elements.push(
          <h3
            key={`h3-${i}`}
            id={cleanId}
            className="scroll-mt-24 mt-7 mb-3 font-display text-lg font-semibold text-text-primary"
          >
            {renderInline(rawText)}
          </h3>
        );
      }
      i++;
      continue;
    }

    // Unordered Lists (- or *)
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-4 space-y-2 pl-5 list-disc text-text-secondary">
          {items.map((item, idx) => (
            <li key={idx} className="text-sm sm:text-base leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered Lists (1. 2. ...)
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i++;
      }
      elements.push(
        <ol
          key={`ol-${i}`}
          className="my-4 space-y-2 pl-5 list-decimal text-text-secondary"
        >
          {items.map((item, idx) => (
            <li key={idx} className="text-sm sm:text-base leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Standard Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('$$') &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    elements.push(
      <p
        key={`p-${i}`}
        className="my-4 text-sm sm:text-base text-text-secondary leading-relaxed"
      >
        {renderInline(paraLines.join(' '))}
      </p>
    );
  }

  return <div className="space-y-2">{elements}</div>;
};
