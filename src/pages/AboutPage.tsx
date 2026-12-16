import React from 'react';
import { ArrowRight, Award, Heart, ShieldCheck, Star, Truck } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { useStore } from '../context/StoreContext';
import { CLIENT_TESTIMONIALS } from '../data/catalog';

const PILLARS = [
  {
    icon: Award,
    title: 'Premium Quality',
    detail: '100% single-donor virgin human hair with intact cuticles for multi-year wear.',
  },
  {
    icon: Heart,
    title: 'Natural Look',
    detail: 'Pre-plucked hairline and undetectable HD Swiss lace engineered to wear glueless.',
  },
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    detail: 'Fast, tracked courier dispatch from Lagos across Nigeria and diaspora.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Checked',
    detail: 'Every cap stitch, knot bleach, and density gram is inspected by hand before boxing.',
  },
];

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="bg-[#FAF8F6] animate-page-enter">
      {/* Dark Couture Story Intro */}
      <section className="bg-[#141112] text-[#FAF8F6] py-14 lg:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B1518]">
                <img
                  src="/images/editorial/about-portrait.jpg"
                  alt="Tiaa Wigs Lagos studio unit"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#D8B68B] uppercase">
                About Tiaa Wigs · Founded 2020
              </p>
              <h1 className="mt-2.5 font-display text-3xl font-normal leading-snug sm:text-4xl lg:text-5xl text-balance">
                Where <span className="italic text-[#E58AA6]">Beauty</span> Meets Confidence
              </h1>
              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#CFC3C7] max-w-xl">
                <p>
                  At Tiaa Wigs, we believe every woman deserves to feel effortless, powerful, and unmistakably put-together the moment she steps out the door.
                </p>
                <p>
                  Founded in Lagos in 2020 with a devotion to enduring craftsmanship, Tiaa Wigs curates luxury virgin human hair units that look indistinguishable from natural growth—from mirror-sleek Bone Straight to sculpted Body Wave and full 250% couture frontals.
                </p>
                <p>
                  Look expensive, feel confident—that is the Tiaa promise woven into every cap.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F6] px-5 py-2.5 text-xs font-medium tracking-wide text-[#141112] transition-colors hover:bg-[#B83A64] hover:text-white cursor-pointer whitespace-nowrap"
                >
                  <span>Browse the Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-[#FAF8F6] transition-colors hover:border-[#D8B68B] hover:text-[#D8B68B] cursor-pointer whitespace-nowrap"
                >
                  Book a Studio Inquiry
                </button>
              </div>
            </div>
          </div>

          {/* 4 Pillars */}
          <div className="mt-14 grid grid-cols-1 gap-5 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
                  <Icon className="h-4 w-4 text-[#D8B68B]" />
                  <h2 className="mt-3 font-display text-xl font-normal text-white">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#CFC3C7]">{pillar.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="mx-auto max-w-[1160px] px-4 py-14 sm:px-8 lg:py-20">
        <ScrollReveal>
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#B83A64] uppercase">
              Client Stories
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-normal text-[#1D181A] sm:text-4xl">
              Worn Across Lagos, Abuja & Beyond
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLIENT_TESTIMONIALS.map((item, idx) => (
            <ScrollReveal key={item.author} delayMs={idx * 70}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#1D181A]/8 bg-white p-6">
                <div>
                  <div className="flex items-center gap-1 text-[#B8926A]">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="h-3 w-3 fill-[#B8926A]" />
                    ))}
                  </div>
                  <p className="mt-3.5 font-display italic text-lg leading-relaxed text-[#1D181A]">
                    “{item.quote}”
                  </p>
                </div>
                <div className="mt-5 border-t border-[#1D181A]/8 pt-3.5 text-xs">
                  <p className="font-medium text-[#1D181A]">{item.author}</p>
                  <p className="mt-0.5 text-[#665B5F]">
                    {item.location} · {item.stylePurchased}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};
