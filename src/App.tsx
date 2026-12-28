import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import type { AuthUser, Itinerary } from "@/src/types/travel";
import { getCurrentUser, signOut } from "@/src/services/authService";
import {
  deleteItinerary,
  listSavedItineraries,
} from "@/src/services/tripStorageService";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import { AuthModal } from "@/src/components/AuthModal";
import { ScrollToTop } from "@/src/components/ScrollToTop";
import { HomePage } from "@/src/pages/HomePage";
import { DestinationsPage } from "@/src/pages/DestinationsPage";
import { DestinationDetailPage } from "@/src/pages/DestinationDetailPage";
import { PlannerPage } from "@/src/pages/PlannerPage";
import { ItineraryPage } from "@/src/pages/ItineraryPage";
import { GuidesPage } from "@/src/pages/GuidesPage";
import { GuideDetailPage } from "@/src/pages/GuideDetailPage";
import { HowItWorksPage } from "@/src/pages/HowItWorksPage";
import { SavedTripsPage } from "@/src/pages/SavedTripsPage";
import { MembershipPage } from "@/src/pages/MembershipPage";
import { AboutPage } from "@/src/pages/AboutPage";
import { ContactPage } from "@/src/pages/ContactPage";
import { LegalPage } from "@/src/pages/LegalPage";

function AppShell() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const [user, setUser] = useState<AuthUser | null>(() => getCurrentUser());
  const [savedTrips, setSavedTrips] = useState<Itinerary[]>(() => listSavedItineraries());
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");

  const syncState = useCallback(() => {
    setUser(getCurrentUser());
    setSavedTrips(listSavedItineraries());
  }, []);

  useEffect(() => {
    window.addEventListener("dreamtrip-auth-changed", syncState);
    window.addEventListener("dreamtrip-trips-changed", syncState);
    return () => {
      window.removeEventListener("dreamtrip-auth-changed", syncState);
      window.removeEventListener("dreamtrip-trips-changed", syncState);
    };
  }, [syncState]);

  const handleOpenAuth = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleSignOut = () => {
    signOut();
    syncState();
  };

  const handleDeleteTrip = (id: string) => {
    deleteItinerary(id);
    setSavedTrips(listSavedItineraries());
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#E8E5DF] text-[#16202C]">
      {!isHome && (
        <Navbar
          user={user}
          savedCount={savedTrips.length}
          onOpenAuth={handleOpenAuth}
          onSignOut={handleSignOut}
        />
      )}

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                user={user}
                savedCount={savedTrips.length}
                onOpenAuth={handleOpenAuth}
                onSignOut={handleSignOut}
              />
            }
          />
          <Route path="/explore" element={<DestinationsPage mode="explore" />} />
          <Route path="/destinations" element={<DestinationsPage mode="destinations" />} />
          <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
          <Route path="/journeys" element={<SavedTripsPage trips={savedTrips} onDelete={handleDeleteTrip} />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/planner" element={<PlannerPage savedTrips={savedTrips} />} />
          <Route path="/itineraries/:id" element={<ItineraryPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:slug" element={<GuideDetailPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route
            path="/trips"
            element={<SavedTripsPage trips={savedTrips} onDelete={handleDeleteTrip} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage doc="privacy" />} />
          <Route path="/terms" element={<LegalPage doc="terms" />} />
          <Route path="/cookies" element={<LegalPage doc="cookies" />} />
          <Route
            path="*"
            element={
              <HomePage
                user={user}
                savedCount={savedTrips.length}
                onOpenAuth={handleOpenAuth}
                onSignOut={handleSignOut}
              />
            }
          />
        </Routes>
      </main>

      {!isHome && <Footer />}

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => syncState()}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
}
