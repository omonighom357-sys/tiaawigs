import React, { useMemo, useState } from 'react';
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { useStore } from '../context/StoreContext';
import { WIG_CATALOG } from '../data/catalog';
import { WigCategory } from '../types/store';

const CATEGORIES: (WigCategory | 'All')[] = [
  'All',
  'Straight',
  'Wavy',
  'Curly',
  'Bob & Pixie',
  'Colored',
];

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const ShopPage: React.FC = () => {
  const { shopCategory, setShopCategory, savedIds } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('featured');
  const [savedOnly, setSavedOnly] = useState(false);

  const filteredWigs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = WIG_CATALOG.filter((wig) => {
      if (shopCategory !== 'All' && wig.category !== shopCategory) return false;
      if (savedOnly && !savedIds.includes(wig.id)) return false;
      if (q) {
        const hay = `${wig.name} ${wig.category} ${wig.shortNote} ${wig.laceType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.basePrice - b.basePrice);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.basePrice - a.basePrice);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.reviewCount - a.reviewCount);
    }
    return list;
  }, [shopCategory, searchQuery, sortBy, savedOnly, savedIds]);

  const resetFilters = () => {
    setShopCategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setSavedOnly(false);
  };

  return (
    <div className="bg-[#FAF8F6] min-h-[80vh] animate-page-enter">
      {/* Editorial Shop Header */}
      <section className="border-b border-[#1D181A]/8 bg-gradient-to-b from-[#F2ECE8]/75 to-[#FAF8F6] py-10 sm:py-14">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#B83A64] uppercase">
            Complete Lagos Atelier Collection
          </p>
          <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-display text-3xl font-normal text-[#1D181A] sm:text-4xl">
                Shop All Wigs <span className="italic text-[#B83A64]">15 Styles</span>
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[#665B5F]">
                Hand-selected virgin human hair units ready to ship. Select any piece to customize inch length, density, and cap fit.
              </p>
            </div>
            <p className="text-xs text-[#665B5F] tabular-nums shrink-0">
              Showing {filteredWigs.length} of {WIG_CATALOG.length} silhouettes
            </p>
          </div>

          {/* Filter & Control Toolbar */}
          <div className="mt-7 flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            {/* Segmented Texture Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-white/85 p-1 border border-[#1D181A]/8">
              {CATEGORIES.map((category) => {
                const active = shopCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setShopCategory(category)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#141112] text-[#FAF8F6]'
                        : 'text-[#665B5F] hover:bg-[#F2ECE8] hover:text-[#1D181A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search, Saved Toggle, and Sort */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-52 sm:flex-initial">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8E7D82]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search styles..."
                  aria-label="Search wigs"
                  className="w-full rounded-full border border-[#1D181A]/12 bg-white py-2 pr-8 pl-9 text-xs text-[#1D181A] placeholder:text-[#8E7D82] focus:border-[#B83A64] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#8E7D82] hover:text-[#1D181A] cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSavedOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  savedOnly
                    ? 'border-[#B83A64] bg-[#B83A64] text-white'
                    : 'border-[#1D181A]/12 bg-white text-[#1D181A] hover:border-[#B83A64]'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${savedOnly ? 'fill-white' : ''}`} />
                <span>Saved ({savedIds.length})</span>
              </button>

              <div className="relative inline-flex items-center">
                <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#8E7D82]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  aria-label="Sort wigs"
                  className="rounded-full border border-[#1D181A]/12 bg-white py-2 pr-4 pl-9 text-xs font-medium text-[#1D181A] focus:border-[#B83A64] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Most Reviewed</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-8 lg:py-14">
        {filteredWigs.length === 0 ? (
          <div className="rounded-2xl border border-[#1D181A]/10 bg-white px-6 py-14 text-center">
            <h2 className="font-display text-2xl font-normal text-[#1D181A]">
              No matching wigs found
            </h2>
            <p className="mt-2 text-xs text-[#665B5F]">
              Try clearing your filter or search query to browse all 15 ready-to-ship styles.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-[#141112] px-5 py-2 text-xs font-medium text-white hover:bg-[#B83A64] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredWigs.map((wig, idx) => (
              <ScrollReveal key={wig.id} delayMs={Math.min(idx * 40, 200)}>
                <ProductCard wig={wig} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
