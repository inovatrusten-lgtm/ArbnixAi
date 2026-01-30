import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import Support from "@/pages/Support";
import AdminPanel from "@/pages/AdminPanel";
import NotFound from "@/pages/not-found";

function Router() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0b0e14]">
        <Loader2 className="w-8 h-8 animate-spin text-[#00a3ff]" />
      </div>
    );
  }

  if (!user) {
    return <LandingPage />;
  }

  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/support" component={Support} />
      <Route path="/admin" component={AdminPanel} />
      {/* Placeholder pages for routes that share layout but don't have unique content yet */}
      <Route path="/active-trades" component={Dashboard} />
      <Route path="/history" component={Dashboard} />
      <Route path="/wallet" component={Dashboard} />
      <Route path="/salary" component={Dashboard} />
      <Route path="/transfer" component={Dashboard} />
      <Route path="/partners" component={Dashboard} />
      <Route path="/settings" component={Dashboard} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
