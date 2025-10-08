import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Gallery from "./pages/Gallery";
import SuccessStoriesPage from "./pages/SuccessStoriesPage";
import AboutUs from "./pages/AboutUs";
import Trustee from "./pages/Trustee";
import Feedback from "./pages/Feedback";
import FAQsPage from "./pages/FAQsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/success-stories" element={<SuccessStoriesPage />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/trustee" element={<Trustee />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/faqs" element={<FAQsPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
