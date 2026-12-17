import React, { useState } from 'react';
import { Check, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { WigProduct } from '../types/store';
import { formatNaira } from '../utils/format';

interface ProductCardProps {
  wig: WigProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ wig }) => {
  const { navigate, addWigDefaultToBag, savedIds, toggleSaved } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const isSaved = savedIds.includes(wig.id);

  const handleOpenDetail = () => {
    navigate('product', { productSlug: wig.slug });
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addWigDefaultToBag(wig.id, false);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleOrderNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate('order', { orderProductId: wig.id });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSaved(wig.id);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#1D181A]/8 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(29,24,26,0.14)]">
      {/* Uniform Studio Image Frame */}
      <div
        onClick={handleOpenDetail}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpenDetail();
          }
        }}
        className="relative aspect-square w-full overflow-hidden bg-[#F6F1EE] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83A64]"
        aria-label={`View details for ${wig.name}`}
      >
        {!imgError ? (
          <img
            src={wig.image}
            alt={`${wig.name} — ${wig.defaultLength} inch ${wig.defaultDensity} density human hair`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE8] to-[#EADFE2] p-4 text-center">
            <span className="font-display text-lg font-medium text-[#1D181A]">{wig.name}</span>
          </div>
        )}

        {/* Quiet Single Editorial Marker */}
        {wig.tag && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#FAF8F6]/92 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#1D181A] uppercase backdrop-blur-xs">
            {wig.tag}
          </span>
        )}

        {/* Wishlist Action */}
        <button
          type="button"
          onClick={handleWishlist}
          className={`absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/88 backdrop-blur-xs transition-colors duration-200 cursor-pointer ${
            isSaved ? 'text-[#B83A64]' : 'text-[#665B5F] hover:text-[#B83A64]'
          }`}
          aria-label={isSaved ? `Remove ${wig.name} from saved` : `Save ${wig.name} to wishlist`}
        >
          <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#B83A64]' : ''}`} />
        </button>
      </div>

      {/* Product Body — Refined Quiet Luxury Hierarchy */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-[10px] font-medium tracking-[0.16em] text-[#8E7D82] uppercase">
            {wig.category}
          </p>

          <div className="mt-1 flex items-baseline justify-between gap-3">
            <h3
              onClick={handleOpenDetail}
              className="font-display text-xl font-medium text-[#1D181A] cursor-pointer transition-colors group-hover:text-[#B83A64] truncate"
            >
              {wig.name}
            </h3>
            <span className="text-sm font-medium tabular-nums text-[#1D181A] shrink-0">
              {formatNaira(wig.basePrice)}
            </span>
          </div>

          <p className="mt-1 text-xs text-[#665B5F] tabular-nums">
            <span>{wig.defaultLength}&quot;</span>
            <span className="mx-1.5 text-[#B8926A]" aria-hidden="true">·</span>
            <span>{wig.defaultDensity} Density</span>
            <span className="mx-1.5 text-[#B8926A]" aria-hidden="true">·</span>
            <span>HD Lace</span>
          </p>
        </div>

        {/* Sleek, Controlled Actions */}
        <div className="mt-4 flex items-center gap-2 pt-3 border-t border-[#1D181A]/8">
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
              justAdded
                ? 'border-[#2E6F4E] bg-[#2E6F4E] text-white'
                : 'border-[#1D181A]/15 bg-white text-[#1D181A] hover:border-[#B83A64] hover:text-[#B83A64]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3 w-3" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3 w-3" />
                <span>Add to Bag</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleOrderNow}
            className="inline-flex flex-1 items-center justify-center rounded-full bg-[#141112] px-3 py-2 text-[11px] font-medium text-white transition-colors duration-200 hover:bg-[#B83A64] cursor-pointer whitespace-nowrap shrink-0"
          >
            Order Now
          </button>
        </div>
      </div>
    </article>
  );
};
