'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

type HeaderLabels = Record<'story' | 'territory' | 'species' | 'stay' | 'gallery' | 'contact', string>;
const items = ['story', 'territory', 'species', 'stay', 'gallery', 'contact'] as const;

export default function Header({ dict, lang }: { dict: HeaderLabels; lang: string }) {
  const ru = lang === 'ru';
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    }
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onDesktop = (e: MediaQueryListEvent) => { if (e.matches) setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    desktop.addEventListener('change', onDesktop);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [open]);

  const goTo = (key: typeof items[number]) => {
    setOpen(false);
    const target = document.getElementById(key);
    if (!target) return;
    target.setAttribute('tabindex', '-1');
    window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
  };

  return (
    <header className="editorial-nav">
      <div className="editorial-nav__inner">
        <a href="#home" className="editorial-brand" onClick={() => setOpen(false)}>
          <span className="editorial-brand__mark"><Image alt="" width={32} height={32} src="/media/logo.png" /></span>
          <span>Kaimanawa<small>Trophy Safaris</small></span>
        </a>
        <nav className="editorial-nav__desktop" aria-label={ru ? 'Основное меню' : 'Main navigation'}>
          {items.map(item => <a key={item} href={'#' + item}>{dict[item]}</a>)}
        </nav>
        <div className="editorial-nav__tools">
          <a className="editorial-locale" href={ru ? '/en' : '/ru'} hrefLang={ru ? 'en' : 'ru'} aria-label={ru ? 'Switch to English' : 'Перейти на русский'}>{ru ? 'EN' : 'RU'}</a>
          <button ref={toggle} type="button" className="editorial-menu" aria-label={ru ? 'Меню' : 'Menu'} aria-expanded={open} aria-controls="editorial-mobile-nav" onClick={() => setOpen(value => !value)}>
            {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="editorial-mobile-nav" className="editorial-nav__mobile" hidden={!open} aria-label={ru ? 'Меню для телефона' : 'Mobile navigation'}>
        {items.map(item => <a key={item} href={'#' + item} onClick={() => goTo(item)}>{dict[item]}</a>)}
      </nav>
    </header>
  );
}
