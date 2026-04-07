import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useFriggo } from "@/contexts/FriggoContext";
import { useAuth } from "@/hooks/useAuth";
import { BottomNav } from "@/components/friggo/BottomNav";
import { FabAddButton } from "@/components/friggo/FabAddButton";
import { Onboarding } from "@/components/friggo/Onboarding";
import { HomeTab } from "@/components/friggo/tabs/HomeTab";
import { FridgeTab } from "@/components/friggo/tabs/FridgeTab";
import { RecipesTab } from "@/components/friggo/tabs/RecipesTab";
import { ShoppingTab } from "@/components/friggo/tabs/ShoppingTab";
import { SettingsTab } from "@/components/friggo/tabs/SettingsTab";
import { Loader2, Sparkles } from "lucide-react";

function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="relative mb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl shadow-sm animate-pulse">
          <Sparkles className="h-10 w-10 text-primary-foreground" />
        </div>
        <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-fresh animate-bounce" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground mb-2">
        FRIGGO
      </h1>
      <div className="flex items-center gap-2 text-gray-500">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span className="text-sm">Carregando...</span>
      </div>
    </div>
  );
}

function FriggoApp() {
  const { isOnboarded, loading: friggoLoading } = useFriggo();
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("home");

  // Redirecionar se não estiver autenticado
  if (!authLoading && !user) {
    return <Navigate to="/auth" replace />;
  }

  if (authLoading || friggoLoading) {
    return <LoadingScreen />;
  }

  if (!isOnboarded) {
    return <Onboarding />;
  }

  return (
    <div className="min-h-screen bg-background pb-20 overflow-hidden">
      <main className="mx-auto max-w-2xl px-4 pt-6 relative h-full">
        {/* Keep all tabs mounted — toggled with CSS to avoid re-mounting/re-fetching */}
        <div className={activeTab === "home" ? "block" : "hidden"}>
          <HomeTab />
        </div>
        <div className={activeTab === "fridge" ? "block" : "hidden"}>
          <FridgeTab />
        </div>
        <div className={activeTab === "recipes" ? "block" : "hidden"}>
          <RecipesTab />
        </div>
        <div className={activeTab === "shopping" ? "block" : "hidden"}>
          <ShoppingTab />
        </div>
        <div className={activeTab === "settings" ? "block" : "hidden"}>
          <SettingsTab />
        </div>
      </main>
      <FabAddButton activeTab={activeTab} />
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default function Index() {
  const { user, loading } = useAuth();

  // Show loading while checking auth
  if (loading) {
    return <LoadingScreen />;
  }

  // Redirect to auth if not logged in
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <FriggoApp />;
}
