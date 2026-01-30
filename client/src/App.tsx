import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import ActiveTrades from "@/pages/ActiveTrades";
import History from "@/pages/History";
import Wallet from "@/pages/Wallet";
import DailySalary from "@/pages/DailySalary";
import Transfer from "@/pages/Transfer";
import Partners from "@/pages/Partners";
import Support from "@/pages/Support";
import Settings from "@/pages/Settings";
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
      <Route path="/active-trades" component={ActiveTrades} />
      <Route path="/history" component={History} />
      <Route path="/wallet" component={Wallet} />
      <Route path="/salary" component={DailySalary} />
      <Route path="/transfer" component={Transfer} />
      <Route path="/partners" component={Partners} />
      <Route path="/support" component={Support} />
      <Route path="/settings" component={Settings} />
      <Route path="/admin" component={AdminPanel} />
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
