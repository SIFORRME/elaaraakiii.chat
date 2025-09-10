
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SettingsProvider } from "@/contexts/SettingsContext";
import SplashScreen from "./pages/SplashScreen";
import CampusSelection from "./pages/CampusSelection";
import ChatHub from "./pages/ChatHub";
import ChatRoom from "./pages/ChatRoom";
import SecretGarden from "./pages/SecretGarden";
import GuessGame from "./pages/GuessGame";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ConditionsUtilisation from "./pages/ConditionsUtilisation";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <SettingsProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/campus" element={<CampusSelection />} />
            <Route path="/hub" element={<ChatHub />} />
            <Route path="/chat/:roomId" element={<ChatRoom />} />
            <Route path="/secret-garden" element={<SecretGarden />} />
            <Route path="/guess-game" element={<GuessGame />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/conditions" element={<ConditionsUtilisation />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </SettingsProvider>
  </QueryClientProvider>
);

export default App;
