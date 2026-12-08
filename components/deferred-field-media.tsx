'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const GallerySection = lazy(() => import('./gallery-section'));
const AccommodationSection = lazy(() => import('./accommodation-section'));

type MediaLabels = { title: string; tag: string; subtitle?: string };

export default function DeferredFieldMedia({ id, dict, lang }: {
  id: 'stay' | 'gallery';
  dict: MediaLabels;
  lang: string;
}) {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      const handle = window.setTimeout(() => setActive(true), 0);
      return () => window.clearTimeout(handle);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      setActive(true);
    }, { rootMargin: '360px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const summary = lang === 'ru' ? 'Прокрутите до раздела, чтобы загрузить материалы.' : 'Media loads when you reach this section.';
  const placeholder = (
    <div className="field-media-placeholder">
      <p className="editorial-eyebrow">{dict.tag}</p>
      <h2>{dict.title}</h2>
      <p>{summary}</p>
    </div>
  );
  return (
    <section ref={section} id={id} className="field-media-slot">
      {active ? (
        <Suspense fallback={placeholder}>
          {id === 'gallery' ? <GallerySection dict={dict} /> : <AccommodationSection dict={dict} />}
        </Suspense>
      ) : placeholder}
    </section>
  );
}
