import React, { useState } from 'react';
import { ArrowRight, Check, Plus, Sparkles } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { useStore } from '../context/StoreContext';
import {
  ACCESSORIES_CATALOG,
  CARE_BUNDLE_ORIGINAL,
  CARE_BUNDLE_PRICE,
} from '../data/catalog';
import { formatNaira } from '../utils/format';

export const AccessoriesPage: React.FC = () => {
  const { addAccessoryToBag, addCareBundleToBag, navigate } = useStore();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAddSingle = (id: string) => {
    addAccessoryToBag(id, false);
    setAddedId(id);
    window.setTimeout(() => setAddedId(null), 1300);
  };

  return (
    <div className="bg-[#FAF8F6] animate-page-enter">
      {/* Header */}
      <section className="border-b border-[#1D181A]/8 bg-gradient-to-b from-[#F2ECE8]/75 to-[#FAF8F6] py-12 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#B83A64] uppercase">
            Wig Care & Maintenance Studio
          </p>
          <h1 className="mt-2 font-display text-3xl font-normal text-[#1D181A] sm:text-4xl text-balance">
            Accessories to <span className="italic text-[#B83A64]">Complete Your Routine</span>
          </h1>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#665B5F]">
            A luxury wig stays glass-sleek and tangle-free for years when paired with the right installation and overnight care essentials.
          </p>
        </div>
      </section>

      {/* 4 Essentials Grid */}
      <section className="mx-auto max-w-[1160px] px-4 py-12 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACCESSORIES_CATALOG.map((acc, idx) => {
            const isAdded = addedId === acc.id;
            return (
              <ScrollReveal key={acc.id} delayMs={idx * 65}>
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#1D181A]/8 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(29,24,26,0.14)]">
                  <div className="relative aspect-square overflow-hidden bg-[#F6F1EE]">
                    <img
                      src={acc.image}
                      alt={acc.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#FAF8F6]/92 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#1D181A] uppercase tabular-nums">
                      Step {acc.stepNumber}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <h2 className="font-display text-xl font-medium text-[#1D181A]">
                        {acc.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-[#B83A64]">{acc.subtitle}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#665B5F]">
                        {acc.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#1D181A]/8 pt-3.5">
                      <span className="text-sm font-medium tabular-nums text-[#1D181A]">
                        {formatNaira(acc.price)}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleAddSingle(acc.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#2E6F4E] text-white'
                            : 'bg-[#141112] text-white hover:bg-[#B83A64]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3" />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Complete 4-Piece Care Ritual Bundle Card */}
        <ScrollReveal className="mt-12">
          <div className="overflow-hidden rounded-2xl bg-[#141112] text-[#FAF8F6] p-7 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#D8B68B] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Atelier Ritual Set</span>
                </div>
                <h2 className="mt-2.5 font-display text-3xl font-normal sm:text-4xl">
                  The Complete 4-Piece Care Ritual Bundle
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#CFC3C7]">
                  Includes the Breathable Wig Cap, Loop-Tipped Wig Brush, Double-Lined Silk Bonnet, and Botanical Revamp Spray—bundled together for effortless daily longevity.
                </p>

                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <span className="text-xl font-medium tabular-nums text-white">
                    {formatNaira(CARE_BUNDLE_PRICE)}
                  </span>
                  <span className="text-xs line-through tabular-nums text-[#9E8F95]">
                    {formatNaira(CARE_BUNDLE_ORIGINAL)}
                  </span>
                  <span className="text-xs font-medium text-[#D8B68B]">
                    Save {formatNaira(CARE_BUNDLE_ORIGINAL - CARE_BUNDLE_PRICE)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
                <button
                  type="button"
                  onClick={() => addCareBundleToBag(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF8F6] px-6 py-2.5 text-xs font-medium tracking-wide text-[#141112] transition-colors hover:bg-[#B83A64] hover:text-white cursor-pointer lg:w-auto whitespace-nowrap"
                >
                  <span>Add Full Routine Bundle</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-6 py-2.5 text-xs font-medium text-[#FAF8F6] transition-colors hover:border-[#D8B68B] hover:text-[#D8B68B] cursor-pointer lg:w-auto whitespace-nowrap"
                >
                  Pair With a Wig
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
