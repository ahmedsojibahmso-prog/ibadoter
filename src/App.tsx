import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import PWAInstallBanner from "@/components/PWAInstallBanner";
import ScrollToTop from "@/components/ScrollToTop";
import HomePage from "./pages/HomePage";
import QuranPage from "./pages/QuranPage";
import DuaPage from "./pages/DuaPage";
import IslamicInfoPage from "./pages/IslamicInfoPage";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppProvider>
      <TooltipProvider>
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quran" element={<QuranPage />} />
            <Route path="/quran/:surahNumber" element={<QuranPage />} />
            <Route path="/dua" element={<DuaPage />} />
            <Route path="/info" element={<IslamicInfoPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <PWAInstallBanner />
        </BrowserRouter>
      </TooltipProvider>
    </AppProvider>
  </QueryClientProvider>
);

export default App;
