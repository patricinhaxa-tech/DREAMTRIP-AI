import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-24">
      <div className="mx-auto max-w-[920px] px-6 lg:px-8">
        <p className="text-[12px] font-semibold tracking-[0.12em] text-[#B9975B]">
          ABOUT DREAMTRIP AI
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3rem)] font-bold tracking-[-0.025em] text-[#142B45]">
          Making the world easier to explore, one trip at a time.
        </h1>

        <div className="mt-10 space-y-6 text-[16.5px] leading-[1.78] text-[#142B45]/85">
          <p>
            Planning a memorable international trip shouldn&apos;t mean wrestling with thirty browser tabs, fragmented spreadsheets, and outdated blog checklists. DREAMTRIP AI brings clarity and calm back to travel planning.
          </p>
          <p>
            We combine intelligent itinerary structuring with an editorial eye for pacing, neighborhoods, and authentic local experiences. Every trip plan groups activities sensibly by district, respects your target budget in your chosen currency, and stays completely transparent about what is a planning estimate versus a live booking.
          </p>
          <p>
            Whether you are charting a quiet solo week in Kyoto, a sunlit Aegean escape, or a family trip across Europe, DREAMTRIP AI gives you a clear starting blueprint you can refine, save, and carry as a clean PDF anywhere.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-card">
            <h2 className="font-display text-[18px] font-bold text-[#142B45]">Editorial calm</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">
              Clean typography, realistic pacing, and no noisy pop-ups or artificial urgency timers.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-card">
            <h2 className="font-display text-[18px] font-bold text-[#142B45]">Honest estimates</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">
              Zero fabricated flight availability or fake hotel prices—transparent planning guides only.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-card">
            <h2 className="font-display text-[18px] font-bold text-[#142B45]">Built to grow</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">
              Architected cleanly for cloud accounts, live FX rates, maps, and trusted travel partners.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <Link
            to="/planner"
            className="inline-flex items-center gap-2 rounded-full bg-[#0E1B2C] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#192D48] transition-colors"
          >
            <span>Plan your next trip</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
