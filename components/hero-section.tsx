import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function HeroSection({ lang }: { lang: string }) {
  const ru = lang === 'ru';
  return (
    <section id="home" className="editorial-hero" aria-labelledby="home-heading">
      <div className="editorial-hero__image" aria-hidden="true">
        <picture>
          <source media="(max-width: 640px)" srcSet="/media/kaimanawa-landscape-mobile.webp" />
          {/* Already optimized, with the mobile source selected before download. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/kaimanawa-landscape-wide.webp" alt="" width={1680} height={890} fetchPriority="high" />
        </picture>
      </div>
      <div className="editorial-hero__inner">
        <div className="editorial-hero__content">
          <p className="editorial-eyebrow">{ru ? 'Новая Зеландия · Охакуне' : 'New Zealand · Based in Ohakune'}</p>
          <h1 id="home-heading">{ru ? 'За пределами' : 'Beyond the'}<em>{ru ? 'знакомых троп' : 'familiar trail'}</em></h1>
          <p className="editorial-hero__intro">{ru
            ? 'Познакомьтесь с командой Kaimanawa, ландшафтами Новой Зеландии и нашими базами на Северном и Южном островах.'
            : 'Meet the Kaimanawa team and explore New Zealand’s backcountry, from the Central Plateau to the Southern Alps.'}</p>
          <div className="editorial-hero__actions">
            <a className="editorial-button editorial-button--solid" href="#contact">{ru ? 'Связаться с командой' : 'Talk to the team'}<ArrowUpRight size={17} aria-hidden="true" /></a>
            <a className="editorial-button editorial-button--outline" href="#stay">{ru ? 'Посмотреть базы' : 'Explore the lodges'}<ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="editorial-hero__caption" aria-hidden="true">
          <span>01 / AOTEAROA</span><span>{ru ? 'Из архива Kaimanawa' : 'From the Kaimanawa archive'}</span>
        </div>
      </div>
    </section>
  );
}
