import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate, replayEntrance, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the Tiaa Wigs private release list');
  };

  return (
    <footer className="bg-[#141112] text-[#FAF8F6] border-t border-white/10">
      <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column with Official Logo */}
          <div className="lg:col-span-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B68B]"
              aria-label="Tiaa Wigs Home"
            >
              <img
                src="/images/editorial/tiaa-logo-light-clean.png"
                alt="Tiaa Wigs"
                className="h-11 w-auto object-contain select-none"
              />
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#C7B9BE]">
              Luxury virgin human hair units crafted for effortless confidence. Hand-finished in Lagos with express nationwide dispatch.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={replayEntrance}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B68B]/30 px-3.5 py-1.5 text-[11px] font-normal tracking-wide text-[#D8B68B] transition-colors hover:border-[#D8B68B] hover:bg-white/5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Replay Atelier Entrance</span>
              </button>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.16em] text-[#D8B68B] uppercase">
              Collections
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs text-[#D8CDD1]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'All' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All 15 Styles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'Straight' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Bone Straight
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'Wavy' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Waves & Frontals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('accessories')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Care Accessories
                </button>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.16em] text-[#D8B68B] uppercase">
              Atelier Care
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs text-[#D8CDD1]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('order')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Place an Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Delivery & FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Lagos Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-medium tracking-[0.16em] text-[#D8B68B] uppercase">
              Private Drops & Invites
            </h3>
            <p className="mt-3 text-xs text-[#C7B9BE] leading-relaxed">
              Early access to small-batch raw hair arrivals and private Lagos fitting appointments.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#2E6F4E]/50 bg-[#2E6F4E]/20 px-4 py-2.5 text-xs text-[#B7E4C7]">
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>You are on the Tiaa Wigs private release list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white placeholder:text-[#9E8F95] focus:border-[#B83A64] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#B83A64] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#9B2D52] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-[#9E8F95] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Tiaa Wigs Lagos. All rights reserved.</p>
          <p className="font-display italic text-sm text-[#D8B68B]">
            Look Expensive · Feel Confident
          </p>
        </div>
      </div>
    </footer>
  );
};
