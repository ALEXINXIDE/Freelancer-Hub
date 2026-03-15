import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";

// Hooks
import { useInitAuth, useAuthStore } from "@/hooks/use-auth";

// Pages
import Landing from "@/pages/landing";
import AuthPage from "@/pages/auth";
import ProposalTool from "@/pages/dashboard/proposal";
import InvoiceTool from "@/pages/dashboard/invoice";
import EmailTool from "@/pages/dashboard/email";
import HistoryPage from "@/pages/dashboard/history";
import TemplatesPage from "@/pages/dashboard/templates";
import SettingsPage from "@/pages/dashboard/settings";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  return <Component />;
}

function Router() {
  useInitAuth();

  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={AuthPage} />
      
      {/* Protected Dashboard Routes */}
      <Route path="/dashboard">
        {() => <Redirect to="/dashboard/proposal" />}
      </Route>
      <Route path="/dashboard/proposal">
        {() => <ProtectedRoute component={ProposalTool} />}
      </Route>
      <Route path="/dashboard/invoice">
        {() => <ProtectedRoute component={InvoiceTool} />}
      </Route>
      <Route path="/dashboard/email">
        {() => <ProtectedRoute component={EmailTool} />}
      </Route>
      <Route path="/dashboard/history">
        {() => <ProtectedRoute component={HistoryPage} />}
      </Route>
      <Route path="/dashboard/templates">
        {() => <ProtectedRoute component={TemplatesPage} />}
      </Route>
      <Route path="/dashboard/settings">
        {() => <ProtectedRoute component={SettingsPage} />}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Force dark mode for the entire application based on implementation notes
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
