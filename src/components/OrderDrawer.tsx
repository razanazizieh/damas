import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, CheckCircle2, ShoppingBag } from 'lucide-react';
import type { DrinkItem } from '../data/menuData';
import { siteConfig } from '../config/siteConfig';

export interface CartEntry {
  key: string;
  drink: DrinkItem;
  milk: string;
  sweetness: string;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [pickupTime, setPickupTime] = useState<'In 10 mins' | 'In 20 mins' | 'In 35 mins'>(
    'In 10 mins'
  );
  const [guestName, setGuestName] = useState('');
  const [orderError, setOrderError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    id: string;
    total: number;
    pickup: string;
    name: string;
  } | null>(null);

  const subtotal = items.reduce((sum, entry) => sum + entry.drink.price * entry.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!guestName.trim()) {
      setOrderError('Please enter a name for pickup at the counter.');
      return;
    }
    setOrderError('');
    const orderNumber = `TR-${Math.floor(200 + Math.random() * 799)}`;
    setConfirmedOrder({
      id: orderNumber,
      total: subtotal,
      pickup: pickupTime,
      name: guestName.trim(),
    });
    onClearCart();
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setOrderError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#0F1D19]/55 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Pickup order tray"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#FCF9F3] border-l border-[#DCD0BE] flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#DCD0BE] flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#28664E]">{siteConfig.brand.name} · 418 Valencia</p>
                <h2 className="font-editorial text-2xl font-semibold text-[#0F1D19]">
                  Pickup Tray
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="p-2 rounded-full text-[#0F1D19]/65 hover:text-[#0F1D19] hover:bg-[#0F1D19]/8 transition-colors cursor-pointer"
                aria-label="Close pickup tray"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {confirmedOrder ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-12 h-12 rounded-full bg-[#28664E]/15 text-[#28664E] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#28664E] tabular-nums">
                      Order #{confirmedOrder.id} Confirmed
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#0F1D19]">
                      Brewing for {confirmedOrder.name}
                    </h3>
                    <p className="text-sm text-[#0F1D19]/75 max-w-xs mx-auto">
                      Your order will be freshly prepared on our timber counter shelf{' '}
                      <span className="font-medium text-[#0F1D19]">
                        {confirmedOrder.pickup.toLowerCase()}
                      </span>
                      .
                    </p>
                  </div>
                  <div className="px-5 py-3 rounded-2xl bg-[#EDE2D0] border border-[#DCD0BE] text-sm font-medium tabular-nums text-[#0F1D19]">
                    Total Paid at Counter: ${confirmedOrder.total.toFixed(2)}
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-xs font-medium cursor-pointer hover:bg-[#28664E] transition-colors"
                  >
                    Return to Menu
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-16">
                  <ShoppingBag className="w-8 h-8 text-[#0F1D19]/30" strokeWidth={1.5} />
                  <p className="font-editorial text-xl font-medium text-[#0F1D19]">
                    Your tray is empty
                  </p>
                  <p className="text-sm text-[#0F1D19]/65 max-w-xs">
                    Select any ceremonial matcha, toasted almond latte, or single-origin espresso
                    from the menu to schedule counter pickup.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((entry) => (
                    <li
                      key={entry.key}
                      className="p-4 rounded-2xl bg-[#F6F0E6] border border-[#DCD0BE] flex gap-3.5"
                    >
                      <img
                        src={entry.drink.image}
                        alt={entry.drink.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#EDE2D0]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-editorial text-base font-semibold text-[#0F1D19] truncate">
                            {entry.drink.name}
                          </h3>
                          <span className="text-sm font-semibold text-[#0F1D19] tabular-nums shrink-0">
                            ${(entry.drink.price * entry.quantity).toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs text-[#0F1D19]/65 mt-0.5">
                          {entry.milk} · {entry.sweetness}
                        </p>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center gap-2 rounded-full bg-[#FCF9F3] px-2 py-1 border border-[#DCD0BE]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, -1)}
                              className="p-1 text-[#0F1D19]/70 hover:text-[#0F1D19] cursor-pointer"
                              aria-label={`Decrease quantity of ${entry.drink.name}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-semibold tabular-nums w-4 text-center">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, 1)}
                              className="p-1 text-[#0F1D19]/70 hover:text-[#0F1D19] cursor-pointer"
                              aria-label={`Increase quantity of ${entry.drink.name}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.key)}
                            className="p-1.5 text-[#0F1D19]/45 hover:text-[#9E2B3E] transition-colors cursor-pointer"
                            aria-label={`Remove ${entry.drink.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && !confirmedOrder && (
              <form
                onSubmit={handleCheckout}
                className="p-6 border-t border-[#DCD0BE] bg-[#F6F0E6] space-y-4"
              >
                <div>
                  <p className="text-xs font-medium text-[#0F1D19]/72 mb-2">Pickup Window</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['In 10 mins', 'In 20 mins', 'In 35 mins'] as const).map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPickupTime(slot)}
                        className={`py-2 px-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                          pickupTime === slot
                            ? 'bg-[#28664E] text-[#F6F0E6] border-[#28664E]'
                            : 'bg-[#FCF9F3] text-[#0F1D19]/75 border-[#DCD0BE] hover:border-[#C84358]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (orderError) setOrderError('');
                    }}
                    placeholder="Name for cup & counter pickup"
                    aria-label="Name for pickup"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCF9F3] border border-[#DCD0BE] text-sm text-[#0F1D19] placeholder:text-[#0F1D19]/45 focus:outline-none focus:border-[#C84358] focus:ring-2 focus:ring-[#C84358]/15 transition-all"
                  />
                  {orderError && (
                    <p role="alert" className="text-xs font-medium text-[#9E2B3E] mt-1.5">
                      {orderError}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-sm text-[#0F1D19]/72">Pickup Subtotal</span>
                  <span className="text-lg font-semibold text-[#0F1D19] tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-sm font-medium hover:bg-[#9E2B3E] transition-colors cursor-pointer"
                >
                  Place Pickup Order
                </button>
              </form>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
