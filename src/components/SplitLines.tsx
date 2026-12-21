import { useLayoutEffect, useRef, useState } from 'react';

// Reveals a heading line by line. The words are measured after layout, so the
// lines follow the real wrapping at any width.
const SplitLines = ({ text }: { text: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const words = text.split(' ');

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tops: number[] = [];
    root.querySelectorAll<HTMLElement>('.split-word').forEach((word) => {
      if (!tops.includes(word.offsetTop)) tops.push(word.offsetTop);
      word.style.setProperty('--line', String(tops.indexOf(word.offsetTop)));
    });
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} className={`split${ready ? ' is-in' : ''}`} aria-hidden="true">
        {words.map((word, i) => (
          <span className="split-word" key={i}>
            <span>{word}</span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </>
  );
};

export default SplitLines;
