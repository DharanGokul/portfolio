import { createElement } from 'react';

type Props = { text: string; as?: 'h1' | 'h2' | 'h3'; className?: string; id?: string };

/*
 * Heading split into masked words for the GSAP line reveal (see useGsapScene).
 * "\n" starts a new line. Screen readers get the plain text via aria-label.
 */
export default function SplitWords({ text, as = 'h2', className = '', id }: Props) {
  const lines = text.split('\n');
  return createElement(
    as,
    { className, id, 'aria-label': text.replace(/\n/g, ' '), 'data-split-words': '' },
    lines.map((line, li) => (
      <span key={li} className="block" aria-hidden="true">
        {line.split(' ').map((word, wi) => (
          <span key={wi} className="sw-word inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.26em] last:pr-0">
            <span className="sw-inner inline-block will-change-transform">{word}</span>
          </span>
        ))}
      </span>
    )),
  );
}
