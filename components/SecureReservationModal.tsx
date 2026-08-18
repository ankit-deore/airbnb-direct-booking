"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, CheckCircle2, ShieldAlert } from "lucide-react";
import { sanitizeInput, isValidEmail, isValidPhone, cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  checkIn: string;
  checkOut: string;
  total: number;
}

export function SecureReservationModal({ isOpen, onClose, checkIn, checkOut, total }: ModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
      if (checked) setErrors(prev => ({ ...prev, [name]: "" }));
    } else {
      // Basic sanitization on input
      const cleanValue = sanitizeInput(value);
      setFormData(prev => ({ ...prev, [name]: cleanValue }));
      if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!isValidEmail(formData.email)) newErrors.email = "Valid email is required";
    if (!isValidPhone(formData.phone)) newErrors.phone = "Valid phone is required";
    if (!formData.consent) newErrors.consent = "You must agree to the privacy policy";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setStatus("submitting");
    
    // Simulate secure API call without logging or URL params
    setTimeout(() => {
      setStatus("success");
    }, 2000);
  };

  const resetAndClose = () => {
    setTimeout(() => {
      setStatus("idle");
      setFormData({ name: "", email: "", phone: "", notes: "", consent: false });
      setErrors({});
    }, 500); // Wait for modal animation
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 z-50 flex flex-col bg-white rounded-t-3xl shadow-2xl max-h-[90vh] sm:max-w-md sm:mx-auto sm:top-1/2 sm:-translate-y-1/2 sm:bottom-auto sm:rounded-2xl sm:h-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">Secure Reservation</h2>
              <button onClick={resetAndClose} className="p-2 -mr-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto px-6 py-6 flex-1">
              {status === "success" ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="flex flex-col items-center text-center py-8"
                >
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Request Encrypted & Sent!</h3>
                  <p className="text-slate-600">
                    Host Sarah will deliver your direct booking invoice via verified email shortly.
                  </p>
                  <button 
                    onClick={resetAndClose}
                    className="mt-8 w-full py-3.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Summary Box */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 flex justify-between items-center">
                    <div>
                      <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Stay Details</div>
                      <div className="text-sm font-medium text-slate-900">{checkIn} to {checkOut}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Total</div>
                      <div className="text-lg font-bold text-[var(--color-brand-emerald)]">${total}</div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                    <input 
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:border-transparent transition-all",
                        errors.name ? "border-red-300 focus:ring-red-500" : "border-slate-200 focus:ring-slate-900"
                      )}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1.5">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                      <input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:border-transparent transition-all",
                          errors.email ? "border-red-300 focus:ring-red-500" : "border-slate-200 focus:ring-slate-900"
                        )}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number</label>
                      <input 
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:border-transparent transition-all",
                          errors.phone ? "border-red-300 focus:ring-red-500" : "border-slate-200 focus:ring-slate-900"
                        )}
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1.5">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Arrival Notes / Special Requests</label>
                    <textarea 
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Any allergies, early check-in requests, etc."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  {/* GDPR/CCPA Consent */}
                  <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        name="consent"
                        checked={formData.consent}
                        onChange={handleChange}
                        className="mt-1 w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                      />
                      <span className="text-xs text-slate-600 leading-relaxed">
                        I agree to allow the host to process my booking details in accordance with the Privacy Policy.
                      </span>
                    </label>
                    {errors.consent && <p className="text-xs text-red-500 mt-2 ml-7">{errors.consent}</p>}
                  </div>

                  <button 
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full mt-6 py-4 rounded-xl font-bold text-white bg-slate-900 shadow-lg hover:bg-slate-800 active:scale-[0.98] transition-all duration-300 flex justify-center items-center gap-2"
                  >
                    {status === "submitting" ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      "Submit Secure Request"
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl sm:rounded-b-2xl">
              <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span>🔒 256-Bit SSL Encrypted & Private. We never sell or share your personal information.</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
