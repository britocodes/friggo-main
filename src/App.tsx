import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { SubscriptionProvider } from "@/contexts/SubscriptionContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { FriggoProvider } from "@/contexts/FriggoContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import {
  listenForDeepLinks,
  parseStripeRedirect,
  closeInAppBrowser
} from "@/lib/nativeBrowser";
import { registerBackButton } from "@/lib/nativeUI";
import { supabase } from "@/integrations/supabase/client";
import { Sentry } from "@/lib/sentry";
import { OfflineOverlay } from "@/components/friggo/OfflineOverlay";
import { IOSInstallPrompt } from "@/components/friggo/IOSInstallPrompt";
import { AndroidInstallPrompt } from "@/components/friggo/AndroidInstallPrompt";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import Checkout from "./pages/Checkout";
import MonthlyReportPage from "./pages/MonthlyReportPage";
import NightCheckupPage from "./pages/NightCheckupPage";
import PlansPage from "./pages/PlansPage";
import CheckoutSuccessPage from "./pages/CheckoutSuccessPage";
import CheckoutCancelPage from "./pages/CheckoutCancelPage";
import AddItemPage from "./pages/AddItemPage";
import ConsumePage from "./pages/ConsumePage";
import RecipePage from "./pages/RecipePage";
import ConsumableTrackerPage from "./pages/ConsumableTrackerPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/ProfilePage";
import HistoryPage from "./pages/HistoryPage";
import GarbageReminderPage from "./pages/GarbageReminderPage";

const queryClient = new QueryClient();

/** Redireciona para /auth se não estiver logado */
function ProtectedRoute({ element }: { element: JSX.Element }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return element;
}

const App = () => {
  // Listen for deep-link returns (auth callback, Stripe checkout)
  useEffect(() => {
    listenForDeepLinks(async (url) => {
      // Handle OAuth callback (Google/Apple sign-in return)
      if (url.includes("auth/callback") || url.includes("auth%2Fcallback")) {
        await closeInAppBrowser();
        try {
          const normalized = url.replace("friggo://", "https://friggo.app/");
          const urlObj = new URL(normalized);

          // PKCE flow: exchange code for session
          const code = urlObj.searchParams.get("code");
          if (code) {
            await supabase.auth.exchangeCodeForSession(code);
            return;
          }

          // Implicit flow: set session from URL hash tokens
          const hashPart = url.split("#")[1];
          if (hashPart) {
            const hashParams = new URLSearchParams(hashPart);
            const accessToken = hashParams.get("access_token");
            const refreshToken = hashParams.get("refresh_token");
            if (accessToken && refreshToken) {
              await supabase.auth.setSession({
                access_token: accessToken,
                refresh_token: refreshToken
              });
            }
          }
        } catch (error) {
          console.error("Auth callback error:", error);
        }
        return;
      }

      // Handle Stripe checkout redirect
      const result = parseStripeRedirect(url);
      if (result) {
        await closeInAppBrowser();
        const params = new URLSearchParams(window.location.search);
        params.set("subscription", result);
        window.history.replaceState(
          {},
          "",
          `${window.location.pathname}?${params}`
        );
        window.dispatchEvent(new PopStateEvent("popstate"));
      }
    });

    registerBackButton(() => window.history.back());
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SubscriptionProvider>
          <LanguageProvider>
            <FriggoProvider>
              <ThemeProvider>
                <TooltipProvider>
                  <OfflineOverlay />
                  <IOSInstallPrompt />
                  <AndroidInstallPrompt />
                  <Toaster />
                  <Sonner />
                  <BrowserRouter future={{ v7_relativeSplatPath: true }}>
                    <Routes>
                      <Route
                        path="/"
                        element={<ProtectedRoute element={<Index />} />}
                      />
                      <Route path="/auth" element={<Auth />} />
                      <Route
                        path="/checkout"
                        element={<ProtectedRoute element={<Checkout />} />}
                      />
                      <Route
                        path="/monthly-report"
                        element={
                          <ProtectedRoute element={<MonthlyReportPage />} />
                        }
                      />
                      <Route
                        path="/night-checkup"
                        element={
                          <ProtectedRoute element={<NightCheckupPage />} />
                        }
                      />
                      <Route
                        path="/plans"
                        element={<ProtectedRoute element={<PlansPage />} />}
                      />
                      <Route
                        path="/checkout/success"
                        element={
                          <ProtectedRoute element={<CheckoutSuccessPage />} />
                        }
                      />
                      <Route
                        path="/checkout/cancel"
                        element={
                          <ProtectedRoute element={<CheckoutCancelPage />} />
                        }
                      />
                      <Route
                        path="/add-item"
                        element={<ProtectedRoute element={<AddItemPage />} />}
                      />
                      <Route
                        path="/consume/:itemId"
                        element={<ProtectedRoute element={<ConsumePage />} />}
                      />
                      <Route
                        path="/recipe/:recipeId"
                        element={<ProtectedRoute element={<RecipePage />} />}
                      />
                      <Route
                        path="/consumables"
                        element={
                          <ProtectedRoute
                            element={<ConsumableTrackerPage />}
                          />
                        }
                      />
                      <Route
                        path="/notifications"
                        element={
                          <ProtectedRoute element={<NotificationsPage />} />
                        }
                      />
                      <Route
                        path="/profile"
                        element={<ProtectedRoute element={<ProfilePage />} />}
                      />
                      <Route
                        path="/activity-history"
                        element={<ProtectedRoute element={<HistoryPage />} />}
                      />
                      <Route
                        path="/garbage-reminder"
                        element={
                          <ProtectedRoute element={<GarbageReminderPage />} />
                        }
                      />
                      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </BrowserRouter>
                </TooltipProvider>
              </ThemeProvider>
            </FriggoProvider>
          </LanguageProvider>
        </SubscriptionProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default Sentry.withErrorBoundary(App, {
  fallback: ({ error }) => (
    <div className="flex h-screen items-center justify-center bg-background p-6 text-center">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Ops! Algo deu errado
        </h1>
        <p className="text-muted-foreground mb-4">
          O app encontrou um erro inesperado.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Recarregar App
        </button>
      </div>
    </div>
  )
});
