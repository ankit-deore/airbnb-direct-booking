import { ShieldCheck, LockKeyhole, BadgeCheck } from "lucide-react";

export function TrustHighlights() {
  return (
    <section className="px-4 py-8 bg-white my-6 border-y border-slate-100">
      <h2 className="text-lg font-bold mb-6 text-slate-900">Why Book Direct?</h2>
      
      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[var(--color-brand-emerald)]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Zero Hidden Fees</h3>
            <p className="text-sm text-slate-600 mt-1">
              Save up to 15% vs third-party OTAs by avoiding their platform service fees.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <LockKeyhole className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Data Privacy First</h3>
            <p className="text-sm text-slate-600 mt-1">
              Your information is securely encrypted and never sold or used for marketing.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <BadgeCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Verified Host Guarantee</h3>
            <p className="text-sm text-slate-600 mt-1">
              Direct communication with your host for a seamless and personalized experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
