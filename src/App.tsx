import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/lib/i18n";
import AppLayout from "@/components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import DiseaseDetection from "./pages/DiseaseDetection";
import WeatherPage from "./pages/WeatherPage";
import CropGuide from "./pages/CropGuide";
import SmartRecommendation from "./pages/SmartRecommendation";
import MandiPrices from "./pages/MandiPrices";
import AgricultureNews from "./pages/AgricultureNews";
import PestGuide from "./pages/PestGuide";
import FarmingCalendar from "./pages/FarmingCalendar";
import Community from "./pages/Community";
import AIAssistant from "./pages/AIAssistant";
import SoilTesting from "./pages/SoilTesting";
import GovernmentSchemes from "./pages/GovernmentSchemes";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/disease-detection" element={<DiseaseDetection />} />
              <Route path="/weather" element={<WeatherPage />} />
              <Route path="/crop-guide" element={<CropGuide />} />
              <Route path="/smart-recommendation" element={<SmartRecommendation />} />
              <Route path="/mandi-prices" element={<MandiPrices />} />
              <Route path="/agriculture-news" element={<AgricultureNews />} />
              <Route path="/pest-guide" element={<PestGuide />} />
              <Route path="/farming-calendar" element={<FarmingCalendar />} />
              <Route path="/community" element={<Community />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/soil-testing" element={<SoilTesting />} />
              <Route path="/government-schemes" element={<GovernmentSchemes />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </TooltipProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
