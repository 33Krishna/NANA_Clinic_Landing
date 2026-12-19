import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import FacebookPixel from "./components/FacebookPixel";
import SubmitPage from "./pages/SubmitPage";
import HearingAidTrial from "./pages/HearingAidTrial";
import ChatBot from "./components/ChatBot";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import Branches from "./pages/Branches";
import BhubaneswarBranch from "./pages/BhubaneswarBranch";
import CuttackBranch from "./pages/CuttackBranch";
import JajpurBranch from "./pages/JajpurBranch";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <FacebookPixel />
      <Toaster />
      <Sonner />
      <ChatBot />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/submitPage" element={<SubmitPage />} />
          <Route path="/hearingAidTrial" element={<HearingAidTrial />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route
            path="/hearing-aid-clinic-bhubaneswar-guide"
            element={<BlogPost forcedId="hearing-aid-clinic-bhubaneswar-guide" />}
          />
          <Route
            path="/cuttack/hearing-aid-center-cuttack-guide"
            element={<BlogPost forcedId="hearing-aid-center-cuttack-guide" />}
          />
          <Route path="/branches" element={<Branches />} />
          <Route
            path="/hearing-aid-clinic-bhubaneswar"
            element={<BhubaneswarBranch />}
          />
          <Route
            path="/hearing-aid-clinic-kataka"
            element={<CuttackBranch />}
          />
          <Route
            path="/hearing-aid-clinic-cuttack"
            element={<CuttackBranch />}
          />
          <Route
            path="/hearing-aid-clinic-jajpur"
            element={<JajpurBranch />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
