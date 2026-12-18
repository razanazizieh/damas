import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { siteConfig, type AppView } from '../config/siteConfig';
import { BrandWordmark } from './BrandWordmark';

interface VisitSpaceSectionProps {
  onOpenReserve: () => void;
}

export const VisitSpaceSection: React.FC<VisitSpaceSectionProps> = ({ onOpenReserve }) => {
  const spaceSectionRef = useRef<HTMLElement>(null);
  const [activeWindowId, setActiveWindowId] = useState<string>(siteConfig.spaceSchedule[0].id);
  const [spaceImgError, setSpaceImgError] = useState(false);
  const [spaceImgLoaded, setSpaceImgLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: spaceSectionRef,
    offset: ['start end', 'end start'],
  });
  const spaceImgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [partySize, setPartySize] = useState('2 Guests');
  const [timeSlot, setTimeSlot] = useState('14:00');
  const [formError, setFormError] = useState('');
  const [reservedRef, setReservedRef] = useState<string | null>(null);

  const activeWindow =
    siteConfig.spaceSchedule.find((item) => item.id === activeWindowId) ??
    siteConfig.spaceSchedule[0];

  const primaryLocation = siteConfig.locations[0];

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedEmail = guestEmail.trim();
    if (!trimmedName) {
      setFormError('Please enter your name for the tasting counter.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address for your confirmation.');
      return;
    }
    setFormError('');
    setReservedRef(`TR-${Math.floor(100 + Math.random() * 899)}`);
  };

  return (
    <section
      ref={spaceSectionRef}
      id="space"
      className="scroll-mt-24 py-24 sm:py-32 bg-[#F6F0E6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="rounded-[32px] bg-[#FCF9F3] border border-[#DCD0BE] overflow-hidden shadow-[0_28px_68px_-24px_rgba(15,29,25,0.14)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Architectural Café Photo with Scroll Parallax */}
            <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-full bg-[#0F1D19] overflow-hidden">
              {!spaceImgError ? (
                <>
                  {!spaceImgLoaded && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 skeleton-shimmer pointer-events-none"
                    />
                  )}
                  <motion.img
                    style={{ y: spaceImgY, scale: 1.12 }}
                    src={siteConfig.assets.space}
                    alt={`Sunlit travertine stone counter and white oak interior at ${siteConfig.brand.name}`}
                    referrerPolicy="no-referrer"
                    onLoad={() => setSpaceImgLoaded(true)}
                    onError={() => setSpaceImgError(true)}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${
                      spaceImgLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#28664E]/30 to-[#0F1D19]" />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F1D19]/92 via-[#0F1D19]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-[#F6F0E6]">
                <p className="text-xs font-medium tracking-wide text-[#E4B384] mb-2">
                  {siteConfig.brand.name} Flagship · {primaryLocation.neighborhood}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold mb-2">
                  418 Valencia Street
                </h3>
                <p className="text-sm text-[#F6F0E6]/85 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#8AD1B0] shrink-0" aria-hidden="true" />
                  <span>{primaryLocation.seatingNote}</span>
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Hours & Tasting Counter Reservation */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#28664E] mb-2">
                    Visit the Coffee House
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F1D19] [text-wrap:balance]">
                    Warm Light, Stone &amp; Morning Steam.
                  </h2>
                </div>

                {/* Interactive Hours Switcher */}
                <div className="space-y-4">
                  <div
                    role="tablist"
                    aria-label="Service windows"
                    className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#EDE2D0] border border-[#DCD0BE]"
                  >
                    {siteConfig.spaceSchedule.map((windowItem) => {
                      const isSelected = windowItem.id === activeWindowId;
                      return (
                        <motion.button
                          key={windowItem.id}
                          role="tab"
                          type="button"
                          aria-selected={isSelected}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setActiveWindowId(windowItem.id)}
                          className={`relative flex-1 min-w-[110px] px-3 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isSelected
                              ? 'text-[#F6F0E6]'
                              : 'text-[#0F1D19]/75 hover:text-[#9E2B3E]'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="space-schedule-pill"
                              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                              className="absolute inset-0 rounded-xl bg-[#28664E] shadow-sm"
                            />
                          )}
                          <span className="relative z-10">{windowItem.label}</span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <motion.div
                    key={activeWindow.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className="p-4 rounded-2xl bg-[#F6F0E6] border border-[#DCD0BE] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#0F1D19]/65">
                        {activeWindow.days}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1D19] tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-[#28664E]" aria-hidden="true" />
                        {activeWindow.hours}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#0F1D19]">{activeWindow.focus}</p>
                    <p className="text-xs text-[#28664E] font-medium">{activeWindow.note}</p>
                  </motion.div>
                </div>
              </div>

              {/* Quick Counter Reservation Form */}
              <div className="pt-2">
                {reservedRef ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-5 rounded-2xl bg-[#E5ECE7] border border-[#28664E]/35 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-[#28664E]">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <p className="text-sm font-semibold">
                        Tasting Seat Reserved · <span className="tabular-nums">{reservedRef}</span>
                      </p>
                    </div>
                    <p className="text-xs text-[#0F1D19]/75 leading-relaxed">
                      Reserved for <span className="font-medium text-[#0F1D19]">{guestName}</span>{' '}
                      ({partySize} at <span className="tabular-nums">{timeSlot}</span>). A
                      calendar note has been sent to {guestEmail}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setReservedRef(null);
                        setGuestName('');
                        setGuestEmail('');
                      }}
                      className="text-xs font-medium text-[#28664E] hover:text-[#0F1D19] transition-colors cursor-pointer pt-1"
                    >
                      Modify or book another seat
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleReserveSubmit} noValidate className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#0F1D19]">
                        Reserve a 6-Seat Espresso &amp; Matcha Bar Tasting
                      </p>
                      <button
                        type="button"
                        onClick={onOpenReserve}
                        className="text-xs font-medium text-[#9E2B3E] hover:text-[#28664E] transition-colors cursor-pointer"
                      >
                        Full calendar picker
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Your name"
                        aria-label="Guest name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-sm text-[#0F1D19] placeholder:text-[#0F1D19]/45 focus:outline-none focus:border-[#C84358] focus:ring-2 focus:ring-[#C84358]/15 transition-all"
                      />
                      <input
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="Email address"
                        aria-label="Guest email"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-sm text-[#0F1D19] placeholder:text-[#0F1D19]/45 focus:outline-none focus:border-[#C84358] focus:ring-2 focus:ring-[#C84358]/15 transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <select
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        aria-label="Party size"
                        className="px-3 py-2.5 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-xs sm:text-sm text-[#0F1D19] focus:outline-none focus:border-[#28664E]"
                      >
                        <option>1 Guest</option>
                        <option>2 Guests</option>
                        <option>3 Guests</option>
                        <option>4 Guests</option>
                      </select>

                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        aria-label="Preferred time"
                        className="px-3 py-2.5 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-xs sm:text-sm text-[#0F1D19] tabular-nums focus:outline-none focus:border-[#28664E]"
                      >
                        <option value="10:30">10:30 AM</option>
                        <option value="12:30">12:30 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:30">3:30 PM</option>
                      </select>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        className="col-span-2 sm:col-span-1 px-4 py-2.5 rounded-xl bg-[#0F1D19] text-[#F6F0E6] text-xs sm:text-sm font-medium hover:bg-[#9E2B3E] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Book Seat
                      </motion.button>
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#9E2B3E]">
                        {formError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface EditorialFooterProps {
  onSelectView: (view: AppView) => void;
  onOpenOrder: () => void;
}

export const EditorialFooter: React.FC<EditorialFooterProps> = ({
  onSelectView,
  onOpenOrder,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'joined'>('idle');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('joined');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#0F1D19] text-[#F6F0E6] pt-20 pb-12 sm:pt-24 sm:pb-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">
          {/* Editorial Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onSelectView('home')}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4B384] rounded-sm"
              aria-label={`${siteConfig.brand.name} home`}
            >
              <BrandWordmark size="lg" tone="light" />
            </button>
            <p className="text-sm text-[#F6F0E6]/74 max-w-sm leading-relaxed">
              {siteConfig.brand.description}
            </p>
          </div>

          {/* Multi-View Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium tracking-wide text-[#8AD1B0]">Explore</p>
            <ul className="space-y-2.5 text-sm text-[#F6F0E6]/80">
              {siteConfig.navigation.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectView(item.id)}
                    className="hover:text-[#E4B384] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenOrder}
                  className="hover:text-[#E4B384] transition-colors cursor-pointer"
                >
                  Order Pickup
                </button>
              </li>
            </ul>
          </div>

          {/* Hours & Seasonal Dispatch */}
          <div className="md:col-span-4 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-medium tracking-wide text-[#E4B384]">Hours &amp; Coffee Bar</p>
              {siteConfig.openingHoursSummary.map((line) => (
                <p key={line} className="text-sm text-[#F6F0E6]/85 tabular-nums">
                  {line}
                </p>
              ))}
              <p className="text-xs text-[#F6F0E6]/60 pt-1">
                418 Valencia St, San Francisco · {siteConfig.brand.email}
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} noValidate className="pt-2 space-y-2">
              <label
                htmlFor="seasonal-dispatch"
                className="block text-xs font-medium text-[#F6F0E6]/75"
              >
                Seasonal Roast &amp; Harvest Notes
              </label>
              <div className="flex gap-2">
                <input
                  id="seasonal-dispatch"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus === 'error') setNewsletterStatus('idle');
                  }}
                  placeholder="you@domain.com"
                  className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-[#182B25] border border-white/18 text-sm text-[#F6F0E6] placeholder:text-[#F6F0E6]/45 focus:outline-none focus:border-[#E4B384]"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  className="px-4 py-2 rounded-full bg-[#E4B384] text-[#0F1D19] text-xs font-semibold hover:bg-[#F6F0E6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Join
                </motion.button>
              </div>
              {newsletterStatus === 'error' && (
                <p className="text-xs text-[#EB7688]">Enter a valid email address.</p>
              )}
              {newsletterStatus === 'joined' && (
                <p className="text-xs text-[#8AD1B0]">
                  Added — we write only when fresh harvests and small-lot roasts arrive.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F0E6]/52">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name} Coffee &amp; Matcha House. All
            rights reserved.
          </p>
          <p>{siteConfig.brand.originRegion}</p>
        </div>
      </div>
    </footer>
  );
};
