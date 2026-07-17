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
import MandiPrices from "./pages/MandiPrices";
import FarmingCalendar from "./pages/FarmingCalendar";
import AIAssistant from "./pages/AIAssistant";
import GovernmentSchemes from "./pages/GovernmentSchemes";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";
import AnimalHusbandry from "./pages/AnimalHusbandry";
import DDKisan from "./pages/DDKisan";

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
              <Route path="/mandi-prices" element={<MandiPrices />} />
              <Route path="/farming-calendar" element={<FarmingCalendar />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/government-schemes" element={<GovernmentSchemes />} />
              <Route path="/animal-husbandry" element={<AnimalHusbandry />} />
              <Route path="/dd-kisan" element={<DDKisan />} />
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
