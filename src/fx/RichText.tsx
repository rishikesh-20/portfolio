import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './motion';

// Matches metric-like figures: 68.7%, 5M+, 17K+, 40+.
const METRIC = /(\d+(?:\.\d+)?)(%|[KM]\+|\+)/g;

function Metric({ value, suffix }: { value: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = parseFloat(value);
  const decimals = value.includes('.') ? value.split('.')[1].length : 0;
  const [current, setCurrent] = useState(prefersReducedMotion() ? target : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.classList.add('is-on');
      return;
    }
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.classList.add('is-on'); // underline draws in as the count starts
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          setCurrent(target * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 1 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  const final = value + suffix;
  return (
    <span className="fx-metric" ref={ref}>
      {/* Real value holds the layout width and is what screen readers read. */}
      <span className="fx-metric-final">{final}</span>
      <span className="fx-metric-live" aria-hidden="true">
        {current.toFixed(decimals) + suffix}
      </span>
    </span>
  );
}

// Orange marker that sweeps in behind the word once it scrolls into view.
function Highlight({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('is-on');
        observer.disconnect();
      }
    }, { threshold: 1, rootMargin: '0px 0px -15% 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <mark className="hl" ref={ref}>{children}</mark>;
}

// Wraps every metric in a counting span.
function withMetrics(text: string, keyBase: number) {
  // split() with two capture groups yields [text, value, suffix, text, value, suffix, ...].
  const pieces = text.split(METRIC);
  const parts: React.ReactNode[] = [];
  for (let i = 0; i < pieces.length; i += 3) {
    parts.push(pieces[i]);
    if (i + 2 < pieces.length) parts.push(<Metric key={`${keyBase}-${i}`} value={pieces[i + 1]} suffix={pieces[i + 2]} />);
  }
  return parts;
}

// Renders copy with ==marked words== highlighted and metrics counting up.
export default function RichText({ text }: { text: string }) {
  // Odd pieces are the text between == markers.
  return (
    <>
      {text.split(/==(.+?)==/).map((piece, i) =>
        i % 2
          ? <Highlight key={i}>{withMetrics(piece, i)}</Highlight>
          : <React.Fragment key={i}>{withMetrics(piece, i)}</React.Fragment>
      )}
    </>
  );
}
