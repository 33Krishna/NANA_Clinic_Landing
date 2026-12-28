"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import FacebookPixel from "@/components/FacebookPixel";
import ChatBot from "@/components/ChatBot";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <FacebookPixel />
        <Toaster />
        <Sonner />
        <ChatBot />
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  );
}
