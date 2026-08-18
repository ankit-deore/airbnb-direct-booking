"use client";

import { useState, useEffect } from "react";
import { format, differenceInDays, addDays, isWithinInterval, parseISO } from "date-fns";
import { Calendar as CalendarIcon, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { SecureReservationModal } from "./SecureReservationModal";
import { motion, AnimatePresence } from "framer-motion";

const NIGHTLY_RATE = 280;
const CLEANING_FEE = 150;
const OTA_FEE_PERCENTAGE = 0.15;

// Simulated blocked dates (e.g., Aug 22–25, 2026)
const BLOCKED_DATES = [
  { start: new Date("2026-08-22"), end: new Date("2026-08-25") }
];

export function BookingCalculator() {
  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");
  const [nights, setNights] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (checkIn && checkOut) {
      const start = parseISO(checkIn);
      const end = parseISO(checkOut);
      const diff = differenceInDays(end, start);
      setNights(diff > 0 ? diff : 0);
    } else {
      setNights(0);
    }
  }, [checkIn, checkOut]);

  // Pricing calculations
  const basePrice = nights * NIGHTLY_RATE;
  const directTotal = basePrice > 0 ? basePrice + CLEANING_FEE : 0;
  
  const otaServiceFee = Math.round((basePrice + CLEANING_FEE) * OTA_FEE_PERCENTAGE);
  const otaTotal = basePrice > 0 ? basePrice + CLEANING_FEE + otaServiceFee : 0;
  
  const savings = otaTotal - directTotal;

  const handleReserveClick = () => {
    if (nights > 0) {
      setIsModalOpen(true);
    }
  };

  return (
    <section className="px-4 py-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Select Dates</h2>
        
        {/* Date Inputs */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="relative">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Check-in</label>
            <div className="relative">
              <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="date" 
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={format(new Date(), "yyyy-MM-dd")}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-emerald)] focus:border-transparent transition-all"
              />
            </div>
          </div>
          <div className="relative">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Check-out</label>
            <div className="relative">
              <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="date" 
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn ? format(addDays(parseISO(checkIn), 1), "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd")}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-emerald)] focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {/* Pricing Comparison */}
        <AnimatePresence>
          {nights > 0 && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-slate-50 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center mb-3 pb-3 border-b border-slate-200">
                  <span className="text-slate-600">${NIGHTLY_RATE} x {nights} nights</span>
                  <span className="font-medium">${basePrice}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-slate-600">Cleaning fee</span>
                  <span className="font-medium">${CLEANING_FEE}</span>
                </div>

                {/* Comparison Grid */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  {/* OTA Pricing */}
                  <div className="bg-white p-3 rounded-lg border border-slate-200 opacity-60 relative overflow-hidden">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Airbnb / VRBO</div>
                    <div className="flex justify-between items-center text-sm mb-1">
                      <span>Subtotal</span>
                      <span>${basePrice + CLEANING_FEE}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-red-500 mb-2 pb-2 border-b border-slate-100">
                      <span>Service Fee (15%)</span>
                      <span>+${otaServiceFee}</span>
                    </div>
                    <div className="flex justify-between items-center font-bold text-slate-900">
                      <span>Total</span>
                      <span>${otaTotal}</span>
                    </div>
                  </div>

                  {/* Direct Pricing */}
                  <div className="bg-[var(--color-brand-emerald)]/10 p-3 rounded-lg border border-[var(--color-brand-emerald)]/30 relative">
                    <div className="text-xs font-bold text-[var(--color-brand-emerald)] uppercase tracking-wider mb-1">Direct Booking</div>
                    <div className="flex justify-between items-center text-sm mb-1">
                      <span>Subtotal</span>
                      <span>${basePrice + CLEANING_FEE}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-[var(--color-brand-emerald)] mb-2 pb-2 border-b border-[var(--color-brand-emerald)]/20">
                      <span>Service Fee</span>
                      <span>$0</span>
                    </div>
                    <div className="flex justify-between items-center font-bold text-[var(--color-brand-emerald)]">
                      <span>Total</span>
                      <span>${directTotal}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Savings Badge */}
              <div className="flex items-center justify-center gap-2 mb-6 bg-emerald-500 text-white py-2 px-4 rounded-full text-sm font-bold shadow-sm">
                <Info className="w-4 h-4" />
                You save ${savings} by booking directly!
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={handleReserveClick}
          disabled={nights === 0}
          className={cn(
            "w-full py-3.5 rounded-xl font-bold text-lg transition-all duration-300",
            nights > 0 
              ? "bg-[var(--color-brand-emerald)] text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-700 active:scale-[0.98]" 
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          )}
        >
          {nights > 0 ? "Reserve Direct" : "Select dates to check prices"}
        </button>
      </div>

      <SecureReservationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        checkIn={checkIn}
        checkOut={checkOut}
        total={directTotal}
      />
    </section>
  );
}
