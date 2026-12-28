import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-[#0E1B2C] text-[#F4EFE7] no-print">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block">
              <span className="block font-display text-[26px] font-semibold leading-none tracking-[0.22em] text-[#F4EFE7]">
                DREAMTRIP AI
              </span>
              <span className="mt-1.5 block text-[9px] font-medium uppercase tracking-[0.34em] text-[#B9975B]">
                Private Travel Concierge
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-[#F4EFE7]/72">
              Hidden stays, seamless itineraries, and quiet coastal recommendations — shaped by intelligent planning and refined for your rhythm.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE7]/20 text-[#F4EFE7]/75 transition-colors hover:border-[#B9975B] hover:text-[#F4EFE7]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE7]/20 text-[#F4EFE7]/75 transition-colors hover:border-[#B9975B] hover:text-[#F4EFE7]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.638 7.868 6.36 9.318-.088-.791-.167-2.006.035-2.869.182-.78 1.172-4.967 1.172-4.967s-.299-.599-.299-1.484c0-1.39.806-2.428 1.809-2.428.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.48 1.806 1.776 0 3.142-1.873 3.142-4.576 0-2.392-1.719-4.065-4.173-4.065-2.843 0-4.512 2.132-4.512 4.336 0 .859.331 1.78.744 2.281a.3.3 0 0 1 .069.288c-.075.313-.245.995-.278 1.134-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
                </svg>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE7]/20 text-[#F4EFE7]/75 transition-colors hover:border-[#B9975B] hover:text-[#F4EFE7]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9975B]">
                Discover
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-[#F4EFE7]/75">
                <li><Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
                <li><Link to="/journeys" className="hover:text-white transition-colors">Journeys</Link></li>
                <li><Link to="/guides" className="hover:text-white transition-colors">Travel Guides</Link></li>
                <li><Link to="/planner" className="hover:text-white transition-colors">Plan My Trip</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9975B]">
                House
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-[#F4EFE7]/75">
                <li><Link to="/membership" className="hover:text-white transition-colors">Membership</Link></li>
                <li><Link to="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9975B]">
                Policies
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-[#F4EFE7]/75">
                <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link to="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#F4EFE7]/12 pt-8 text-[12.5px] text-[#F4EFE7]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 DreamTrip AI. All rights reserved.</p>
          <p>Curated planning estimates only — confirm live availability and rates before booking.</p>
        </div>
      </div>
    </footer>
  );
}
