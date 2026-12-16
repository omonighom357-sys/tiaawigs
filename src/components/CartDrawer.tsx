import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/format';

const FREE_DELIVERY_THRESHOLD = 100000;

export const CartDrawer: React.FC = () => {
  const {
    bag,
    bagCount,
    bagSubtotal,
    isBagOpen,
    setBagOpen,
    updateQuantity,
    removeFromBag,
    navigate,
    setQuickOrderProductId,
  } = useStore();

  if (!isBagOpen) return null;

  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - bagSubtotal);
  const progressRatio = Math.min(1, bagSubtotal / FREE_DELIVERY_THRESHOLD);

  const handleProceedOrder = () => {
    setQuickOrderProductId(null);
    navigate('order');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      {/* Backdrop */}
      <button
        type="button"
        onClick={() => setBagOpen(false)}
        className="fixed inset-0 bg-[#141112]/45 backdrop-blur-xs transition-opacity cursor-pointer"
        aria-label="Close bag backdrop"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F6] shadow-2xl border-l border-[#1D181A]/10">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#1D181A]/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#B83A64]" />
            <h2 className="font-display text-xl font-medium text-[#1D181A]">
              Your Atelier Bag ({bagCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBagOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#665B5F] hover:bg-[#F2ECE8] hover:text-[#1D181A] transition-colors cursor-pointer"
            aria-label="Close shopping bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Complimentary Lagos Delivery Progress */}
        <div className="border-b border-[#1D181A]/8 bg-[#F2ECE8]/65 px-6 py-3">
          <p className="text-xs text-[#4B4145]">
            {remainingForFreeDelivery === 0
              ? 'Complimentary express Lagos delivery unlocked.'
              : `Add ${formatNaira(remainingForFreeDelivery)} more for complimentary Lagos express delivery.`}
          </p>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#1D181A]/10">
            <div
              className="h-full bg-[#B83A64] transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>
        </div>

        {/* Bag Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {bag.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F2ECE8] text-[#B83A64]">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-normal text-[#1D181A]">
                Your bag is currently empty
              </h3>
              <p className="mt-2 max-w-xs text-xs text-[#665B5F] leading-relaxed">
                Explore our 15 virgin human hair styles or complete your care routine.
              </p>
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#141112] px-5 py-2.5 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#B83A64] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore 15 Styles</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#1D181A]/8">
              {bag.map((item) => (
                <li key={item.cartKey} className="flex gap-4 py-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F2ECE8]">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-medium text-[#1D181A]">{item.name}</h4>
                        <p className="mt-0.5 truncate text-xs text-[#665B5F]">{item.meta}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBag(item.cartKey)}
                        className="p-1 text-[#665B5F] hover:text-[#B83A64] transition-colors cursor-pointer shrink-0"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#1D181A]/15 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, -1)}
                          className="flex h-7 w-7 items-center justify-center text-[#1D181A] hover:text-[#B83A64] cursor-pointer"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-medium tabular-nums text-[#1D181A]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, 1)}
                          className="flex h-7 w-7 items-center justify-center text-[#1D181A] hover:text-[#B83A64] cursor-pointer"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-medium tabular-nums text-[#1D181A]">
                        {formatNaira(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {bag.length > 0 && (
          <div className="border-t border-[#1D181A]/10 bg-white px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#665B5F]">Subtotal</span>
              <span className="text-base font-medium tabular-nums text-[#1D181A]">
                {formatNaira(bagSubtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#665B5F]">
              Pay on Delivery in Lagos · Express nationwide dispatch
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleProceedOrder}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141112] px-5 py-3 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#B83A64] cursor-pointer whitespace-nowrap"
              >
                <span>Confirm & Place Order</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('accessories')}
                className="flex w-full items-center justify-center rounded-full border border-[#1D181A]/15 px-5 py-2.5 text-xs font-medium text-[#1D181A] transition-colors hover:bg-[#F2ECE8] cursor-pointer whitespace-nowrap"
              >
                Add Routine Accessories
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
