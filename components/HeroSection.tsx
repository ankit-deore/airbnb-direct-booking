import Image from "next/image";
import { Star } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative w-full">
      {/* High-res cover photo gallery */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-b-3xl">
        <Image
          src="/hero.jpg"
          alt="Villa Sereno exterior view"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient overlay for text readability if needed */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      {/* Property Details */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-foreground)]">
            Villa Sereno • Beachfront Sanctuary
          </h1>
        </div>

        <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-4">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span>4.98</span>
          <span className="text-slate-400">•</span>
          <span className="underline decoration-slate-300">48 Reviews</span>
          <span className="text-slate-400">•</span>
          <span>Superhost</span>
        </div>

        {/* Trust Tagline */}
        <div className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-[var(--color-brand-emerald)] ring-1 ring-inset ring-emerald-600/20">
          Direct Guest Portal • Zero Platform Fees • Secure Booking
        </div>
      </div>
    </section>
  );
}
