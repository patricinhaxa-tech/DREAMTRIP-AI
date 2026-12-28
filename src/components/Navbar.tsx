import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, LogOut, Bookmark } from "lucide-react";
import type { AuthUser } from "@/src/types/travel";

interface NavbarProps {
  user: AuthUser | null;
  savedCount: number;
  onOpenAuth: (mode: "login" | "signup") => void;
  onSignOut: () => void;
}

const LEFT_LINKS = [
  { label: "Destinations", to: "/destinations" },
  { label: "Journeys", to: "/journeys" },
  { label: "How It Works", to: "/how-it-works" },
];

const RIGHT_LINKS = [
  { label: "Membership", to: "/membership" },
  { label: "About", to: "/about" },
];

export function Navbar({ user, savedCount, onOpenAuth, onSignOut }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const linkClass = (active: boolean) =>
    `relative py-1 text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
      active
        ? "text-[#0E1B2C] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1px] after:bg-[#B9975B]"
        : "text-[#253140]/85 hover:text-[#0E1B2C]"
    }`;

  return (
    <header
      className={
        isHome
          ? "relative z-40 w-full border-b border-white/30 bg-gradient-to-b from-[#ECEAE5]/72 via-[#ECEAE5]/48 to-transparent backdrop-blur-[6px] no-print"
          : "sticky top-0 z-40 w-full border-b border-[#DDD4C6]/80 bg-[#F4EFE7]/92 backdrop-blur-md no-print"
      }
    >
      <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Left Navigation Zone */}
        <nav
          className="hidden lg:flex flex-1 items-center gap-7"
          aria-label="Primary navigation"
        >
          {LEFT_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => linkClass(isActive)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Center Brand Wordmark */}
        <Link
          to="/"
          className="flex flex-col items-center justify-center text-center whitespace-nowrap shrink-0 lg:px-4"
          aria-label="DREAMTRIP AI Home"
        >
          <span className="font-display text-[22px] sm:text-[25px] font-semibold leading-none tracking-[0.22em] text-[#0E1B2C]">
            DREAMTRIP AI
          </span>
          <span className="mt-1 text-[8.5px] font-medium uppercase tracking-[0.34em] text-[#5C636C]">
            Private Travel
          </span>
        </Link>

        {/* Right Navigation & Primary Action Zone */}
        <div className="hidden lg:flex flex-1 items-center justify-end gap-6">
          {RIGHT_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => linkClass(isActive)}
            >
              {item.label}
            </NavLink>
          ))}

          {user ? (
            <div className="flex items-center gap-4">
              <Link
                to="/trips"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#16202C] hover:text-[#B9975B] transition-colors whitespace-nowrap shrink-0"
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>Trips{savedCount > 0 ? ` (${savedCount})` : ""}</span>
              </Link>
              <button
                type="button"
                onClick={onSignOut}
                title={`Signed in as ${user.email}`}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5C636C] hover:text-[#0E1B2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="max-w-[90px] truncate">{user.name.split(" ")[0]}</span>
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className="text-[13px] font-medium text-[#16202C]/85 hover:text-[#0E1B2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Log in
            </button>
          )}

          <Link
            to="/planner"
            className="rounded-full bg-[#0E1B2C] px-5 py-2.5 text-[13px] font-medium tracking-[0.01em] text-[#F7F3EC] shadow-sm transition-all duration-150 hover:bg-[#192D48] whitespace-nowrap shrink-0"
          >
            Plan My Trip
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#0E1B2C] backdrop-blur-sm cursor-pointer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <div className="absolute inset-x-3 top-[78px] z-50 rounded-[22px] border border-[#DDD4C6] bg-[#F7F3EC] p-5 shadow-float lg:hidden animate-fade-up">
          <nav className="flex flex-col divide-y divide-[#DDD4C6]/60" aria-label="Mobile navigation">
            {[...LEFT_LINKS, ...RIGHT_LINKS, { label: "Travel Guides", to: "/guides" }].map(
              (item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `py-3.5 text-[15px] font-medium transition-colors ${
                      isActive ? "text-[#0E1B2C]" : "text-[#5C636C]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <button
              type="button"
              onClick={() => navigate("/trips")}
              className="flex items-center justify-between py-3.5 text-left text-[15px] font-medium text-[#5C636C]"
            >
              <span>Saved Trips</span>
              {savedCount > 0 && (
                <span className="tabular-nums text-[13px] text-[#0E1B2C]">{savedCount}</span>
              )}
            </button>
          </nav>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {user ? (
              <button
                type="button"
                onClick={onSignOut}
                className="rounded-full border border-[#0E1B2C]/20 py-3 text-[14px] font-medium text-[#0E1B2C]"
              >
                Log out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth("login");
                }}
                className="rounded-full border border-[#0E1B2C]/20 py-3 text-[14px] font-medium text-[#0E1B2C]"
              >
                Log in
              </button>
            )}
            <Link
              to="/planner"
              className="flex items-center justify-center rounded-full bg-[#0E1B2C] py-3 text-[14px] font-medium text-[#F7F3EC]"
            >
              Plan My Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
