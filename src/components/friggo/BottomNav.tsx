import {
  Home,
  Refrigerator,
  ShoppingCart,
  ChefHat,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabLabels = {
  "pt-BR": {
    home: "Início",
    fridge: "Estoque",
    recipes: "Receitas",
    shopping: "Compras",
    settings: "Ajustes"
  },
  en: {
    home: "Home",
    fridge: "Pantry",
    recipes: "Recipes",
    shopping: "Shopping",
    settings: "Settings"
  },
  es: {
    home: "Inicio",
    fridge: "Despensa",
    recipes: "Recetas",
    shopping: "Compras",
    settings: "Ajustes"
  }
};

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { language } = useLanguage();
  const l = tabLabels[language];

  const tabs = [
    { id: "home", label: l.home, icon: Home },
    { id: "fridge", label: l.fridge, icon: Refrigerator },
    { id: "recipes", label: l.recipes, icon: ChefHat },
    { id: "shopping", label: l.shopping, icon: ShoppingCart },
    { id: "settings", label: l.settings, icon: Settings }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/80 backdrop-blur-lg bottom-nav-safe pb-safe">
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-1 sm:h-[72px] sm:px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-1 flex-col items-center justify-center gap-0.5 py-1.5 transition-all duration-200 active:scale-95",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-md transition-all duration-200 sm:h-10 sm:w-10",
                  isActive && "bg-primary/10 shadow-sm"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-transform duration-200 sm:h-[22px] sm:w-[22px]",
                    isActive && "scale-110"
                  )}
                />
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium transition-all sm:text-xs",
                  isActive && "font-bold"
                )}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
