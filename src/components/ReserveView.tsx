import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Users, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandWordmark } from './BrandWordmark';

interface ReserveViewProps {
  onBackHome: () => void;
}

interface DayOption {
  iso: string;
  weekday: string;
  dayNum: string;
  monthLabel: string;
  fullLabel: string;
}

function buildUpcomingDays(count: number): DayOption[] {
  const days: DayOption[] = [];
  const base = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    days.push({
      iso: d.toISOString().slice(0, 10),
      weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.toLocaleDateString('en-US', { day: '2-digit' }),
      monthLabel: d.toLocaleDateString('en-US', { month: 'short' }),
      fullLabel: d.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }),
    });
  }
  return days;
}

export const ReserveView: React.FC<ReserveViewProps> = ({ onBackHome }) => {
  const upcomingDays = useMemo(() => buildUpcomingDays(14), []);

  const [selectedLocationId, setSelectedLocationId] = useState(siteConfig.locations[0].id);
  const [selectedDateIso, setSelectedDateIso] = useState(upcomingDays[1]?.iso ?? upcomingDays[0].iso);
  const [partySize, setPartySize] = useState(2);
  const [selectedSlot, setSelectedSlot] = useState(siteConfig.reservationSlots[2]);
  const [seatingZone, setSeatingZone] = useState(siteConfig.locations[0].seatingZones[0]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedPass, setConfirmedPass] = useState<{
    code: string;
    locationName: string;
    address: string;
    dateLabel: string;
    time: string;
    guests: number;
    zone: string;
    guestName: string;
    email: string;
  } | null>(null);

  const selectedLocation =
    siteConfig.locations.find((loc) => loc.id === selectedLocationId) ?? siteConfig.locations[0];

  const selectedDay =
    upcomingDays.find((d) => d.iso === selectedDateIso) ?? upcomingDays[0];

  const handleSelectLocation = (locId: string) => {
    setSelectedLocationId(locId);
    const nextLoc = siteConfig.locations.find((l) => l.id === locId);
    if (nextLoc) {
      setSeatingZone(nextLoc.seatingZones[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setErrorMsg('Please enter your name for the reservation pass.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setConfirmedPass({
      code: `TR-${Math.floor(100 + Math.random() * 899)}`,
      locationName: selectedLocation.name,
      address: selectedLocation.address,
      dateLabel: selectedDay.fullLabel,
      time: selectedSlot,
      guests: partySize,
      zone: seatingZone,
      guestName: guestName.trim(),
      email: guestEmail.trim(),
    });
  };

  return (
    <section className="pt-28 pb-24 sm:pt-36 sm:pb-32 bg-[#F6F0E6] min-h-screen">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="space-y-3 mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold tracking-wide text-[#28664E]">
            Coffee House &amp; Tasting Bar Reservations
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1D19]">
            Reserve Your Seat at {siteConfig.brand.name}
          </h1>
          <p className="text-sm sm:text-base text-[#0F1D19]/74 max-w-xl leading-relaxed">
            Book counter-side espresso flights, sunlit courtyard tables, or quiet window seats
            across our San Francisco coffee houses.
          </p>
        </motion.div>

        {confirmedPass ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            className="max-w-2xl mx-auto rounded-[32px] bg-[#FCF9F3] border border-[#DCD0BE] overflow-hidden shadow-[0_32px_72px_-24px_rgba(15,29,25,0.2)]"
          >
            {/* Digital Pass Header */}
            <div className="bg-[#0F1D19] text-[#F6F0E6] px-7 sm:px-9 py-6 flex items-center justify-between">
              <BrandWordmark size="md" tone="light" />
              <div className="text-right">
                <p className="text-[11px] text-[#E4B384] font-semibold tracking-wide">
                  Digital Reservation Pass
                </p>
                <p className="font-editorial text-2xl font-semibold tabular-nums">
                  {confirmedPass.code}
                </p>
              </div>
            </div>

            <div className="p-7 sm:p-9 space-y-6">
              <div className="flex items-center gap-2.5 text-[#28664E]">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <p className="text-sm font-semibold">
                  Confirmed for {confirmedPass.guestName} · Pass sent to {confirmedPass.email}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#EDE2D0] border border-[#DCD0BE]">
                <div>
                  <p className="text-xs text-[#0F1D19]/60">Location</p>
                  <p className="text-sm font-semibold text-[#0F1D19] mt-0.5">
                    {confirmedPass.locationName}
                  </p>
                  <p className="text-xs text-[#0F1D19]/65">{confirmedPass.address}</p>
                </div>
                <div>
                  <p className="text-xs text-[#0F1D19]/60">Date &amp; Time</p>
                  <p className="text-sm font-semibold text-[#0F1D19] mt-0.5">
                    {confirmedPass.dateLabel}
                  </p>
                  <p className="text-xs text-[#28664E] font-semibold tabular-nums">
                    {confirmedPass.time}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#0F1D19]/60">Party Size</p>
                  <p className="text-sm font-semibold text-[#0F1D19] tabular-nums mt-0.5">
                    {confirmedPass.guests} {confirmedPass.guests === 1 ? 'Guest' : 'Guests'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#0F1D19]/60">Seating Zone</p>
                  <p className="text-sm font-semibold text-[#0F1D19] mt-0.5">
                    {confirmedPass.zone}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setConfirmedPass(null);
                    setGuestName('');
                    setGuestEmail('');
                    setNotes('');
                  }}
                  className="px-6 py-3 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-sm font-medium hover:bg-[#28664E] transition-colors cursor-pointer"
                >
                  Book Another Table
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={onBackHome}
                  className="px-6 py-3 rounded-full bg-[#EDE2D0] border border-[#DCD0BE] text-sm font-medium text-[#0F1D19] hover:border-[#28664E] transition-colors cursor-pointer"
                >
                  Return Home
                </motion.button>
              </div>
            </div>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[32px] bg-[#FCF9F3] border border-[#DCD0BE] p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(15,29,25,0.12)] space-y-9"
          >
            {/* Step 1: Location Selector */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#28664E]">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>01. Select Café Location</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {siteConfig.locations.map((loc) => {
                  const isSelected = loc.id === selectedLocationId;
                  return (
                    <motion.button
                      key={loc.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelectLocation(loc.id)}
                      className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#28664E] text-[#F6F0E6] border-[#28664E] shadow-[0_10px_24px_-8px_rgba(40,102,78,0.42)]'
                          : 'bg-[#F6F0E6] text-[#0F1D19] border-[#DCD0BE] hover:border-[#C2834A]'
                      }`}
                    >
                      <p
                        className={`text-xs font-medium mb-1 ${
                          isSelected ? 'text-[#E4B384]' : 'text-[#965D2D]'
                        }`}
                      >
                        {loc.neighborhood}
                      </p>
                      <p className="font-editorial text-xl font-semibold">{loc.name}</p>
                      <p
                        className={`text-xs mt-1.5 ${
                          isSelected ? 'text-[#F6F0E6]/80' : 'text-[#0F1D19]/65'
                        }`}
                      >
                        {loc.address} · {loc.seatingNote}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Interactive Calendar Date Picker */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <label className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#28664E]">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>02. Choose Date</span>
                </label>
                <span className="text-xs font-medium text-[#0F1D19]/65">
                  {selectedDay.fullLabel}
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
                {upcomingDays.map((day) => {
                  const isSelected = day.iso === selectedDateIso;
                  return (
                    <motion.button
                      key={day.iso}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedDateIso(day.iso)}
                      className={`py-3 px-2 rounded-2xl border text-center transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#28664E] text-[#F6F0E6] border-[#28664E]'
                          : 'bg-[#F6F0E6] text-[#0F1D19] border-[#DCD0BE] hover:border-[#28664E]'
                      }`}
                    >
                      <p
                        className={`text-[11px] font-medium ${
                          isSelected ? 'text-[#F6F0E6]/85' : 'text-[#0F1D19]/58'
                        }`}
                      >
                        {day.weekday}
                      </p>
                      <p className="font-editorial text-xl font-semibold tabular-nums leading-tight mt-0.5">
                        {day.dayNum}
                      </p>
                      <p
                        className={`text-[10px] ${
                          isSelected ? 'text-[#F6F0E6]/80' : 'text-[#0F1D19]/52'
                        }`}
                      >
                        {day.monthLabel}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Party Size, Seating Zone & Time Slot */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#28664E]">
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>03. Party Size &amp; Seating</span>
                </label>

                <div className="grid grid-cols-6 gap-2">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <motion.button
                      key={num}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setPartySize(num)}
                      className={`py-2.5 rounded-xl border text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        partySize === num
                          ? 'bg-[#0F1D19] text-[#F6F0E6] border-[#0F1D19]'
                          : 'bg-[#F6F0E6] text-[#0F1D19] border-[#DCD0BE] hover:border-[#28664E]'
                      }`}
                    >
                      {num}
                    </motion.button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedLocation.seatingZones.map((zone) => (
                    <motion.button
                      key={zone}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSeatingZone(zone)}
                      className={`px-4 py-2 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                        seatingZone === zone
                          ? 'bg-[#9E2B3E] text-[#F6F0E6] border-[#9E2B3E] shadow-[0_6px_16px_-4px_rgba(158,43,62,0.38)]'
                          : 'bg-[#F6F0E6] text-[#0F1D19]/80 border-[#DCD0BE] hover:border-[#C84358] hover:text-[#9E2B3E]'
                      }`}
                    >
                      {zone}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#28664E]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>04. Available Times</span>
                </label>

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {siteConfig.reservationSlots.map((slot) => (
                    <motion.button
                      key={slot}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2.5 px-2 rounded-xl border text-xs sm:text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        selectedSlot === slot
                          ? 'bg-[#0F1D19] text-[#F6F0E6] border-[#0F1D19]'
                          : 'bg-[#F6F0E6] text-[#0F1D19] border-[#DCD0BE] hover:border-[#28664E]'
                      }`}
                    >
                      {slot}
                    </motion.button>
                  ))}
                </div>

                <p className="text-xs text-[#0F1D19]/62">
                  Selected: {selectedLocation.name} · {seatingZone} · {selectedSlot}
                </p>
              </div>
            </div>

            {/* Step 4: Guest Details */}
            <div className="space-y-4 pt-2">
              <p className="text-xs font-semibold tracking-wide text-[#28664E]">
                05. Guest Details
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Full name"
                  aria-label="Full name"
                  className="w-full px-4 py-3 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-sm text-[#0F1D19] placeholder:text-[#0F1D19]/45 focus:outline-none focus:border-[#C84358] focus:ring-2 focus:ring-[#C84358]/15 transition-all"
                />
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => {
                    setGuestEmail(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Email address for digital pass"
                  aria-label="Email address"
                  className="w-full px-4 py-3 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-sm text-[#0F1D19] placeholder:text-[#0F1D19]/45 focus:outline-none focus:border-[#C84358] focus:ring-2 focus:ring-[#C84358]/15 transition-all"
                />
              </div>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional dietary notes or tasting flight preference"
                aria-label="Optional notes"
                className="w-full px-4 py-3 rounded-xl bg-[#F6F0E6] border border-[#DCD0BE] text-sm text-[#0F1D19] placeholder:text-[#0F1D19]/45 focus:outline-none focus:border-[#28664E] focus:ring-2 focus:ring-[#28664E]/15 transition-all"
              />

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#9E2B3E]">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#0F1D19]/65">
                  Instant confirmation · No deposit required for bar tastings
                </p>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3.5 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-sm font-medium hover:bg-[#28664E] transition-colors cursor-pointer"
                >
                  Confirm Digital Pass
                </motion.button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
