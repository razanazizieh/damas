import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Calendar, Clock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ReserveDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReserveDrawer: React.FC<ReserveDrawerProps> = ({ isOpen, onClose }) => {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [partySize, setPartySize] = useState('2 Guests');
  const [experience, setExperience] = useState('Guided Uji & Espresso Flight');
  const [timeSlot, setTimeSlot] = useState('14:00');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setErrorMsg('Please enter your name for the tasting seat.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setErrorMsg('Please enter a valid email address for confirmation.');
      return;
    }
    setErrorMsg('');
    setConfirmedRef(`TR-${Math.floor(100 + Math.random() * 899)}`);
  };

  const handleClose = () => {
    setErrorMsg('');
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
            aria-label="Reserve a tasting seat"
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
                <p className="text-xs font-semibold text-[#28664E]">{siteConfig.brand.name} Coffee Bar</p>
                <h2 className="font-editorial text-2xl font-semibold text-[#0F1D19]">
                  Reserve a Tasting Seat
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="p-2 rounded-full text-[#0F1D19]/65 hover:text-[#0F1D19] hover:bg-[#0F1D19]/8 transition-colors cursor-pointer"
                aria-label="Close reservation drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {confirmedRef ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-12 h-12 rounded-full bg-[#28664E]/15 text-[#28664E] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#28664E] tabular-nums">
                      Seat Reserved · {confirmedRef}
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#0F1D19]">
                      We look forward to hosting you, {guestName}
                    </h3>
                    <p className="text-sm text-[#0F1D19]/75 max-w-xs mx-auto leading-relaxed">
                      {partySize} reserved for {experience} at{' '}
                      <span className="font-semibold text-[#0F1D19] tabular-nums">{timeSlot}</span>.
                      Confirmation sent to {guestEmail}.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedRef(null);
                      setGuestName('');
                      setGuestEmail('');
                      handleClose();
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-xs font-medium cursor-pointer hover:bg-[#28664E] transition-colors"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form id="reserve-drawer-form" onSubmit={handleSubmit} noValidate className="space-y-5">
                  <p className="text-sm text-[#0F1D19]/75 leading-relaxed">
                    Sit counter-side at 418 Valencia Street for unhurried cold-whisked Uji flights,
                    toasted almond pours, and single-origin espresso.
                  </p>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-[#0F1D19]/75">
                      Tasting Experience
                    </label>
                    <div className="space-y-2">
                      {[
                        'Guided Uji & Espresso Flight',
                        'Courtyard Morning Table',
                        'Seasonal Honey & Tea Pairing',
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setExperience(opt)}
                          className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                            experience === opt
                              ? 'bg-[#28664E] text-[#F6F0E6] border-[#28664E]'
                              : 'bg-[#F6F0E6] text-[#0F1D19] border-[#DCD0BE] hover:border-[#C2834A]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-medium text-[#0F1D19]/75 mb-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#9E2B3E]" aria-hidden="true" />
                        <span>Party Size</span>
                      </label>
                      <select
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-sm text-[#0F1D19] focus:outline-none focus:border-[#C84358]"
                      >
                        <option>1 Guest</option>
                        <option>2 Guests</option>
                        <option>3 Guests</option>
                        <option>4 Guests</option>
                      </select>
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-medium text-[#0F1D19]/75 mb-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#28664E]" aria-hidden="true" />
                        <span>Time Window</span>
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-sm text-[#0F1D19] tabular-nums focus:outline-none focus:border-[#C84358]"
                      >
                        <option value="10:30">10:30 AM</option>
                        <option value="12:30">12:30 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:30">3:30 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Your full name"
                      aria-label="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-sm text-[#0F1D19] placeholder:text-[#0F1D19]/45 focus:outline-none focus:border-[#C84358] focus:ring-2 focus:ring-[#C84358]/15 transition-all"
                    />
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => {
                        setGuestEmail(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Email for reservation note"
                      aria-label="Email for reservation note"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-sm text-[#0F1D19] placeholder:text-[#0F1D19]/45 focus:outline-none focus:border-[#C84358] focus:ring-2 focus:ring-[#C84358]/15 transition-all"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-[#9E2B3E]">
                      {errorMsg}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Footer Action */}
            {!confirmedRef && (
              <div className="p-6 border-t border-[#DCD0BE] bg-[#F6F0E6]">
                <button
                  type="submit"
                  form="reserve-drawer-form"
                  className="w-full py-3.5 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-sm font-medium hover:bg-[#9E2B3E] transition-colors cursor-pointer"
                >
                  Confirm Tasting Seat
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
