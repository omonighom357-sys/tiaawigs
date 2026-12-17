import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { WIG_CATALOG } from '../data/catalog';
import { calculateLengthAdjustedPrice, formatNaira } from '../utils/format';

const CAP_SIZES = ['Small (21.5")', 'Medium (22.5")', 'Large (23.5")'];

export const ProductDetailPage: React.FC = () => {
  const { activeProductSlug, navigate, addToBag, savedIds, toggleSaved } = useStore();
  const wig = WIG_CATALOG.find((w) => w.slug === activeProductSlug) || WIG_CATALOG[0];

  const [selectedLength, setSelectedLength] = useState<number>(wig.defaultLength);
  const [selectedDensity, setSelectedDensity] = useState<string>(wig.defaultDensity);
  const [selectedCap, setSelectedCap] = useState<string>('Medium (22.5")');
  const [activeTab, setActiveTab] = useState<'architecture' | 'care' | 'delivery'>('architecture');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedLength(wig.defaultLength);
    setSelectedDensity(wig.defaultDensity);
    setSelectedCap('Medium (22.5")');
    setAddedFeedback(false);
  }, [wig]);

  const currentPrice = calculateLengthAdjustedPrice(
    wig.basePrice,
    wig.defaultLength,
    selectedLength,
    selectedDensity,
    wig.defaultDensity
  );

  const isSaved = savedIds.includes(wig.id);
  const relatedWigs = WIG_CATALOG.filter(
    (w) => w.id !== wig.id && (w.category === wig.category || w.tag)
  ).slice(0, 3);

  const handleAddConfigured = () => {
    addToBag(
      {
        cartKey: `${wig.id}-${selectedLength}-${selectedDensity}-${selectedCap}`,
        productId: wig.id,
        kind: 'wig',
        name: wig.name,
        image: wig.image,
        unitPrice: currentPrice,
        meta: `${selectedLength}" · ${selectedDensity} Density · ${selectedCap}`,
      },
      true
    );
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleOrderNowConfigured = () => {
    addToBag(
      {
        cartKey: `${wig.id}-${selectedLength}-${selectedDensity}-${selectedCap}`,
        productId: wig.id,
        kind: 'wig',
        name: wig.name,
        image: wig.image,
        unitPrice: currentPrice,
        meta: `${selectedLength}" · ${selectedDensity} Density · ${selectedCap}`,
      },
      false
    );
    navigate('order');
  };

  return (
    <div className="bg-[#FAF8F6] animate-page-enter">
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 lg:py-12">
        {/* Breadcrumb Back Navigation */}
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#665B5F] hover:text-[#B83A64] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All 15 Styles</span>
        </button>

        {/* Contiguous PDP Layout */}
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Sticky Portrait Gallery */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="mx-auto max-w-[480px] overflow-hidden rounded-2xl border border-[#1D181A]/10 bg-[#F6F1EE]">
              <img
                src={wig.image}
                alt={wig.name}
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover object-top"
              />
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-[#1D181A]/8 bg-white px-3 py-2.5">
                <p className="text-[10px] tracking-wider text-[#8E7D82] uppercase">Hair Grade</p>
                <p className="mt-0.5 text-xs font-medium text-[#1D181A]">100% Virgin</p>
              </div>
              <div className="rounded-xl border border-[#1D181A]/8 bg-white px-3 py-2.5">
                <p className="text-[10px] tracking-wider text-[#8E7D82] uppercase">Lace Finish</p>
                <p className="mt-0.5 text-xs font-medium text-[#1D181A]">HD Melt</p>
              </div>
              <div className="rounded-xl border border-[#1D181A]/8 bg-white px-3 py-2.5">
                <p className="text-[10px] tracking-wider text-[#8E7D82] uppercase">Dispatch</p>
                <p className="mt-0.5 text-xs font-medium text-[#1D181A]">Same-Day Lagos</p>
              </div>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#B83A64] uppercase">
                {wig.category} Collection {wig.tag ? `· ${wig.tag}` : ''}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#665B5F] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#B8926A] text-[#B8926A]" />
                <span className="font-medium text-[#1D181A]">{wig.rating.toFixed(1)}</span>
                <span>({wig.reviewCount})</span>
              </div>
            </div>

            <h1 className="mt-2 font-display text-3xl font-normal text-[#1D181A] sm:text-4xl">
              {wig.name}
            </h1>

            <p className="mt-2.5 text-2xl font-medium tabular-nums text-[#1D181A]">
              {formatNaira(currentPrice)}
            </p>
            <p className="mt-1 text-xs text-[#665B5F]">{wig.laceType}</p>

            <p className="mt-4 text-sm leading-relaxed text-[#4B4145]">
              {wig.description}
            </p>

            {/* Length Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-wider text-[#1D181A] uppercase">
                  Select Length
                </span>
                <span className="text-xs text-[#665B5F] tabular-nums">{selectedLength} inches</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {wig.availableLengths.map((len) => {
                  const active = selectedLength === len;
                  return (
                    <button
                      key={len}
                      type="button"
                      onClick={() => setSelectedLength(len)}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#141112] bg-[#141112] text-white'
                          : 'border-[#1D181A]/15 bg-white text-[#1D181A] hover:border-[#B83A64]'
                      }`}
                    >
                      {len}&quot;
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Density Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-wider text-[#1D181A] uppercase">
                  Volume Density
                </span>
                <span className="text-xs text-[#665B5F] tabular-nums">{selectedDensity}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {wig.availableDensities.map((den) => {
                  const active = selectedDensity === den;
                  return (
                    <button
                      key={den}
                      type="button"
                      onClick={() => setSelectedDensity(den)}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#141112] bg-[#141112] text-white'
                          : 'border-[#1D181A]/15 bg-white text-[#1D181A] hover:border-[#B83A64]'
                      }`}
                    >
                      {den} Density
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cap Size Selector */}
            <div className="mt-5">
              <span className="text-[11px] font-medium tracking-wider text-[#1D181A] uppercase">
                Glueless Cap Fit
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {CAP_SIZES.map((cap) => {
                  const active = selectedCap === cap;
                  return (
                    <button
                      key={cap}
                      type="button"
                      onClick={() => setSelectedCap(cap)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer truncate ${
                        active
                          ? 'border-[#141112] bg-[#141112] text-white'
                          : 'border-[#1D181A]/15 bg-white text-[#1D181A] hover:border-[#B83A64]'
                      }`}
                    >
                      {cap}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Purchase CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleAddConfigured}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#141112] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#B83A64] cursor-pointer whitespace-nowrap min-w-[170px]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Add to Bag · {formatNaira(currentPrice)}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleOrderNowConfigured}
                className="inline-flex items-center justify-center rounded-full border border-[#1D181A]/20 bg-white px-5 py-3 text-xs font-medium text-[#1D181A] transition-colors hover:border-[#B83A64] hover:text-[#B83A64] cursor-pointer whitespace-nowrap"
              >
                Order Now
              </button>

              <button
                type="button"
                onClick={() => toggleSaved(wig.id)}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer shrink-0 ${
                  isSaved
                    ? 'border-[#B83A64] bg-[#F5ECEE] text-[#B83A64]'
                    : 'border-[#1D181A]/15 bg-white text-[#665B5F] hover:border-[#B83A64] hover:text-[#B83A64]'
                }`}
                aria-label="Save to wishlist"
              >
                <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#B83A64]' : ''}`} />
              </button>
            </div>

            {/* Detail Specification Tabs */}
            <div className="mt-8 border-t border-[#1D181A]/10 pt-5">
              <div className="flex gap-6 border-b border-[#1D181A]/10">
                {(
                  [
                    ['architecture', 'Hair & Lace'],
                    ['care', 'Care Ritual'],
                    ['delivery', 'Delivery Terms'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`pb-2.5 text-[11px] font-medium tracking-wider uppercase transition-colors cursor-pointer border-b-2 -mb-px whitespace-nowrap ${
                      activeTab === key
                        ? 'border-[#B83A64] text-[#B83A64]'
                        : 'border-transparent text-[#665B5F] hover:text-[#1D181A]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-xs leading-relaxed text-[#665B5F] sm:text-sm">
                {activeTab === 'architecture' && (
                  <ul className="space-y-2">
                    {wig.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B83A64]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'care' && (
                  <p>
                    Detangle gently from tips upward using our wide-cushion Wig Brush, mist lightly with Tiaa Revamp Spray before styling, and store overnight inside a breathable Silk Bonnet to preserve lustre for 3+ years.
                  </p>
                )}

                {activeTab === 'delivery' && (
                  <div className="space-y-2">
                    <p className="flex items-start gap-2">
                      <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B83A64]" />
                      <span>
                        Lagos orders placed before 2pm dispatch same day with Pay on Delivery available. Nationwide delivery arrives in 2–3 business days.
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B83A64]" />
                      <span>
                        Complimentary Lagos shipping on orders above ₦100,000.
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Styles */}
        <section className="mt-16 border-t border-[#1D181A]/10 pt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-normal text-[#1D181A] sm:text-3xl">
              You May Also Love
            </h2>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="text-xs font-medium text-[#B83A64] hover:underline cursor-pointer"
            >
              View All 15 Styles
            </button>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedWigs.map((item) => (
              <ProductCard key={item.id} wig={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
