import { useState, useRef, useEffect } from "react";
import { useFriggo } from "@/contexts/FriggoContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  ShoppingCart,
  Plus,
  Check,
  Trash2,
  Store,
  Flower,
  Pill,
  Loader2,
  Wand2,
  Minus,
  ChevronDown,
  ChevronUp,
  LayoutList,
  LayoutGrid,
  CreditCard
} from "lucide-react";
import { MessageCircle, CheckCircle2, Salad, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { searchProducts, ProductSuggestion } from "@/data/productDatabase";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rateLimit";

export function ShoppingTab() {
  const {
    items,
    shoppingList,
    consumables,
    addToShoppingList,
    toggleShoppingItem,
    removeFromShoppingList,
    updateShoppingItemQuantity,
    onboardingData
  } = useFriggo();
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [newItem, setNewItem] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions, setSuggestions] = useState<ProductSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [groupByCategory, setGroupByCategory] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<
    Record<string, boolean>
  >({});
  const [dietType, setDietType] = useState<"normal" | "diet" | "fitness" | "vegan">("normal");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const labels = {
    "pt-BR": {
      title: "Lista de Compras",
      pending: "pendentes",
      bought: "comprados",
      generateAI: "Gerar lista com IA",
      generating: "Gerando lista...",
      lowStockCount: "itens em estoque baixo",
      analyzeStock: "Analisa seu estoque e sugere compras",
      addPlaceholder: "Adicionar item...",
      emptyList: "Lista vazia",
      emptyDesc: "Adicione itens ou gere com IA",
      itemAdded: "Item adicionado à lista",
      tooManyReq: "Muitas requisições. Tente novamente em alguns segundos.",
      aiSuggested: "itens sugeridos pela IA!",
      listUpdated: "Lista atualizada com itens em falta",
      all: "Todos",
      market: "Mercado",
      fair: "Feira",
      pharmacy: "Farmácia",
      marketEmoji: "🛒 Mercado",
      fairEmoji: "🌿 Feira",
      pharmacyEmoji: "💊 Farmácia",
      groupBy: "Agrupar",
      flat: "Lista",
      shareWhatsApp: "Compartilhar no WhatsApp",
      finishList: "Finalizar Lista",
      listFinished: "Lista finalizada! 🎉",
      listFinishedDesc: "Sua lista foi salva. Crie uma nova quando quiser.",
      newList: "Nova Lista",
      dietSelect: "Tipo de dieta:",
      dietNormal: "📋 Normal",
      dietDiet: "🥗 Dieta",
      dietFitness: "💪 Fitness",
      dietVegan: "🌱 Vegano",
      people: "pessoas",
    },
    en: {
      title: "Shopping List",
      pending: "pending",
      bought: "bought",
      generateAI: "Generate list with AI",
      generating: "Generating list...",
      lowStockCount: "low stock items",
      analyzeStock: "Analyzes your stock and suggests purchases",
      addPlaceholder: "Add item...",
      emptyList: "Empty list",
      emptyDesc: "Add items or generate with AI",
      itemAdded: "Item added to list",
      tooManyReq: "Too many requests. Try again in a few seconds.",
      aiSuggested: "items suggested by AI!",
      listUpdated: "List updated with missing items",
      all: "All",
      market: "Market",
      fair: "Fair",
      pharmacy: "Pharmacy",
      marketEmoji: "🛒 Market",
      fairEmoji: "🌿 Fair",
      pharmacyEmoji: "💊 Pharmacy",
      groupBy: "Group",
      flat: "List",
      shareWhatsApp: "Share on WhatsApp",
      finishList: "Finish List",
      listFinished: "List finished! 🎉",
      listFinishedDesc: "Your list was saved. Create a new one when ready.",
      newList: "New List",
      dietSelect: "Diet type:",
      dietNormal: "📋 Normal",
      dietDiet: "🥗 Diet",
      dietFitness: "💪 Fitness",
      dietVegan: "🌱 Vegan",
      people: "people",
    },
    es: {
      title: "Lista de Compras",
      pending: "pendientes",
      bought: "comprados",
      generateAI: "Generar lista con IA",
      generating: "Generando lista...",
      lowStockCount: "artículos con stock bajo",
      analyzeStock: "Analiza tu stock y sugiere compras",
      addPlaceholder: "Agregar artículo...",
      emptyList: "Lista vacía",
      emptyDesc: "Agrega artículos o genera con IA",
      itemAdded: "Artículo agregado a la lista",
      tooManyReq: "Demasiadas solicitudes. Intenta de nuevo en unos segundos.",
      aiSuggested: "artículos sugeridos por IA!",
      listUpdated: "Lista actualizada con artículos faltantes",
      all: "Todos",
      market: "Mercado",
      fair: "Feria",
      pharmacy: "Farmacia",
      marketEmoji: "🛒 Mercado",
      fairEmoji: "🌿 Feria",
      pharmacyEmoji: "💊 Farmacia",
      groupBy: "Agrupar",
      flat: "Lista",
      shareWhatsApp: "Compartir en WhatsApp",
      finishList: "Finalizar Lista",
      listFinished: "¡Lista finalizada! 🎉",
      listFinishedDesc: "Tu lista fue guardada. Crea una nueva cuando quieras.",
      newList: "Nueva Lista",
      dietSelect: "Tipo de dieta:",
      dietNormal: "📋 Normal",
      dietDiet: "🥗 Dieta",
      dietFitness: "💪 Fitness",
      dietVegan: "🌱 Vegano",
      people: "personas",
    }
  };

  const l = labels[language];

  const handleShareWhatsApp = () => {
    if (shoppingList.length === 0) {
      toast.error(language === "pt-BR" ? "Lista vazia!" : "Empty list!");
      return;
    }
    const storeMap: Record<string, string> = { market: "🛒 Mercado", fair: "🌿 Feira", pharmacy: "💊 Farmácia" };
    const grouped: Record<string, typeof shoppingList> = {};
    shoppingList.forEach(item => {
      const key = item.store || "market";
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(item);
    });
    let text = `🛒 *${l.title}* — Friggo\n\n`;
    Object.entries(grouped).forEach(([store, storeItems]) => {
      text += `*${storeMap[store] ?? store}*\n`;
      storeItems.forEach(item => {
        const done = item.isCompleted ? "✅" : "☐";
        text += `${done} ${item.name} (${item.quantity} ${item.unit})\n`;
      });
      text += "\n";
    });
    const encoded = encodeURIComponent(text.trim());
    window.open(`https://wa.me/?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  const handleFinishList = () => {
    if (pendingCount === 0) {
      toast.info(language === "pt-BR" ? "Sem itens pendentes." : "No pending items.");
      return;
    }
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("✅ " + l.listFinished, { body: l.listFinishedDesc, icon: "/icons/icon-192.png" });
    }
    toast.success(l.listFinished, { description: l.listFinishedDesc, duration: 5000 });
    shoppingList.filter(i => !i.isCompleted).forEach(item => toggleShoppingItem(item.id));
  };

  const handleClearAndNewList = () => {
    shoppingList.forEach(item => removeFromShoppingList(item.id));
    toast.success(language === "pt-BR" ? "Nova lista criada! 🗒️" : "New list created! 🗒️");
  };

  const storeFilters = [
    { id: "all", label: l.all, icon: ShoppingCart },
    { id: "market", label: l.market, icon: Store },
    { id: "fair", label: l.fair, icon: Flower },
    { id: "pharmacy", label: l.pharmacy, icon: Pill }
  ];

  const storeCategoryLabels: Record<string, Record<string, string>> = {
    market: { "pt-BR": "🛒 Mercado", en: "🛒 Market", es: "🛒 Mercado" },
    fair: { "pt-BR": "🌿 Feira", en: "🌿 Fair", es: "🌿 Feria" },
    pharmacy: { "pt-BR": "💊 Farmácia", en: "💊 Pharmacy", es: "💊 Farmacia" },
    other: { "pt-BR": "📦 Outros", en: "📦 Other", es: "📦 Otros" }
  };

  useEffect(() => {
    const results = searchProducts(newItem);
    setSuggestions(results);
    setShowSuggestions(results.length > 0 && newItem.length > 0);
  }, [newItem]);

  const lowStockItems = items.filter(
    (item) => item.minStock && item.quantity <= item.minStock
  );
  const filteredList = shoppingList.filter(
    (item) => activeFilter === "all" || item.store === activeFilter
  );
  const completedCount = shoppingList.filter((i) => i.isCompleted).length;
  const pendingCount = shoppingList.filter((i) => !i.isCompleted).length;

  // Group items by store category
  const groupedList = filteredList.reduce((acc, item) => {
    const key = item.store || "other";
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {} as Record<string, typeof filteredList>);

  const toggleGroup = (key: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddItem = (product?: ProductSuggestion) => {
    const itemName = product?.name || newItem.trim();
    if (!itemName) return;
    addToShoppingList({
      name: itemName,
      category: "pantry",
      quantity: product?.defaultQuantity || 1,
      unit: product?.unit || "un",
      store: product?.category || "market"
    });
    setNewItem("");
    setShowSuggestions(false);
    toast.success(l.itemAdded);
  };

  const handleGenerateSmartList = async () => {
    // Rate limit check
    const rl = checkRateLimit(
      "shoppingList",
      RATE_LIMITS.shoppingList.maxRequests,
      RATE_LIMITS.shoppingList.windowMs
    );
    if (!rl.allowed) {
      toast.error(l.tooManyReq);
      return;
    }

    setIsGenerating(true);

    // Local analysis — instant, offline, no AI cost
    const suggestedItems: any[] = [];
    const residents = onboardingData?.residents ?? 1;
    const habits = onboardingData?.habits ?? [];
    const homeType = onboardingData?.homeType ?? "apartment";

    // Scale factor for quantity: 1 person = 1x, 2 = 1.5x, 3+ = residents factor
    const scaleFactor = residents <= 1 ? 1 : residents <= 2 ? 1.5 : residents;

    lowStockItems.forEach((item) => {
      suggestedItems.push({
        name: item.name,
        quantity: Math.ceil((item.minStock || 1) * 2 * scaleFactor),
        unit: item.unit,
        store:
          item.category === "fruit" || item.category === "vegetable"
            ? "fair"
            : "market"
      });
    });

    const itemsToRestock = Array.isArray(consumables)
      ? consumables.filter((c) => {
          const daysLeft =
            c.dailyConsumption > 0 ? c.currentStock / c.dailyConsumption : 100;
          return daysLeft <= 3;
        })
      : [];

    itemsToRestock.forEach((item) => {
      suggestedItems.push({
        name: item.name,
        quantity: Math.ceil(item.minStock * 3 * scaleFactor),
        unit: item.unit,
        store: item.category === "hygiene" ? "pharmacy" : "market"
      });
    });

    const expiringItems = items.filter((item) => {
      if (!item.expirationDate) return false;
      const daysLeft = Math.ceil(
        (new Date(item.expirationDate).getTime() - Date.now()) /
          (1000 * 60 * 60 * 24)
      );
      return daysLeft <= 2 && daysLeft >= 0;
    });
    expiringItems.forEach((item) => {
      const exists = suggestedItems.some(
        (s) => s.name.toLowerCase() === item.name.toLowerCase()
      );
      if (!exists) {
        suggestedItems.push({
          name: item.name,
          quantity: Math.max(1, Math.ceil(scaleFactor)),
          unit: item.unit,
          store:
            item.category === "fruit" || item.category === "vegetable"
              ? "fair"
              : "market"
        });
      }
    });

    // ── Lifestyle staples based on habits ──────────────────────────────────
    type SuggestedItem = {
      name: string;
      quantity: number;
      unit: string;
      store: string;
    };
    const lifestyleItems: SuggestedItem[] = [];

    // Everyone cooking daily or feeding a family → pantry essentials
    if (
      habits.includes("cook-daily") ||
      habits.includes("family") ||
      residents >= 2
    ) {
      lifestyleItems.push(
        {
          name: language === "pt-BR" ? "Arroz" : "Rice",
          quantity: Math.ceil(residents * 0.5),
          unit: "kg",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Feijão" : "Beans",
          quantity: Math.ceil(residents * 0.3),
          unit: "kg",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Óleo de soja" : "Cooking oil",
          quantity: 1,
          unit: language === "pt-BR" ? "un" : "btl",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Cebola" : "Onion",
          quantity: Math.ceil(residents * 2),
          unit: language === "pt-BR" ? "un" : "un",
          store: "fair"
        },
        {
          name: language === "pt-BR" ? "Alho" : "Garlic",
          quantity: 1,
          unit: language === "pt-BR" ? "cabeça" : "head",
          store: "fair"
        }
      );
    }

    // Diet or healthy lifestyle → fresh produce and proteins
    if (habits.includes("diet") || habits.includes("healthy")) {
      lifestyleItems.push(
        {
          name: language === "pt-BR" ? "Peito de frango" : "Chicken breast",
          quantity: Math.ceil(residents * 0.5),
          unit: "kg",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Brócolis" : "Broccoli",
          quantity: Math.ceil(residents * 0.5),
          unit: "kg",
          store: "fair"
        },
        {
          name: language === "pt-BR" ? "Iogurte natural" : "Plain yogurt",
          quantity: residents,
          unit: language === "pt-BR" ? "un" : "un",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Frutas variadas" : "Mixed fruits",
          quantity: Math.ceil(residents * 3),
          unit: language === "pt-BR" ? "un" : "un",
          store: "fair"
        },
        {
          name: language === "pt-BR" ? "Aveia" : "Oats",
          quantity: 1,
          unit: language === "pt-BR" ? "pct" : "pkg",
          store: "market"
        }
      );
    }

    // Meal prep → bulk cooking ingredients
    if (habits.includes("meal-prep")) {
      lifestyleItems.push(
        {
          name: language === "pt-BR" ? "Batata-doce" : "Sweet potato",
          quantity: Math.ceil(residents * 3),
          unit: language === "pt-BR" ? "un" : "un",
          store: "fair"
        },
        {
          name: language === "pt-BR" ? "Ovo" : "Eggs",
          quantity: Math.ceil(residents * 6),
          unit: language === "pt-BR" ? "un" : "un",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Cenoura" : "Carrot",
          quantity: Math.ceil(residents * 3),
          unit: language === "pt-BR" ? "un" : "un",
          store: "fair"
        }
      );
    }

    // Quick meals → easy-to-use items
    if (habits.includes("quick-meals")) {
      lifestyleItems.push(
        {
          name: language === "pt-BR" ? "Ovos" : "Eggs",
          quantity: Math.ceil(residents * 4),
          unit: language === "pt-BR" ? "un" : "un",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Queijo prato" : "Sliced cheese",
          quantity: 1,
          unit: language === "pt-BR" ? "pct" : "pkg",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Pão de forma" : "Bread loaf",
          quantity: 1,
          unit: language === "pt-BR" ? "un" : "un",
          store: "market"
        }
      );
    }

    // Large household (3+) → extra staples
    if (residents >= 3) {
      lifestyleItems.push(
        {
          name: language === "pt-BR" ? "Leite integral" : "Whole milk",
          quantity: residents,
          unit: language === "pt-BR" ? "L" : "L",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Macarrão" : "Pasta",
          quantity: Math.ceil(residents * 0.25),
          unit: "kg",
          store: "market"
        }
      );
    }

    // House (not apartment) → cleaning supplies
    if (homeType === "house") {
      lifestyleItems.push(
        {
          name: language === "pt-BR" ? "Detergente" : "Dish soap",
          quantity: 2,
          unit: language === "pt-BR" ? "un" : "un",
          store: "market"
        },
        {
          name: language === "pt-BR" ? "Esponja de limpeza" : "Cleaning sponge",
          quantity: 2,
          unit: language === "pt-BR" ? "un" : "un",
          store: "market"
        }
      );
    }

    // Add lifestyle items that aren't already in the list or suggested
    lifestyleItems.forEach((item) => {
      const alreadySuggested = suggestedItems.some(
        (s) => s.name.toLowerCase() === item.name.toLowerCase()
      );
      const alreadyInList = shoppingList.some(
        (s) => s.name.toLowerCase() === item.name.toLowerCase()
      );
      if (!alreadySuggested && !alreadyInList) {
        suggestedItems.push(item);
      }
    });
    // ──────────────────────────────────────────────────────────────────────

    let addedCount = 0;
    // Diet-specific additions
    if (dietType === "diet" || dietType === "fitness") {
      const dietItems = [
        { name: language === "pt-BR" ? "Peito de frango" : "Chicken breast", quantity: Math.ceil(residents * 0.5), unit: "kg", store: "market" },
        { name: language === "pt-BR" ? "Ovo" : "Eggs", quantity: Math.ceil(residents * 6), unit: "un", store: "market" },
        { name: language === "pt-BR" ? "Aveia" : "Oats", quantity: 1, unit: "pct", store: "market" },
        { name: language === "pt-BR" ? "Batata-doce" : "Sweet potato", quantity: Math.ceil(residents * 4), unit: "un", store: "fair" },
        { name: language === "pt-BR" ? "Brócolis" : "Broccoli", quantity: 1, unit: "kg", store: "fair" },
        { name: language === "pt-BR" ? "Banana" : "Banana", quantity: Math.ceil(residents * 5), unit: "un", store: "fair" },
        { name: language === "pt-BR" ? "Iogurte natural" : "Plain yogurt", quantity: residents, unit: "un", store: "market" },
      ];
      dietItems.forEach(item => {
        if (!suggestedItems.some(s => s.name.toLowerCase() === item.name.toLowerCase()) &&
            !shoppingList.some(s => s.name.toLowerCase() === item.name.toLowerCase())) {
          suggestedItems.push(item);
        }
      });
    }
    if (dietType === "vegan") {
      const veganItems = [
        { name: language === "pt-BR" ? "Grão-de-bico" : "Chickpeas", quantity: 2, unit: "lata", store: "market" },
        { name: language === "pt-BR" ? "Lentilha" : "Lentils", quantity: 1, unit: "kg", store: "market" },
        { name: language === "pt-BR" ? "Tofu" : "Tofu", quantity: 2, unit: "un", store: "market" },
        { name: language === "pt-BR" ? "Leite de aveia" : "Oat milk", quantity: 2, unit: "L", store: "market" },
        { name: language === "pt-BR" ? "Frutas variadas" : "Mixed fruits", quantity: Math.ceil(residents * 3), unit: "un", store: "fair" },
        { name: language === "pt-BR" ? "Castanha-do-pará" : "Brazil nuts", quantity: 1, unit: "pct", store: "market" },
      ];
      veganItems.forEach(item => {
        if (!suggestedItems.some(s => s.name.toLowerCase() === item.name.toLowerCase()) &&
            !shoppingList.some(s => s.name.toLowerCase() === item.name.toLowerCase())) {
          suggestedItems.push(item);
        }
      });
    }
    suggestedItems.forEach((item) => {
      const exists = shoppingList.some(
        (s) => s.name.toLowerCase() === item.name.toLowerCase()
      );
      if (!exists) {
        addToShoppingList({
          name: item.name,
          quantity: item.quantity,
          unit: item.unit,
          category: item.store === "pharmacy" ? "hygiene" : "pantry",
          store: item.store
        });
        addedCount++;
      }
    });

    if (addedCount > 0) {
      toast.success(`${addedCount} ${l.aiSuggested}`);
    } else {
      toast.info(
        language === "pt-BR"
          ? "Seu estoque está em dia!"
          : "Your stock is up to date!"
      );
    }
    setIsGenerating(false);
  };

  const getStoreLabel = (store: string) => {
    if (store === "market") return l.marketEmoji;
    if (store === "fair") return l.fairEmoji;
    return l.pharmacyEmoji;
  };

  const renderItem = (item: (typeof filteredList)[0], index: number) => (
    <div
      key={item.id}
      className={cn(
        "flex items-center gap-2.5 rounded-md border border-gray-200 bg-white p-3 transition-all duration-300",
        item.isCompleted && "bg-muted/50 opacity-70"
      )}
    >
      <button
        onClick={() => toggleShoppingItem(item.id)}
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 active:scale-90",
          item.isCompleted
            ? "border-fresh bg-fresh text-primary-foreground shadow-sm "
            : "border-muted-foreground/40 hover:border-primary hover:bg-primary/5"
        )}
      >
        {item.isCompleted && <Check className="h-3.5 w-3.5" />}
      </button>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-sm font-semibold text-foreground transition-all",
            item.isCompleted && "line-through text-gray-500"
          )}
        >
          {item.name}
        </p>
        <p className="text-[10px] text-gray-500">{item.unit}</p>
      </div>
      <div className="flex items-center gap-0.5">
        <button
          onClick={() => {
            const currentQty = item.quantity || 1;
            if (currentQty > 1)
              updateShoppingItemQuantity(item.id, currentQty - 1);
          }}
          className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-gray-500 transition-all hover:bg-secondary active:scale-90"
        >
          <Minus className="h-3 w-3" />
        </button>
        <div className="w-8 text-center">
          <span className="text-xs font-bold text-foreground">
            {item.quantity || 1}
          </span>
        </div>
        <button
          onClick={() =>
            updateShoppingItemQuantity(item.id, (item.quantity || 1) + 1)
          }
          className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary transition-all hover:bg-primary/20 active:scale-90"
        >
          <Plus className="h-3 w-3" />
        </button>
      </div>
      <button
        onClick={() => removeFromShoppingList(item.id)}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-gray-500 transition-all hover:bg-destructive/10 hover:text-destructive active:scale-90"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );

  return (
    <div className="space-y-4 pb-24">
      <div className="flex items-center justify-between pt-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            {l.title}
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10">
              <ShoppingCart className="h-4 w-4 text-primary" />
            </div>
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            <span className="text-primary font-semibold">{pendingCount}</span>{" "}
            {l.pending} ·{" "}
            <span className="text-emerald-500 font-semibold">
              {completedCount}
            </span>{" "}
            {l.bought}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleShareWhatsApp}
            className="flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-3 py-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 transition-all active:scale-95 hover:bg-emerald-200"
            title={l.shareWhatsApp}
          >
            <MessageCircle className="h-4 w-4" />
          </button>
          <button
            onClick={() => setGroupByCategory(!groupByCategory)}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-all active:scale-95",
              groupByCategory
                ? "bg-primary text-primary-foreground"
                : "bg-gray-100 dark:bg-white/8 text-foreground"
            )}
            title={groupByCategory ? l.groupBy : l.flat}
          >
            {groupByCategory ? (
              <LayoutGrid className="h-3.5 w-3.5" />
            ) : (
              <LayoutList className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {shoppingList.length > 0 && (
        <div className="flex gap-2">
          <button
            onClick={handleFinishList}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 py-3 text-sm font-bold text-emerald-600 dark:text-emerald-400 transition-all hover:bg-emerald-500/20 active:scale-95"
          >
            <CheckCircle2 className="h-4 w-4" />
            {l.finishList}
          </button>
          {completedCount === shoppingList.length && shoppingList.length > 0 && (
            <button
              onClick={handleClearAndNewList}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary/10 border border-primary/20 py-3 text-sm font-bold text-primary transition-all hover:bg-primary/20 active:scale-95"
            >
              <Plus className="h-4 w-4" />
              {l.newList}
            </button>
          )}
        </div>
      )}

      <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-card p-3">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
            <Salad className="h-3.5 w-3.5 text-primary" />
            {l.dietSelect}
          </p>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Users className="h-3 w-3" />
            {onboardingData?.residents ?? 2} {l.people}
          </span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {([
            ["normal", l.dietNormal],
            ["diet", l.dietDiet],
            ["fitness", l.dietFitness],
            ["vegan", l.dietVegan]
          ] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setDietType(key)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-bold transition-all active:scale-95",
                dietType === key
                  ? "bg-primary text-primary-foreground"
                  : "bg-gray-100 dark:bg-white/8 text-foreground hover:bg-gray-200"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleGenerateSmartList}
        disabled={isGenerating}
        className="flex w-full items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-left transition-all active:scale-[0.98] disabled:opacity-50 hover:bg-primary/8"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/20 shadow-inner">
          {isGenerating ? (
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
          ) : (
            <Wand2 className="h-5 w-5 text-primary" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-foreground truncate">
            {isGenerating ? l.generating : l.generateAI}
          </p>
          <p className="text-xs text-gray-500 truncate">
            {lowStockItems.length > 0
              ? `${lowStockItems.length} ${l.lowStockCount}`
              : l.analyzeStock}
          </p>
        </div>
      </button>

      <div className="relative">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            placeholder={l.addPlaceholder}
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
            onFocus={() => setShowSuggestions(suggestions.length > 0)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            className="flex-1 h-11 rounded-md border-gray-200 bg-white text-sm transition-all focus:shadow-sm"
          />
          <Button
            onClick={() => handleAddItem()}
            size="icon"
            className="h-11 w-11 rounded-md shadow-sm transition-all active:scale-95"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
        {showSuggestions && (
          <div className="absolute left-0 right-12 z-50 mt-2 max-h-48 overflow-y-auto rounded-md border border-gray-200 bg-white shadow-sm animate-fade-in">
            {suggestions.map((product, index) => (
              <button
                key={index}
                onClick={() => handleAddItem(product)}
                className="flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors hover:bg-muted active:bg-secondary first:rounded-t-xl last:rounded-b-xl"
              >
                <span className="text-sm font-medium text-foreground">
                  {product.name}
                </span>
                <span className="text-[10px] font-medium text-gray-500 rounded-full bg-muted px-2 py-0.5">
                  {getStoreLabel(product.category)}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {!groupByCategory && (
        <div className="flex flex-wrap gap-2">
          {storeFilters.map((filter) => {
            const Icon = filter.icon;
            const count =
              filter.id === "all"
                ? shoppingList.length
                : shoppingList.filter((i) => i.store === filter.id).length;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-95",
                  activeFilter === filter.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-gray-100 dark:bg-white/8 text-foreground hover:bg-gray-200"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {filter.label}
                {count > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                      activeFilter === filter.id
                        ? "bg-white/20"
                        : "bg-gray-200 dark:bg-white/10 text-muted-foreground"
                    )}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {filteredList.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
          <div className="mb-4 rounded-md bg-muted p-5">
            <ShoppingCart className="h-12 w-12 text-gray-500" />
          </div>
          <p className="text-lg font-bold text-foreground">{l.emptyList}</p>
          <p className="mt-1 text-sm text-gray-500">{l.emptyDesc}</p>
        </div>
      ) : groupByCategory ? (
        <div className="space-y-3">
          {Object.entries(groupedList).map(([storeKey, storeItems]) => (
            <section
              key={storeKey}
              className="rounded-2xl border border-gray-100 dark:border-white/8 bg-white dark:bg-card overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleGroup(storeKey)}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-all hover:bg-gray-50 dark:hover:bg-white/5"
              >
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-foreground">
                    {storeCategoryLabels[storeKey]?.[language] ||
                      storeCategoryLabels.other[language]}
                  </h2>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                    {storeItems.length}
                  </span>
                </div>
                {collapsedGroups[storeKey] ? (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
              {!collapsedGroups[storeKey] && (
                <div className="space-y-1.5 px-3 pb-3 pt-1">
                  {storeItems.map((item, index) => renderItem(item, index))}
                </div>
              )}
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-1.5">
          {filteredList.map((item, index) => renderItem(item, index))}
        </div>
      )}
    </div>
  );
}
