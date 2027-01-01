import katex from 'katex';
import type { ReactNode } from 'react';

interface MathContentProps {
  content: string;
  className?: string;
  compact?: boolean;
}

function renderKatex(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return expr;
  }
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let i = 0;
  let buffer = '';
  let tokenIndex = 0;

  const flushBuffer = () => {
    if (buffer) {
      nodes.push(buffer);
      buffer = '';
    }
  };

  while (i < text.length) {
    // Inline math $...$
    if (text[i] === '$' && text[i + 1] !== '$') {
      const end = text.indexOf('$', i + 1);
      if (end !== -1) {
        flushBuffer();
        const expr = text.slice(i + 1, end);
        nodes.push(
          <span
            key={`${keyPrefix}-m-${tokenIndex++}`}
            className="katex-inline-wrap"
            dangerouslySetInnerHTML={{ __html: renderKatex(expr, false) }}
          />
        );
        i = end + 1;
        continue;
      }
    }

    // Bold **...**
    if (text[i] === '*' && text[i + 1] === '*') {
      let end = -1;
      let j = i + 2;
      while (j < text.length - 1) {
        if (text[j] === '$') {
          const mEnd = text.indexOf('$', j + 1);
          if (mEnd !== -1) {
            j = mEnd + 1;
            continue;
          }
        }
        if (text[j] === '*' && text[j + 1] === '*') {
          end = j;
          break;
        }
        j += 1;
      }
      if (end !== -1) {
        flushBuffer();
        const inner = text.slice(i + 2, end);
        nodes.push(
          <strong
            key={`${keyPrefix}-b-${tokenIndex++}`}
            className="font-semibold text-slate-900 dark:text-slate-100"
          >
            {renderInline(inner, `${keyPrefix}-b-${tokenIndex}`)}
          </strong>
        );
        i = end + 2;
        continue;
      }
    }

    // Italic *...*
    if (text[i] === '*' && text[i + 1] !== '*') {
      let end = -1;
      let j = i + 1;
      while (j < text.length) {
        if (text[j] === '$') {
          const mEnd = text.indexOf('$', j + 1);
          if (mEnd !== -1) {
            j = mEnd + 1;
            continue;
          }
        }
        if (text[j] === '*') {
          end = j;
          break;
        }
        j += 1;
      }
      if (end !== -1 && end > i + 1) {
        flushBuffer();
        const inner = text.slice(i + 1, end);
        nodes.push(
          <em key={`${keyPrefix}-em-${tokenIndex++}`} className="italic">
            {renderInline(inner, `${keyPrefix}-em-${tokenIndex}`)}
          </em>
        );
        i = end + 1;
        continue;
      }
    }

    buffer += text[i];
    i += 1;
  }

  flushBuffer();
  return nodes;
}

type Block =
  | { type: 'math'; expr: string }
  | { type: 'hr' }
  | { type: 'ul'; items: { text: string; indent: number }[] }
  | { type: 'ol'; items: { marker: string; text: string; continuation: string[] }[] }
  | { type: 'paragraph'; lines: string[] };

