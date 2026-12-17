import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { useStore } from '../context/StoreContext';
import { CLIENT_TESTIMONIALS, SCROLL_RUNWAY_CHAPTERS, WIG_CATALOG } from '../data/catalog';
import { formatNaira } from '../utils/format';

const SIGNATURE_SLUGS = ['bone-straight', 'ombre-brown', 'luxury-frontal'];

export const HomePage: React.FC = () => {
  const { navigate, addWigDefaultToBag } = useStore();
  const [activeChapter, setActiveChapter] = useState(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll-Driven Sticky Runway chapter observer
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    chapterRefs.current.forEach((el, index) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveChapter(index);
            }
          });
        },
        { rootMargin: '-38% 0px -42% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const signatureWigs = WIG_CATALOG.filter((w) => SIGNATURE_SLUGS.includes(w.slug));
  const currentRunway = SCROLL_RUNWAY_CHAPTERS[activeChapter] || SCROLL_RUNWAY_CHAPTERS[0];

  return (
    <div className="animate-page-enter">
      {/* 1. EDITORIAL HERO WITH PERMANENT UPLOADED CAMPAIGN PHOTOGRAPH BACKGROUND */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F4EAE8] via-[#F5E7E6] to-[#F3D5D3] border-b border-[#1D181A]/8">
        {/* Full-Width Editorial Background Photograph */}
        <div className="pointer-events-none absolute inset-0">
          {/* Mobile Full-Bleed Portrait Framing */}
          <img
            src="/images/editorial/hero-campaign.jpg"
            alt="Tiaa Wigs Luxury Campaign Portrait"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[center_26%] opacity-85 md:hidden"
          />

          {/* Desktop Seamless Studio Campaign Framing (Full Crown-to-Waves Visibility) */}
          <div className="hidden md:block absolute inset-y-0 right-0 w-[56%] lg:w-[48%] xl:w-[44%]">
            <img
              src="/images/editorial/hero-campaign.jpg"
              alt="Tiaa Wigs Luxury Campaign Portrait"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[center_28%] opacity-[0.86] [mask-image:linear-gradient(to_right,transparent_0%,black_24%,black_100%)]"
            />
          </div>

          {/* Balanced Warm-Ivory Translucent Veil for Subtle Luxury Softening & Text Contrast */}
          <div
            className="absolute inset-0 md:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(250,248,246,0.72) 0%, rgba(250,248,246,0.56) 48%, rgba(250,248,246,0.88) 100%)',
            }}
          />
          <div
            className="hidden md:block absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(250,248,246,0.90) 0%, rgba(250,248,246,0.74) 40%, rgba(250,248,246,0.28) 68%, rgba(250,248,246,0.14) 100%)',
            }}
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto max-w-[1160px] px-4 py-16 sm:px-8 sm:py-24 lg:py-28">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#665B5F] uppercase">
              Premium Human Hair · Lagos, Nigeria
            </p>

            <h1 className="mt-4 font-display text-4xl leading-[1.12] font-normal tracking-[-0.01em] text-[#1D181A] sm:text-5xl lg:text-[3.35rem] text-balance">
              Look Expensive,{' '}
              <span className="italic text-[#B83A64]">Feel Confident</span>{' '}
              With Tiaa Wigs
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#4B4145] sm:text-[15px]">
              Luxury virgin human hair units crafted for the modern African woman. Pre-plucked HD lace, breathable glueless comfort, and effortless polish—ready straight out of the box.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="inline-flex items-center gap-2 rounded-full bg-[#141112] px-6 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F6] transition-colors duration-200 hover:bg-[#B83A64] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore 15 Styles</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => navigate('order')}
                className="inline-flex items-center gap-2 rounded-full border border-[#1D181A]/20 bg-[#FAF8F6]/85 px-5 py-2.5 text-xs font-medium text-[#1D181A] backdrop-blur-xs transition-colors duration-200 hover:border-[#B83A64] hover:text-[#B83A64] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Book Concierge Order</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quiet 3-Column Trust Row Anchored at Bottom of Hero */}
        <div className="relative z-10 border-t border-[#1D181A]/10 bg-[#FAF8F6]/88 backdrop-blur-xs">
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-4 px-4 py-5 sm:grid-cols-3 sm:gap-8 sm:px-8">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B83A64]" />
              <div>
                <h2 className="text-xs font-medium text-[#1D181A]">100% Virgin Human Hair</h2>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#665B5F]">
                  Cuticle-aligned single-donor strands with zero synthetic blend.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#B83A64]" />
              <div>
                <h2 className="text-xs font-medium text-[#1D181A]">Express Nationwide Delivery</h2>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#665B5F]">
                  Same-day Lagos dispatch with Pay on Delivery & 2–3 day nationwide shipping.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Star className="mt-0.5 h-4 w-4 shrink-0 text-[#B83A64]" />
              <div>
                <h2 className="text-xs font-medium text-[#1D181A]">Loved by 5,000+ Clients</h2>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#665B5F]">
                  Rated 4.9/5 across Lagos, Abuja, Port Harcourt & diaspora.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL MARQUEE RIBBON */}
      <div className="overflow-hidden bg-[#141112] py-3 text-[#FAF8F6] border-b border-white/10">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap text-[11px] font-normal tracking-[0.22em] uppercase">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-10">
              <span>100% Virgin Human Hair</span>
              <span className="text-[#D8B68B]" aria-hidden="true">·</span>
              <span>Undetectable HD Swiss Lace</span>
              <span className="text-[#D8B68B]" aria-hidden="true">·</span>
              <span>Two-Minute Glueless Fit</span>
              <span className="text-[#D8B68B]" aria-hidden="true">·</span>
              <span>Lagos Same-Day Dispatch</span>
              <span className="text-[#D8B68B]" aria-hidden="true">·</span>
              <span>Quality Inspected Since 2020</span>
              <span className="text-[#D8B68B]" aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. INTERACTIVE STICKY SCROLL RUNWAY */}
      <section className="mx-auto max-w-[1160px] px-4 py-14 sm:px-8 lg:py-20">
        <ScrollReveal>
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#B83A64] uppercase">
              The Texture Journey
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal text-[#1D181A] sm:text-4xl text-balance">
              Four Signatures of <span className="italic">Effortless Luxury</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#665B5F] leading-relaxed">
              Explore our four iconic finishes—from mirror-sleek double-drawn straight to flagship 250% couture waves.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Sticky Showcase Frame (Left) */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#1D181A]/10 bg-white shadow-[0_18px_44px_-24px_rgba(29,24,26,0.2)]">
              <div className="relative aspect-[4/4] max-h-[460px] w-full overflow-hidden bg-[#F6F1EE]">
                {SCROLL_RUNWAY_CHAPTERS.map((chapter, idx) => (
                  <img
                    key={chapter.step}
                    src={chapter.image}
                    alt={chapter.title}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                      activeChapter === idx
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-[1.02] pointer-events-none'
                    }`}
                  />
                ))}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141112]/80 via-[#141112]/28 to-transparent" />

                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4 text-[#FAF8F6]">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.2em] text-[#D8B68B] uppercase">
                      Look {currentRunway.step} of 04
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl font-normal">
                      {currentRunway.title}
                    </h3>
                    <p className="text-[11px] text-[#E9D7DC] tabular-nums">{currentRunway.subtitle}</p>
                  </div>
                  <span className="text-base font-medium tabular-nums text-white shrink-0">
                    {formatNaira(currentRunway.price)}
                  </span>
                </div>
              </div>

              {/* Quick Chapter Selector Strip */}
              <div className="grid grid-cols-4 divide-x divide-[#1D181A]/10 border-t border-[#1D181A]/10 bg-[#FAF8F6]">
                {SCROLL_RUNWAY_CHAPTERS.map((chapter, idx) => (
                  <button
                    key={chapter.step}
                    type="button"
                    onClick={() => {
                      setActiveChapter(idx);
                      chapterRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className={`py-2.5 text-center text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                      activeChapter === idx
                        ? 'bg-[#141112] text-[#FAF8F6]'
                        : 'text-[#665B5F] hover:bg-[#F2ECE8] hover:text-[#1D181A]'
                    }`}
                  >
                    {chapter.step}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scrolling Narrative Chapters (Right) */}
          <div className="space-y-6 lg:col-span-6 lg:space-y-16 lg:py-4">
            {SCROLL_RUNWAY_CHAPTERS.map((chapter, idx) => {
              const isFocused = activeChapter === idx;
              const matchedWig = WIG_CATALOG.find((w) => w.slug === chapter.productSlug);
              return (
                <div
                  key={chapter.step}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveChapter(idx)}
                  className={`rounded-2xl border p-6 sm:p-7 transition-all duration-300 cursor-pointer ${
                    isFocused
                      ? 'border-[#B83A64]/35 bg-white shadow-[0_14px_34px_-20px_rgba(184,58,100,0.18)]'
                      : 'border-[#1D181A]/8 bg-white/60 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-2xl font-normal text-[#B83A64] tabular-nums">
                      {chapter.step}
                    </span>
                    <span className="text-xs font-medium text-[#665B5F] tabular-nums">
                      {formatNaira(chapter.price)}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-medium text-[#1D181A]">
                    {chapter.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium text-[#8E7D82]">{chapter.detailSpec}</p>

                  <p className="mt-3 text-sm leading-relaxed text-[#665B5F]">
                    {chapter.narrative}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('product', { productSlug: chapter.productSlug });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#141112] px-4 py-2 text-[11px] font-medium text-[#FAF8F6] transition-colors hover:bg-[#B83A64] cursor-pointer whitespace-nowrap"
                    >
                      <span>Customize Length</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>

                    {matchedWig && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addWigDefaultToBag(matchedWig.id, false);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#1D181A]/15 px-4 py-2 text-[11px] font-medium text-[#1D181A] transition-colors hover:border-[#B83A64] hover:text-[#B83A64] cursor-pointer whitespace-nowrap"
                      >
                        <ShoppingBag className="h-3 w-3" />
                        <span>Add to Bag</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED SIGNATURE COLLECTION (3-COLUMN EDIT) */}
      <section className="border-y border-[#1D181A]/8 bg-[#F2ECE8]/55 py-14 lg:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#B83A64] uppercase">
                  Curated Spotlight
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-normal text-[#1D181A] sm:text-4xl">
                  The Lagos Atelier <span className="italic">Most Requested</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => navigate('shop', { category: 'All' })}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B83A64] transition-colors hover:text-[#1D181A] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View All 15 Styles</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {signatureWigs.map((wig, idx) => (
              <ScrollReveal key={wig.id} delayMs={idx * 80}>
                <ProductCard wig={wig} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ATELIER STORY & CLIENT PROOF (OBSIDIAN CONTRAST) */}
      <section className="bg-[#141112] py-14 text-[#FAF8F6] lg:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1C1619]">
                <img
                  src="/images/editorial/about-portrait.jpg"
                  alt="Tiaa Wigs Lagos Atelier handcrafted body wave unit"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-7" delayMs={80}>
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#D8B68B] uppercase">
                Since 2020 · Lagos Atelier
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-normal leading-snug text-[#FAF8F6] sm:text-4xl text-balance">
                Where <span className="italic text-[#E58AA6]">Beauty</span> Meets Unshakable Confidence
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#CFC3C7] max-w-xl">
                Every Tiaa unit is hand-inspected before leaving our Lagos studio—knots softened, hairline pre-plucked, and cap tension balanced so you spend two minutes getting ready and twelve hours turning heads.
              </p>

              {/* Attributable Client Quote */}
              <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <div className="flex items-center gap-1 text-[#D8B68B]" aria-label="5 stars">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-3 w-3 fill-[#D8B68B]" />
                  ))}
                </div>
                <p className="mt-3 font-display italic text-lg leading-relaxed text-[#FAF8F6]">
                  “{CLIENT_TESTIMONIALS[0].quote}”
                </p>
                <p className="mt-2.5 text-[11px] font-normal text-[#D8B68B]">
                  {CLIENT_TESTIMONIALS[0].author} · {CLIENT_TESTIMONIALS[0].location} · {CLIENT_TESTIMONIALS[0].stylePurchased}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F6] px-5 py-2.5 text-xs font-medium tracking-wide text-[#141112] transition-colors hover:bg-[#D8B68B] cursor-pointer whitespace-nowrap"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('accessories')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F6] transition-colors hover:border-[#D8B68B] hover:text-[#D8B68B] cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Care Routine</span>
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
