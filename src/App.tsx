import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import DemoEntry from "./pages/DemoEntry";
import NotFound from "./pages/NotFound";
import Demo from "./pages/Demo";
import Reset from "./pages/Reset";
import { EmailPopup } from "./components/EmailPopup";
import ScrollToTop from "./components/ScrollToTop";
import { OnboardingProvider, OnboardingModal } from "./components/onboarding";
import { ShopifyProvider } from "./contexts/ShopifyContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <OnboardingProvider>
        <ShopifyProvider>
          <Toaster />
          <Sonner />
          <EmailPopup />
          <OnboardingModal />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:handle" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/demo" element={<DemoEntry />} />
              <Route path="/demo/live" element={<Demo />} />
              <Route path="/reset" element={<Reset />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ShopifyProvider>
      </OnboardingProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
