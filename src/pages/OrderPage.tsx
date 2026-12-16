import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ACCESSORIES_CATALOG, WIG_CATALOG } from '../data/catalog';
import { CartItem, OrderRecord } from '../types/store';
import { formatNaira, generateOrderNumber } from '../utils/format';

export const OrderPage: React.FC = () => {
  const {
    bag,
    quickOrderProductId,
    setQuickOrderProductId,
    updateQuantity,
    addAccessoryToBag,
    clearBag,
    lastOrder,
    setLastOrder,
    navigate,
    showToast,
  } = useStore();

  const [selectedDirectWigId, setSelectedDirectWigId] = useState<string>(
    quickOrderProductId || WIG_CATALOG[0].id
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<'Lagos' | 'Abuja / Port Harcourt / Other'>('Lagos');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Pay on Delivery' | 'Bank Transfer'>(
    'Pay on Delivery'
  );
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const usingBag = bag.length > 0 && !quickOrderProductId;

  const checkoutItems: CartItem[] = useMemo(() => {
    if (usingBag) return bag;
    const directWig =
      WIG_CATALOG.find((w) => w.id === (quickOrderProductId || selectedDirectWigId)) ||
      WIG_CATALOG[0];
    return [
      {
        cartKey: `direct-${directWig.id}`,
        productId: directWig.id,
        kind: 'wig',
        name: directWig.name,
        image: directWig.image,
        unitPrice: directWig.basePrice,
        quantity: 1,
        meta: `${directWig.defaultLength}" · ${directWig.defaultDensity} Density · Cap M`,
      },
    ];
  }, [usingBag, bag, quickOrderProductId, selectedDirectWigId]);

  const subtotal = checkoutItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = city === 'Lagos' ? (subtotal >= 100000 ? 0 : 3500) : 5500;
  const total = subtotal + deliveryFee;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please enter your full name, phone number, and delivery address.');
      return;
    }
    setFormError(null);

    const record: OrderRecord = {
      orderNumber: generateOrderNumber(),
      createdAt: new Date().toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      fullName: fullName.trim(),
      phone: phone.trim(),
      city,
      address: address.trim(),
      paymentMethod,
      notes: notes.trim(),
      items: checkoutItems,
      deliveryFee,
      total,
    };

    setLastOrder(record);
    if (usingBag) {
      clearBag();
    }
    setQuickOrderProductId(null);
    showToast(`Order ${record.orderNumber} confirmed`);
  };

  if (lastOrder) {
    const whatsappSummary = encodeURIComponent(
      `Hello Tiaa Wigs! I just placed order ${lastOrder.orderNumber} for ${lastOrder.items
        .map((i) => `${i.quantity}x ${i.name}`)
        .join(', ')} (Total: ${formatNaira(lastOrder.total)}). Delivery to ${lastOrder.address}, ${lastOrder.city}.`
    );

    return (
      <div className="bg-[#FAF8F6] py-12 sm:py-16 animate-page-enter">
        <div className="mx-auto max-w-2xl px-4 sm:px-8">
          <div className="rounded-2xl border border-[#1D181A]/10 bg-white p-7 sm:p-9 shadow-sm">
            <div className="flex items-center gap-2.5 text-[#2E6F4E]">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span className="text-[11px] font-medium tracking-[0.18em] uppercase">
                Order Confirmed · Preparing Shipment
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-normal text-[#1D181A]">
              Thank you, {lastOrder.fullName}
            </h1>
            <p className="mt-2 text-xs text-[#665B5F] leading-relaxed">
              Reference <strong className="font-medium tabular-nums text-[#1D181A]">{lastOrder.orderNumber}</strong> · Placed {lastOrder.createdAt}. Our Lagos concierge will confirm dispatch on WhatsApp within minutes.
            </p>

            <div className="mt-6 divide-y divide-[#1D181A]/8 border-y border-[#1D181A]/8 py-3">
              {lastOrder.items.map((item) => (
                <div key={item.cartKey} className="flex items-center justify-between py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-[#1D181A]">
                      {item.quantity} × {item.name}
                    </p>
                    <p className="text-xs text-[#665B5F]">{item.meta}</p>
                  </div>
                  <span className="font-medium tabular-nums text-[#1D181A]">
                    {formatNaira(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between text-[#665B5F]">
                <span>Delivery ({lastOrder.city})</span>
                <span className="tabular-nums">
                  {lastOrder.deliveryFee === 0 ? 'Complimentary' : formatNaira(lastOrder.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-medium text-[#1D181A] sm:text-base">
                <span>Total ({lastOrder.paymentMethod})</span>
                <span className="tabular-nums">{formatNaira(lastOrder.total)}</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/2348012345678?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#141112] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#B83A64] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Confirm on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setLastOrder(null);
                  navigate('shop');
                }}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-[#1D181A]/15 px-5 py-2.5 text-xs font-medium text-[#1D181A] hover:bg-[#F2ECE8] transition-colors cursor-pointer whitespace-nowrap"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F6] animate-page-enter">
      <section className="border-b border-[#1D181A]/8 bg-gradient-to-b from-[#F2ECE8]/75 to-[#FAF8F6] py-10 sm:py-14">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#B83A64] uppercase">
            Lagos Concierge Checkout
          </p>
          <h1 className="mt-2 font-display text-3xl font-normal text-[#1D181A] sm:text-4xl">
            Place Your <span className="italic text-[#B83A64]">Order</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#665B5F]">
            Enter your delivery details below and our concierge team will confirm dispatch within minutes. Pay on delivery is available across Lagos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Summary */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#1D181A]/10 bg-white p-6">
              <div className="flex items-center justify-between border-b border-[#1D181A]/8 pb-3.5">
                <h2 className="font-display text-2xl font-normal text-[#1D181A]">
                  {usingBag ? 'Items in Your Bag' : 'Selected Piece'}
                </h2>
                {bag.length > 0 && quickOrderProductId && (
                  <button
                    type="button"
                    onClick={() => setQuickOrderProductId(null)}
                    className="text-xs font-medium text-[#B83A64] hover:underline cursor-pointer"
                  >
                    Use My Bag ({bag.length})
                  </button>
                )}
              </div>

              {!usingBag && (
                <div className="mt-4">
                  <label
                    htmlFor="direct-wig-select"
                    className="block text-[11px] font-medium text-[#665B5F] uppercase"
                  >
                    Select Wig Style
                  </label>
                  <select
                    id="direct-wig-select"
                    value={quickOrderProductId || selectedDirectWigId}
                    onChange={(e) => {
                      setQuickOrderProductId(null);
                      setSelectedDirectWigId(e.target.value);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-xs font-medium text-[#1D181A] focus:border-[#B83A64] focus:outline-none"
                  >
                    {WIG_CATALOG.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.name} ({w.defaultLength}&quot;) — {formatNaira(w.basePrice)}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <ul className="mt-3 divide-y divide-[#1D181A]/8">
                {checkoutItems.map((item) => (
                  <li key={item.cartKey} className="flex items-center gap-3.5 py-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 shrink-0 rounded-lg object-cover object-top bg-[#F6F1EE]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#1D181A]">{item.name}</p>
                      <p className="truncate text-xs text-[#665B5F]">{item.meta}</p>
                      {usingBag && (
                        <div className="mt-2 inline-flex items-center rounded-full border border-[#1D181A]/15">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartKey, -1)}
                            className="flex h-6 w-6 items-center justify-center text-[#1D181A] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartKey, 1)}
                            className="flex h-6 w-6 items-center justify-center text-[#1D181A] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                    <span className="text-sm font-medium tabular-nums text-[#1D181A] shrink-0">
                      {formatNaira(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 space-y-2 border-t border-[#1D181A]/8 pt-4 text-xs sm:text-sm">
                <div className="flex justify-between text-[#665B5F]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatNaira(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#665B5F]">
                  <span>Delivery ({city})</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Complimentary' : formatNaira(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#1D181A]/8 pt-3 text-sm font-medium text-[#1D181A] sm:text-base">
                  <span>Total Due</span>
                  <span className="tabular-nums">{formatNaira(total)}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#1D181A]/10 bg-white p-5">
              <p className="text-[11px] font-medium tracking-wider text-[#8E7D82] uppercase">
                Add Routine Essentials
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {ACCESSORIES_CATALOG.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => {
                      setQuickOrderProductId(null);
                      addAccessoryToBag(acc.id, false);
                    }}
                    className="flex items-center justify-between rounded-xl border border-[#1D181A]/10 px-3 py-2 text-left text-xs transition-colors hover:border-[#B83A64] hover:bg-[#F2ECE8]/40 cursor-pointer"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="truncate font-medium text-[#1D181A]">{acc.name}</p>
                      <p className="tabular-nums text-[#665B5F]">{formatNaira(acc.price)}</p>
                    </div>
                    <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-[#B83A64]" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-xs text-[#665B5F] px-1">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#B83A64]" />
                <span>WhatsApp & Direct Call · 0801 234 5678</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#B83A64]" />
                <span>Lagos, Nigeria · Express Nationwide Dispatch</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#B83A64]" />
                <span>Mon – Sat · 9am – 6pm WAT</span>
              </p>
            </div>
          </div>

          {/* Right Delivery Form */}
          <div className="rounded-2xl border border-[#1D181A]/10 bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-normal text-[#1D181A] sm:text-3xl">
              Delivery & Confirmation Details
            </h2>

            {formError && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-[#B83A64]/30 bg-[#F5ECEE] px-4 py-3 text-xs font-medium text-[#8C1D42]"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleConfirmOrder} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-[#1D181A]">
                    Full Name <span className="text-[#B83A64]">*</span>
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Adaeze Okonkwo"
                    className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#1D181A] placeholder:text-[#8E7D82] focus:border-[#B83A64] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-[#1D181A]">
                    Phone / WhatsApp Number <span className="text-[#B83A64]">*</span>
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 08012345678"
                    className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#1D181A] placeholder:text-[#8E7D82] focus:border-[#B83A64] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="order-city" className="block text-xs font-medium text-[#1D181A]">
                    Delivery Region
                  </label>
                  <select
                    id="order-city"
                    value={city}
                    onChange={(e) =>
                      setCity(e.target.value as 'Lagos' | 'Abuja / Port Harcourt / Other')
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#1D181A] focus:border-[#B83A64] focus:bg-white focus:outline-none"
                  >
                    <option value="Lagos">Lagos (Same-Day / Next-Day)</option>
                    <option value="Abuja / Port Harcourt / Other">
                      Abuja, Port Harcourt & Nationwide (2–3 Days)
                    </option>
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#1D181A]">
                    Payment Preference
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(['Pay on Delivery', 'Bank Transfer'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          paymentMethod === method
                            ? 'border-[#141112] bg-[#141112] text-white'
                            : 'border-[#1D181A]/12 bg-[#FAF8F6] text-[#1D181A] hover:border-[#B83A64]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="order-address" className="block text-xs font-medium text-[#1D181A]">
                  Delivery Address <span className="text-[#B83A64]">*</span>
                </label>
                <input
                  id="order-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House number, street, area, and landmark"
                  className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#1D181A] placeholder:text-[#8E7D82] focus:border-[#B83A64] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="order-notes" className="block text-xs font-medium text-[#1D181A]">
                  Optional Styling or Parting Preference
                </label>
                <textarea
                  id="order-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Pre-cut lace, middle part styling, or preferred delivery time window"
                  className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#1D181A] placeholder:text-[#8E7D82] focus:border-[#B83A64] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141112] px-6 py-3 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#B83A64] cursor-pointer"
              >
                <span>Confirm Order · {formatNaira(total)}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <p className="text-center text-[11px] text-[#665B5F]">
                By confirming, our Lagos concierge team will verify your delivery slot on phone or WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
