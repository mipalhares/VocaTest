import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboardProtected from "./pages/AdminDashboardProtected";
import EnterpriseSignup from "./pages/EnterpriseSignup";
import EmployeeAccess from "./pages/EmployeeAccess";
import CandidateResults from "./pages/CandidateResults";
import EnterpriseDashboard from "./pages/EnterpriseDashboard";
import PlanSelection from "./pages/PlanSelection";
import PaymentCheckout from "./pages/PaymentCheckout";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/admin-login"} component={AdminLogin} />
      <Route path={"/admin"} component={AdminDashboardProtected} />
      <Route path={"/enterprise-signup"} component={EnterpriseSignup} />
      <Route path={"/employee-access"} component={EmployeeAccess} />
      <Route path={"/candidate-results"} component={CandidateResults} />
      <Route path={"/enterprise-dashboard"} component={EnterpriseDashboard} />
      <Route path={"/plan-selection"} component={PlanSelection} />
      <Route path={"/payment-checkout"} component={PaymentCheckout} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
