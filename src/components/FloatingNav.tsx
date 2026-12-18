import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { siteConfig, type AppView } from '../config/siteConfig';
import { BrandWordmark } from './BrandWordmark';

interface FloatingNavProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  cartCount: number;
  onOpenOrder: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({
  activeView,
  onSelectView,
  cartCount,
  onOpenOrder,
}) => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 24);
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
      className="fixed top-3.5 sm:top-5 left-1/2 -translate-x-1/2 z-40 w-max max-w-[calc(100vw-1rem)]"
    >
      <nav
        aria-label="Primary navigation"
        className={`flex items-center gap-2 sm:gap-4 px-2.5 sm:px-3.5 py-2 rounded-full backdrop-blur-2xl border transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FCF9F3]/95 border-[#DCD0BE] shadow-[0_18px_46px_-12px_rgba(15,29,25,0.18)]'
            : 'bg-[#FCF9F3]/88 border-[#DCD0BE]/85 shadow-[0_12px_36px_-10px_rgba(15,29,25,0.1)]'
        }`}
      >
        {/* Coffee House Crest Home Trigger */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          onClick={() => onSelectView('home')}
          className="pl-2 pr-1 sm:pl-2.5 sm:pr-2 py-1 rounded-full shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358]"
          aria-label={`${siteConfig.brand.name} home`}
        >
          <BrandWordmark size="sm" tone="dark" />
        </motion.button>

        {/* Recessed Toasted Almond Track with Midnight Sage / Matcha Active Capsule */}
        <div className="flex items-center gap-0.5 sm:gap-1 p-1 rounded-full bg-[#EDE2D0]/90 border border-[#DCD0BE]">
          {siteConfig.navigation.map((item) => {
            const isActive = activeView === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                onClick={() => onSelectView(item.id)}
                className={`relative px-2.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358] ${
                  isActive
                    ? 'text-[#F6F0E6]'
                    : 'text-[#0F1D19]/75 hover:text-[#28664E]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-floating-capsule"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#28664E] shadow-[0_4px_14px_-2px_rgba(40,102,78,0.44)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Midnight Sage-to-Hibiscus Order Drawer Trigger */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          onClick={onOpenOrder}
          className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-xs sm:text-[13px] font-medium hover:bg-[#9E2B3E] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_18px_-6px_rgba(15,29,25,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358]"
          aria-label={`Open order tray${cartCount > 0 ? `, ${cartCount} items` : ''}`}
        >
          <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.85} aria-hidden="true" />
          <span>Order</span>
          {cartCount > 0 && (
            <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-[#C84358] text-[#F6F0E6] text-[11px] tabular-nums font-bold leading-none">
              {cartCount}
            </span>
          )}
        </motion.button>
      </nav>
    </motion.header>
  );
};
