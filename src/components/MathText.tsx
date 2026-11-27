import { useEffect, useMemo, useRef } from 'react';
import katex from 'katex';
import type { SubColor } from '../types/course';

const KATEX_MACROS: Record<string, string> = {
  '\\tg': '\\operatorname{tg}',
  '\\ctg': '\\operatorname{ctg}',
  '\\arctg': '\\operatorname{arctg}',
};

interface MathFormulaProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export function MathFormula({ latex, display = false, className = '' }: MathFormulaProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    katex.render(latex, el, {
      displayMode: display,
      throwOnError: false,
      strict: false,
      trust: false,
      macros: KATEX_MACROS,
    });
  }, [latex, display]);

  if (display) {
    return <span ref={ref} className={`block w-full overflow-x-auto py-0.5 ${className}`} />;
  }
  return <span ref={ref} className={`inline-block align-baseline ${className}`} />;
}

interface ParsedChunk {
  id: string;
  kind: 'text' | 'inline-math' | 'display-math' | 'bold' | 'italic';
  content: string;
}

function parseMathAndInlineStyle(input: string): ParsedChunk[] {
  const chunks: ParsedChunk[] = [];
  let i = 0;
  let seq = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf.length > 0) {
      chunks.push({ id: `t-${seq++}`, kind: 'text', content: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        chunks.push({
          id: `dm-${seq++}`,
          kind: 'display-math',
          content: input.slice(i + 2, end).trim(),
        });
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        flushText();
        chunks.push({
          id: `im-${seq++}`,
          kind: 'inline-math',
          content: input.slice(i + 1, end).trim(),
        });
        i = end + 1;
        continue;
      }
    }

    // Bold **...**
    if (input[i] === '*' && input[i + 1] === '*') {
      const end = input.indexOf('**', i + 2);
      if (end !== -1) {
        flushText();
        chunks.push({
          id: `b-${seq++}`,
          kind: 'bold',
          content: input.slice(i + 2, end),
        });
        i = end + 2;
        continue;
      }
    }

    // Italic *...* (only if not followed by space)
    if (input[i] === '*' && input[i + 1] !== ' ' && input[i + 1] !== '*') {
      const end = input.indexOf('*', i + 1);
      if (end !== -1 && input[end - 1] !== ' ') {
        flushText();
        chunks.push({
          id: `em-${seq++}`,
          kind: 'italic',
          content: input.slice(i + 1, end),
        });
        i = end + 1;
        continue;
      }
    }

    textBuf += input[i];
    i += 1;
  }

  flushText();
  return chunks;
}

interface MathTextProps {
  text: string;
  className?: string;
}

export function MathText({ text, className = '' }: MathTextProps) {
  const chunks = useMemo(() => parseMathAndInlineStyle(text), [text]);

  return (
    <span className={className}>
      {chunks.map((chunk) => {
        if (chunk.kind === 'display-math') {
          return <MathFormula key={chunk.id} latex={chunk.content} display />;
        }
        if (chunk.kind === 'inline-math') {
          return <MathFormula key={chunk.id} latex={chunk.content} />;
        }
        if (chunk.kind === 'bold') {
          return (
            <strong key={chunk.id} className="font-semibold text-foreground">
              <MathText text={chunk.content} />
            </strong>
          );
        }
        if (chunk.kind === 'italic') {
          return (
            <em key={chunk.id} className="italic">
              <MathText text={chunk.content} />
            </em>
          );
        }
        return <span key={chunk.id}>{chunk.content}</span>;
      })}
    </span>
  );
}

export const SUB_COLOR_BADGE_CLASSES: Record<SubColor, string> = {
  blue: 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-950/70 dark:text-blue-200 dark:border-blue-700',
  emerald:
    'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-700',
  amber:
    'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700',
  rose: 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-700',
  violet:
    'bg-violet-100 text-violet-900 border-violet-300 dark:bg-violet-950/70 dark:text-violet-200 dark:border-violet-700',
  teal: 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-700',
};

export const SUB_COLOR_INPUT_CLASSES: Record<SubColor, string> = {
  blue: 'border-blue-400 bg-blue-50/70 focus:ring-blue-500 dark:border-blue-600 dark:bg-blue-950/40',
  emerald:
    'border-emerald-400 bg-emerald-50/70 focus:ring-emerald-500 dark:border-emerald-600 dark:bg-emerald-950/40',
  amber:
    'border-amber-400 bg-amber-50/70 focus:ring-amber-500 dark:border-amber-600 dark:bg-amber-950/40',
  rose: 'border-rose-400 bg-rose-50/70 focus:ring-rose-500 dark:border-rose-600 dark:bg-rose-950/40',
  violet:
    'border-violet-400 bg-violet-50/70 focus:ring-violet-500 dark:border-violet-600 dark:bg-violet-950/40',
  teal: 'border-teal-400 bg-teal-50/70 focus:ring-teal-500 dark:border-teal-600 dark:bg-teal-950/40',
};
