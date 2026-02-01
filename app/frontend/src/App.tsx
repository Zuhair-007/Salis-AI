import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CandidateOnboarding from "./pages/CandidateOnboarding";
import CandidatePlatform from "./pages/CandidatePlatform";
import HRPlatform from "./pages/HRPlatform";
import OnboardingPlatform from "./pages/OnboardingPlatform";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/onboarding-flow" element={<CandidateOnboarding />} />
          <Route path="/candidate" element={<CandidatePlatform />} />
          <Route path="/hr" element={<HRPlatform />} />
          <Route path="/onboarding" element={<OnboardingPlatform />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;