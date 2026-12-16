import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageRoute } from '../types/store';

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Shop', route: 'shop' },
  { label: 'Accessories', route: 'accessories' },
  { label: 'About', route: 'about' },
  { label: 'Order', route: 'order' },
  { label: 'Contact', route: 'contact' },
];

export const Navbar: React.FC = () => {
  const { route, navigate, bagCount, setBagOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [route]);

  const handleNavClick = (target: PageRoute) => {
    setMobileOpen(false);
    navigate(target);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F6]/94 backdrop-blur-md border-b border-[#1D181A]/8">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-6 px-4 sm:px-8">
        {/* Zone 1: Official Tiaa Wigs Logo */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83A64]"
          aria-label="Tiaa Wigs Home"
        >
          <img
            src="/images/editorial/tiaa-logo-dark-clean.png"
            alt="Tiaa Wigs"
            className="h-9 sm:h-10 w-auto object-contain select-none"
          />
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const isActive = route === item.route || (route === 'product' && item.route === 'shop');
            return (
              <a
                key={item.route}
                href={`#/${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.route);
                }}
                className={`relative py-1 text-[13px] font-normal tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83A64] ${
                  isActive ? 'text-[#B83A64] font-medium' : 'text-[#4B4145] hover:text-[#1D181A]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#B83A64] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact Bag Control + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#1D181A]/15 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#1D181A] transition-colors duration-200 hover:border-[#B83A64] hover:text-[#B83A64] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83A64] cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            aria-label={`Open shopping bag with ${bagCount} items`}
          >
            <ShoppingBag className="h-3.5 w-3.5 stroke-[1.75]" />
            <span>Bag ({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1D181A]/12 text-[#1D181A] md:hidden hover:bg-[#F2ECE8] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      <div
        className="h-[1.5px] w-full origin-left bg-gradient-to-r from-[#B8926A]/70 via-[#B83A64] to-[#B8926A]/70 will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Refined Mobile Slide-Down Drawer */}
      <div
        className={`overflow-hidden border-t border-[#1D181A]/8 bg-[#FAF8F6] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 pointer-events-none border-t-0'
        }`}
      >
        <nav className="flex flex-col gap-0.5 px-4 py-3" aria-label="Mobile navigation">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`rounded-lg px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
              route === 'home'
                ? 'bg-[#F5ECEE] font-medium text-[#B83A64]'
                : 'font-normal text-[#1D181A] hover:bg-[#F2ECE8]/70'
            }`}
          >
            Home
          </button>
          {NAV_LINKS.map((item) => {
            const isActive = route === item.route || (route === 'product' && item.route === 'shop');
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`rounded-lg px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F5ECEE] font-medium text-[#B83A64]'
                    : 'font-normal text-[#1D181A] hover:bg-[#F2ECE8]/70'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