function parseBlocks(source: string): Block[] {
  const normalized = source.replace(/\r\n/g, '\n');
  const blocks: Block[] = [];
  const lines = normalized.split('\n');
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (trimmed === '---') {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    // Display math $$...$$
    if (trimmed.startsWith('$$')) {
      const rest = trimmed.slice(2);
      const closingIdx = rest.indexOf('$$');
      if (closingIdx !== -1) {
        blocks.push({ type: 'math', expr: rest.slice(0, closingIdx) });
        const trailing = rest.slice(closingIdx + 2).trim();
        if (trailing) {
          blocks.push({ type: 'paragraph', lines: [trailing] });
        }
        i += 1;
        continue;
      }

      const exprLines: string[] = [rest];
      i += 1;
      while (i < lines.length) {
        const cur = lines[i];
        const endIdx = cur.indexOf('$$');
        if (endIdx !== -1) {
          exprLines.push(cur.slice(0, endIdx));
          i += 1;
          break;
        }
        exprLines.push(cur);
        i += 1;
      }
      blocks.push({ type: 'math', expr: exprLines.join('\n') });
      continue;
    }

    // Unordered list
    if (/^(\s*)[-*]\s+/.test(raw)) {
      const items: { text: string; indent: number }[] = [];
      while (i < lines.length) {
        const match = lines[i].match(/^(\s*)[-*]\s+(.*)$/);
        if (!match) break;
        const indent = match[1].length >= 2 ? 1 : 0;
        let text = match[2];
        i += 1;
        while (
          i < lines.length &&
          lines[i].trim() !== '' &&
          !/^(\s*)[-*]\s+/.test(lines[i]) &&
          !/^\d+[.)]\s+/.test(lines[i].trim()) &&
          !lines[i].trim().startsWith('$$') &&
          lines[i].trim() !== '---'
        ) {
          text += ` ${lines[i].trim()}`;
          i += 1;
        }
        items.push({ text, indent });
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Ordered list
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: { marker: string; text: string; continuation: string[] }[] = [];
      while (i < lines.length) {
        const lineTrim = lines[i].trim();
        const match = lineTrim.match(/^(\d+[.)])\s+(.*)$/);
        if (!match) break;
        const marker = match[1];
        const text = match[2];
        const continuation: string[] = [];
        i += 1;
        while (i < lines.length) {
          const nextRaw = lines[i];
          const nextTrim = nextRaw.trim();
          if (
            nextTrim === '' ||
            /^\d+[.)]\s+/.test(nextTrim) ||
            /^[-*]\s+/.test(nextTrim) ||
            nextTrim === '---'
          ) {
            break;
          }
          if (nextTrim.startsWith('$$')) {
            if (nextTrim.endsWith('$$') && nextTrim.length > 4) {
              continuation.push(nextTrim);
              i += 1;
              continue;
            }
            const buf = [nextTrim];
            i += 1;
            while (i < lines.length) {
              buf.push(lines[i].trim());
              if (lines[i].includes('$$')) {
                i += 1;
                break;
              }
              i += 1;
            }
            continuation.push(buf.join('\n'));
            continue;
          }
          continuation.push(nextTrim);
          i += 1;
        }
        items.push({ marker, text, continuation });
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Paragraph (may include inline $$...$$ on a separate line — break before it)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const curRaw = lines[i];
      const curTrim = curRaw.trim();
      if (
        !curTrim ||
        curTrim === '---' ||
        curTrim.startsWith('$$') ||
        /^(\s*)[-*]\s+/.test(curRaw) ||
        /^\d+[.)]\s+/.test(curTrim)
      ) {
        break;
      }
      paraLines.push(curTrim);
      i += 1;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', lines: paraLines });
    }
  }

  return blocks;
}

export function MathContent({ content, className = '', compact = false }: MathContentProps) {
  const blocks = parseBlocks(content);
  const gap = compact ? 'space-y-2.5' : 'space-y-4';

  return (
    <div
      className={`${gap} min-w-0 max-w-full font-serif text-slate-800 dark:text-slate-200 ${
        compact ? 'text-[15px] leading-[1.6]' : 'text-[16.5px] leading-[1.72]'
      } ${className}`}
    >
      {blocks.map((block, idx) => {
        if (block.type === 'hr') {
          return (
            <hr
              key={`hr-${idx}`}
              className="my-5 border-slate-200 dark:border-slate-800"
            />
          );
        }

        if (block.type === 'math') {
          return (
            <div
              key={`math-${idx}`}
              className="katex-block my-3 max-w-full overflow-x-auto py-1 text-slate-900 dark:text-slate-100"
              dangerouslySetInnerHTML={{ __html: renderKatex(block.expr, true) }}
            />
          );
        }

        if (block.type === 'ul') {
          return (
            <ul key={`ul-${idx}`} className="space-y-1.5 pl-5 list-disc marker:text-slate-400 dark:marker:text-slate-600">
              {block.items.map((item, j) => (
                <li
                  key={`li-${idx}-${j}`}
                  className={item.indent ? 'ml-5 list-[circle]' : ''}
                >
                  {renderInline(item.text, `ul-${idx}-${j}`)}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'ol') {
          return (
            <ol key={`ol-${idx}`} className="space-y-2 pl-1">
              {block.items.map((item, j) => (
                <li key={`ol-${idx}-${j}`} className="flex gap-2.5 items-start">
                  <span className="font-mono text-[13px] leading-[1.9] text-slate-500 dark:text-slate-400 shrink-0 tabular-nums w-5">
                    {item.marker}
                  </span>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div>{renderInline(item.text, `ol-${idx}-${j}`)}</div>
                    {item.continuation.map((cont, k) => {
                      const trimmed = cont.trim();
                      if (trimmed.startsWith('$$') && trimmed.endsWith('$$')) {
                        return (
                          <div
                            key={`olc-${idx}-${j}-${k}`}
                            className="katex-block max-w-full overflow-x-auto py-1 text-slate-900 dark:text-slate-100"
                            dangerouslySetInnerHTML={{
                              __html: renderKatex(trimmed.slice(2, -2), true),
                            }}
                          />
                        );
                      }
                      return (
                        <div key={`olc-${idx}-${j}-${k}`}>
                          {renderInline(trimmed, `olc-${idx}-${j}-${k}`)}
                        </div>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p key={`p-${idx}`} className="min-w-0 break-words">
            {block.lines.map((line, j) => (
              <span key={`pl-${idx}-${j}`}>
                {j > 0 && <br />}
                {renderInline(line, `p-${idx}-${j}`)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
