import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface EntranceCurtainProps {
  visible: boolean;
  onComplete: () => void;
}

export const EntranceCurtain: React.FC<EntranceCurtainProps> = ({ visible, onComplete }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (visible) {
      setExiting(false);
    }
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  const handleExplore = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 620);
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#141112] transition-opacity duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Tiaa Wigs"
    >
      {/* Editorial Campaign Background Photograph with Gentle Fade-In */}
      <div className="absolute inset-0 animate-fade-in">
        <img
          src="/assets/aistudio/IMG-20261216-WA6706_06b730dd.jpg"
          alt="Tiaa Wigs Editorial Portrait"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[center_20%] opacity-45 scale-[1.02]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(20,17,18,0.52) 0%, rgba(20,17,18,0.88) 72%, rgba(20,17,18,0.96) 100%)',
          }}
        />
      </div>

      {/* Centered Couture Boutique Welcome Stage */}
      <div
        className={`relative z-10 mx-auto flex max-w-lg flex-col items-center px-6 text-center transition-all duration-500 ${
          exiting ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
        }`}
      >
        {/* Official Tiaa Wigs Logo */}
        <div
          className="animate-reveal-up"
          style={{ animationDelay: '180ms' }}
        >
          <img
            src="/images/editorial/tiaa-logo-light-clean.png"
            alt="Tiaa Wigs"
            className="h-16 sm:h-20 w-auto object-contain select-none"
          />
        </div>

        {/* Hairline Divider */}
        <div
          className="my-6 h-px w-20 bg-gradient-to-r from-transparent via-[#D8B68B]/60 to-transparent animate-reveal-up"
          style={{ animationDelay: '320ms' }}
        />

        {/* Staggered Welcome Message */}
        <h1
          className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-normal tracking-[0.02em] text-[#FAF8F6] animate-reveal-up"
          style={{ animationDelay: '440ms' }}
        >
          Welcome to Tiaa Wigs
        </h1>

        {/* Brand Statement */}
        <p
          className="mt-2.5 font-display italic text-lg sm:text-xl font-normal tracking-wide text-[#E7D8DC] animate-reveal-up"
          style={{ animationDelay: '620ms' }}
        >
          Where Luxury Meets Confidence.
        </p>

        {/* Entrance Button Appearing Last */}
        <div
          className="mt-9 animate-reveal-up"
          style={{ animationDelay: '820ms' }}
        >
          <button
            type="button"
            onClick={handleExplore}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D8B68B]/50 bg-[#FAF8F6] px-7 py-3 text-[11px] font-medium tracking-[0.2em] text-[#141112] uppercase transition-all duration-200 hover:bg-[#B83A64] hover:border-[#B83A64] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B68B] cursor-pointer whitespace-nowrap"
          >
            <span>Explore the Collection</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
