import { HeroSection } from "@/components/HeroSection";
import { BookingCalculator } from "@/components/BookingCalculator";
import { TrustHighlights } from "@/components/TrustHighlights";

export default function Home() {
  return (
    <main className="container-center bg-white shadow-xl min-h-screen pb-12">
      <HeroSection />
      <BookingCalculator />
      <TrustHighlights />
      
      <footer className="px-4 py-8 text-center text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Villa Sereno. All rights reserved.</p>
        <div className="mt-2 flex items-center justify-center gap-4">
          <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
        </div>
      </footer>
    </main>
  );
}
