import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  ReactNode,
  useCallback
} from "react";
import {
  FriggoItem,
  ShoppingItem,
  OnboardingData,
  Alert,
  ItemHistoryEntry,
  ItemCategory,
  ItemLocation,
  MaturationLevel,
  ConsumableItem,
  DefrostTimer
} from "@/types/friggo";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { scheduleLocalNotification } from "@/lib/pushNotifications";

interface FriggoContextType {
  items: FriggoItem[];
  shoppingList: ShoppingItem[];
  consumables: ConsumableItem[];
  defrostTimers: DefrostTimer[];
  alerts: Alert[];
  onboardingData: OnboardingData | null;
  isOnboarded: boolean;
  itemHistory: ItemHistoryEntry[];
  loading: boolean;
  addItem: (item: Omit<FriggoItem, "id">) => Promise<void>;
  updateItem: (id: string, item: Partial<FriggoItem>) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  addToShoppingList: (
    item: Omit<ShoppingItem, "id" | "isCompleted">
  ) => Promise<void>;
  toggleShoppingItem: (id: string) => Promise<void>;
  removeFromShoppingList: (id: string) => Promise<void>;
  updateShoppingItemQuantity: (id: string, quantity: number) => Promise<void>;
  addConsumable: (item: Omit<ConsumableItem, "id">) => void;
  updateConsumable: (id: string, updates: Partial<ConsumableItem>) => void;
  removeConsumable: (id: string) => void;
  completeOnboarding: (data: OnboardingData) => Promise<void>;
  updateProfile: (data: Partial<OnboardingData>) => Promise<void>;
  updateOnboardingData: (data: Partial<OnboardingData>) => void;
  defrostItem: (id: string) => void;
  dismissAlert: (id: string) => void;
  addItemHistory: (
    itemId: string,
    itemName: string,
    action: "added" | "consumed" | "cooked" | "discarded",
    quantity: number,
    unit?: string
  ) => void;
  refreshData: () => Promise<void>;
}

const FriggoContext = createContext<FriggoContextType | undefined>(undefined);

const VALID_CATEGORIES: ItemCategory[] = [
  "fruit",
  "vegetable",
  "meat",
  "dairy",
  "cooked",
  "frozen",
  "beverage",
  "cleaning",
  "hygiene",
  "pantry"
];
const VALID_LOCATIONS: ItemLocation[] = [
  "fridge",
  "freezer",
  "pantry",
  "cleaning"
];

const DEMO_ITEMS: FriggoItem[] = [
  {
    id: "demo-1",
    name: "Maçã",
    category: "fruit",
    location: "fridge",
    quantity: 6,
    unit: "unidades",
    addedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    expirationDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    maturation: "ripe"
  },
  {
    id: "demo-2",
    name: "Leite",
    category: "dairy",
    location: "fridge",
    quantity: 2,
    unit: "litros",
    addedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    expirationDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    openedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  }
];

export function FriggoProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { language } = useLanguage();
  const [items, setItems] = useState<FriggoItem[]>([]);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);
  const [consumables, setConsumables] = useState<ConsumableItem[]>(() => {
    const saved = localStorage.getItem("friggo_consumables");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "1",
        name: "Papel Higiênico",
        icon: "🧻",
        currentStock: 12,
        unit: "rolos",
        dailyConsumption: 0.5,
        minStock: 4,
        category: "hygiene"
      },
      {
        id: "2",
        name: "Detergente",
        icon: "🧴",
        currentStock: 2,
        unit: "unidades",
        dailyConsumption: 0.1,
        minStock: 1,
        category: "cleaning"
      }
    ];
  });
  const [defrostTimers, setDefrostTimers] = useState<DefrostTimer[]>(() => {
    const saved = localStorage.getItem("friggo_defrost_timers_list");
    return saved ? JSON.parse(saved) : [];
  });
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(
    null
  );
  const [itemHistory, setItemHistory] = useState<ItemHistoryEntry[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  // Track alert IDs already notified so we don't spam the user
  const notifiedAlertIds = useRef<Set<string>>(new Set());

  // Persistence for local states
  useEffect(() => {
    localStorage.setItem("friggo_consumables", JSON.stringify(consumables));
  }, [consumables]);

  useEffect(() => {
    localStorage.setItem(
      "friggo_defrost_timers_list",
      JSON.stringify(defrostTimers)
    );
  }, [defrostTimers]);

  // Fetch data from Supabase
  const fetchData = useCallback(async () => {
    if (!user) {
      // Use demo data when not logged in
      setItems(DEMO_ITEMS);
      setShoppingList([]);
      setOnboardingData(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      // Fetch items
      const { data: itemsData, error: itemsError } = await supabase
        .from("items")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (itemsError) throw itemsError;

      // Transform DB items to FriggoItem format
      const transformedItems: FriggoItem[] = (itemsData || []).map((item) => {
        const category = VALID_CATEGORIES.includes(
          item.category as ItemCategory
        )
          ? (item.category as ItemCategory)
          : "pantry";
        const location = VALID_LOCATIONS.includes(item.location as ItemLocation)
          ? (item.location as ItemLocation)
          : "fridge";

        return {
          id: item.id,
          name: item.name,
          category,
          location,
          quantity: item.quantity || 1,
          unit: item.unit || "unidades",
          addedDate: new Date(item.created_at || Date.now()),
          expirationDate: item.expiry_date
            ? new Date(item.expiry_date)
            : undefined,
          openedDate: item.opened_date ? new Date(item.opened_date) : undefined,
          minStock: item.min_stock || undefined,
          maturation: (item.maturation as MaturationLevel) || undefined
        };
      });

      setItems(transformedItems);

      // Fetch shopping items
      const { data: shoppingData, error: shoppingError } = await supabase
        .from("shopping_items")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (shoppingError) throw shoppingError;

      const transformedShopping: ShoppingItem[] = (shoppingData || []).map(
        (item) => {
          const category = VALID_CATEGORIES.includes(
            item.category as ItemCategory
          )
            ? (item.category as ItemCategory)
            : "pantry";
          const storeMap: Record<string, "market" | "fair" | "pharmacy"> = {
            market: "market",
            fair: "fair",
            pharmacy: "pharmacy"
          };

          return {
            id: item.id,
            name: item.name,
            quantity: item.quantity || 1,
            unit: item.unit || "unidades",
            category,
            isCompleted: item.checked || false,
            store: storeMap[item.category] || "market"
          };
        }
      );

      setShoppingList(transformedShopping);

      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (profileError) throw profileError;

      if (profileData && profileData.onboarding_completed) {
        const homeType =
          profileData.home_type === "house" ? "house" : "apartment";
        const fridgeType =
          profileData.fridge_type === "smart" ? "smart" : "regular";

        setOnboardingData({
          name: profileData.name || "",
          homeType,
          residents: profileData.residents || 1,
          fridgeType,
          fridgeBrand: profileData.fridge_brand || undefined,
          habits: profileData.habits || [],
          coolingLevel: 3,
          hasAlexa: false,
          avatarUrl: profileData.avatar_url || undefined
        });
      } else {
        setOnboardingData(null);
      }
    } catch (error: any) {
      console.error("Error fetching data:", error);
      // Suppress specific JWT expired toast for a smoother dev experience if needed
      if (error.message?.includes("JWT expired") || error.code === "PGRST303") {
        setItems(DEMO_ITEMS);
        setShoppingList([]);
        setOnboardingData(null);
      } else {
        toast({
          title: "Erro ao carregar dados",
          description: error.message,
          variant: "destructive"
        });
      }
    } finally {
      setLoading(false);
    }
  }, [user, toast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Generate alerts based on items
  useEffect(() => {
    const newAlerts: Alert[] = [];
    const now = new Date();

    items.forEach((item) => {
      if (item.expirationDate) {
        const daysUntilExpiry = Math.ceil(
          (new Date(item.expirationDate).getTime() - now.getTime()) /
          (1000 * 60 * 60 * 24)
        );

        if (daysUntilExpiry <= 0) {
          newAlerts.push({
            id: `exp-${item.id}`,
            type: "expiring",
            itemId: item.id,
            itemName: item.name,
            message: `${item.name} venceu!`,
            priority: "high",
            createdAt: now
          });
        } else if (daysUntilExpiry <= 1) {
          newAlerts.push({
            id: `exp-${item.id}`,
            type: "consume-today",
            itemId: item.id,
            itemName: item.name,
            message: `Consumir ${item.name} hoje`,
            priority: "high",
            createdAt: now
          });
        } else if (daysUntilExpiry <= 3) {
          newAlerts.push({
            id: `exp-${item.id}`,
            type: "expiring",
            itemId: item.id,
            itemName: item.name,
            message: `${item.name} vence em ${daysUntilExpiry} dias`,
            priority: "medium",
            createdAt: now
          });
        }
      }

      if (item.maturation === "very-ripe" || item.maturation === "overripe") {
        newAlerts.push({
          id: `mat-${item.id}`,
          type: "overripe",
          itemId: item.id,
          itemName: item.name,
          message: `${item.name} está ${item.maturation === "very-ripe" ? "muito maduro" : "passado"
            }`,
          priority: item.maturation === "overripe" ? "high" : "medium",
          createdAt: now
        });
      }

      if (item.minStock && item.quantity <= item.minStock) {
        newAlerts.push({
          id: `stock-${item.id}`,
          type: "low-stock",
          itemId: item.id,
          itemName: item.name,
          message: `${item.name} está acabando`,
          priority: "low",
          createdAt: now
        });
      }

      if (item.dailyConsumption && item.dailyConsumption > 0) {
        const daysUntilEmpty = Math.floor(
          item.quantity / item.dailyConsumption
        );
        if (daysUntilEmpty <= 3) {
          newAlerts.push({
            id: `consumption-${item.id}`,
            type: "low-stock",
            itemId: item.id,
            itemName: item.name,
            message: `${item.name} acaba em ${daysUntilEmpty} dias`,
            priority: daysUntilEmpty <= 1 ? "high" : "medium",
            createdAt: now
          });
        }
      }
    });

    setAlerts(newAlerts);

    // Fire system notifications for NEW alerts (not yet notified this session)
    newAlerts.forEach((alert) => {
      if (notifiedAlertIds.current.has(alert.id)) return;
      notifiedAlertIds.current.add(alert.id);

      // Only notify for medium and high priority to avoid noise
      if (alert.priority === "low") return;

      const title =
        alert.type === "expiring" || alert.type === "consume-today"
          ? "🕰️ Friggo — Prazo de validade"
          : alert.type === "overripe"
            ? "🍌 Friggo — Item maduro"
            : "📦 Friggo — Estoque baixo";

      scheduleLocalNotification(title, alert.message, 0, alert.id);
    });
  }, [items]);

  const defrostItem = async (id: string) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;

    const newExpiration = new Date();
    newExpiration.setDate(newExpiration.getDate() + 3); // Default 3 days for defrosted items

    await updateItem(id, {
      location: "fridge",
      expirationDate: newExpiration
    });

    const endTime = Date.now() + 2 * 60 * 60 * 1000; // 2 hours from now
    setDefrostTimers((prev) => [
      ...prev,
      { itemId: id, itemName: item.name, endTime }
    ]);

    toast({
      title: language === "pt-BR" ? "Degelo iniciado" : "Defrost started",
      description:
        language === "pt-BR"
          ? `${item.name} movido para a geladeira. Um lembrete será enviado em 2 horas.`
          : `${item.name} moved to the fridge. A reminder will be sent in 2 hours.`
    });
  };

  const addConsumable = (item: Omit<ConsumableItem, "id">) => {
    const newItem = { ...item, id: crypto.randomUUID() };
    setConsumables((prev) => [...prev, newItem]);
  };

  const updateConsumable = (id: string, updates: Partial<ConsumableItem>) => {
    setConsumables((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const removeConsumable = (id: string) => {
    setConsumables((prev) => prev.filter((item) => item.id !== id));
  };

  const addItem = async (item: Omit<FriggoItem, "id">) => {
    if (!user) {
      // For demo mode, add locally
      const newItem = { ...item, id: crypto.randomUUID() };
      setItems((prev) => [...prev, newItem]);
      addItemHistory(
        newItem.id,
        newItem.name,
        "added",
        newItem.quantity,
        newItem.unit
      );
      return;
    }

    try {
      const { data, error } = await supabase
        .from("items")
        .insert({
          user_id: user.id,
          name: item.name,
          category: item.category,
          location: item.location,
          quantity: item.quantity,
          unit: item.unit,
          expiry_date: item.expirationDate
            ? item.expirationDate.toISOString().split("T")[0]
            : null,
          opened_date: item.openedDate
            ? item.openedDate.toISOString().split("T")[0]
            : null,
          min_stock: item.minStock,
          maturation: item.maturation
        })
        .select()
        .single();

      if (error) throw error;

      const newCategory = VALID_CATEGORIES.includes(
        data.category as ItemCategory
      )
        ? (data.category as ItemCategory)
        : "pantry";
      const newLocation = VALID_LOCATIONS.includes(
        data.location as ItemLocation
      )
        ? (data.location as ItemLocation)
        : "fridge";

      const newItem: FriggoItem = {
        id: data.id,
        name: data.name,
        category: newCategory,
        location: newLocation,
        quantity: data.quantity || 1,
        unit: data.unit || "unidades",
        addedDate: new Date(data.created_at || Date.now()),
        expirationDate: data.expiry_date
          ? new Date(data.expiry_date)
          : undefined,
        openedDate: data.opened_date ? new Date(data.opened_date) : undefined,
        minStock: data.min_stock || undefined,
        maturation: (data.maturation as MaturationLevel) || undefined
      };

      setItems((prev) => [newItem, ...prev]);
      addItemHistory(
        newItem.id,
        newItem.name,
        "added",
        newItem.quantity,
        newItem.unit
      );
    } catch (error: any) {
      console.error("Error adding item:", error);
      if (error.message?.includes("JWT expired") || error.code === "PGRST303") {
        // Fallback to local mode for this item
        const newItem = { ...item, id: crypto.randomUUID() };
        setItems((prev) => [newItem, ...prev]);
        toast({
          title: "Sessão expirada",
          description:
            "Sua sessão expirou. O item foi adicionado localmente para teste, mas não foi salvo no servidor.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Erro ao adicionar item",
          description: error.message,
          variant: "destructive"
        });
      }
    }
  };

  const updateItem = async (id: string, updates: Partial<FriggoItem>) => {
    if (!user || id.startsWith("demo-")) {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
      );
      return;
    }

    try {
      const updateData: any = {};
      if (updates.name !== undefined) updateData.name = updates.name;
      if (updates.category !== undefined)
        updateData.category = updates.category;
      if (updates.location !== undefined)
        updateData.location = updates.location;
      if (updates.quantity !== undefined)
        updateData.quantity = updates.quantity;
      if (updates.unit !== undefined) updateData.unit = updates.unit;
      if (updates.expirationDate !== undefined) {
        updateData.expiry_date = updates.expirationDate
          ? updates.expirationDate.toISOString().split("T")[0]
          : null;
      }
      if (updates.openedDate !== undefined) {
        updateData.opened_date = updates.openedDate
          ? updates.openedDate.toISOString().split("T")[0]
          : null;
      }
      if (updates.minStock !== undefined)
        updateData.min_stock = updates.minStock;
      if (updates.maturation !== undefined)
        updateData.maturation = updates.maturation;

      const { error } = await supabase
        .from("items")
        .update(updateData)
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
      );
    } catch (error: any) {
      console.error("Error updating item:", error);
      if (error.message?.includes("JWT expired") || error.code === "PGRST303") {
        setItems((prev) =>
          prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
        );
        toast({
          title: "Sessão expirada",
          description:
            "Sua sessão expirou. As alterações foram aplicadas localmente, mas não salvas no servidor.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Erro ao atualizar item",
          description: error.message,
          variant: "destructive"
        });
      }
    }
  };

  const removeItem = async (id: string) => {
    if (!user || id.startsWith("demo-")) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }

    try {
      const { error } = await supabase
        .from("items")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (error: any) {
      console.error("Error removing item:", error);
      toast({
        title: "Erro ao remover item",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const addToShoppingList = async (
    item: Omit<ShoppingItem, "id" | "isCompleted">
  ) => {
    if (!user) {
      setShoppingList((prev) => [
        ...prev,
        { ...item, id: crypto.randomUUID(), isCompleted: false }
      ]);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("shopping_items")
        .insert({
          user_id: user.id,
          name: item.name,
          quantity: item.quantity,
          unit: item.unit,
          category: item.category,
          checked: false
        })
        .select()
        .single();

      if (error) throw error;

      const addedCategory = VALID_CATEGORIES.includes(
        data.category as ItemCategory
      )
        ? (data.category as ItemCategory)
        : "pantry";

      const storeFromCategory: Record<string, "market" | "fair" | "pharmacy"> =
      {
        hygiene: "pharmacy",
        cleaning: "market",
        fruit: "fair",
        vegetable: "fair"
      };

      setShoppingList((prev) => [
        ...prev,
        {
          id: data.id,
          name: data.name,
          quantity: data.quantity || 1,
          unit: data.unit || "unidades",
          category: addedCategory,
          isCompleted: data.checked || false,
          store: storeFromCategory[data.category] || "market"
        }
      ]);
    } catch (error: any) {
      console.error("Error adding shopping item:", error);
      if (error.message?.includes("JWT expired") || error.code === "PGRST303") {
        setShoppingList((prev) => [
          ...prev,
          { ...item, id: crypto.randomUUID(), isCompleted: false }
        ]);
        toast({
          title: "Sessão expirada",
          description:
            "Sua sessão expirou. O item foi adicionado à lista localmente.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Erro ao adicionar item",
          description: error.message,
          variant: "destructive"
        });
      }
    }
  };

  const toggleShoppingItem = async (id: string) => {
    const item = shoppingList.find((i) => i.id === id);
    if (!item) return;

    if (!user) {
      setShoppingList((prev) =>
        prev.map((i) =>
          i.id === id ? { ...i, isCompleted: !i.isCompleted } : i
        )
      );
      return;
    }

    try {
      const { error } = await supabase
        .from("shopping_items")
        .update({ checked: !item.isCompleted })
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      setShoppingList((prev) =>
        prev.map((i) =>
          i.id === id ? { ...i, isCompleted: !i.isCompleted } : i
        )
      );
    } catch (error: any) {
      console.error("Error toggling shopping item:", error);
      if (error.message?.includes("JWT expired") || error.code === "PGRST303") {
        setShoppingList((prev) =>
          prev.map((i) =>
            i.id === id ? { ...i, isCompleted: !i.isCompleted } : i
          )
        );
        toast({
          title: "Sessão expirada",
          description:
            "Sua sessão expirou. A alteração foi aplicada localmente.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Erro ao atualizar item",
          description: error.message,
          variant: "destructive"
        });
      }
    }
  };

  const removeFromShoppingList = async (id: string) => {
    if (!user) {
      setShoppingList((prev) => prev.filter((item) => item.id !== id));
      return;
    }

    try {
      const { error } = await supabase
        .from("shopping_items")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      setShoppingList((prev) => prev.filter((item) => item.id !== id));
    } catch (error: any) {
      console.error("Error removing shopping item:", error);
      if (error.message?.includes("JWT expired") || error.code === "PGRST303") {
        setShoppingList((prev) => prev.filter((item) => item.id !== id));
        toast({
          title: "Sessão expirada",
          description: "Sua sessão expirou. O item foi removido localmente.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Erro ao remover item",
          description: error.message,
          variant: "destructive"
        });
      }
    }
  };

  const updateShoppingItemQuantity = async (id: string, quantity: number) => {
    if (quantity < 1) return;

    if (!user) {
      setShoppingList((prev) =>
        prev.map((i) => (i.id === id ? { ...i, quantity } : i))
      );
      return;
    }

    try {
      const { error } = await supabase
        .from("shopping_items")
        .update({ quantity })
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      setShoppingList((prev) =>
        prev.map((i) => (i.id === id ? { ...i, quantity } : i))
      );
    } catch (error: any) {
      console.error("Error updating shopping item quantity:", error);
      if (error.message?.includes("JWT expired") || error.code === "PGRST303") {
        setShoppingList((prev) =>
          prev.map((i) => (i.id === id ? { ...i, quantity } : i))
        );
        toast({
          title: "Sessão expirada",
          description:
            "Sua sessão expirou. A quantidade foi atualizada localmente.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Erro ao atualizar quantidade",
          description: error.message,
          variant: "destructive"
        });
      }
    }
  };

  const completeOnboarding = async (data: OnboardingData) => {
    if (!user) {
      setOnboardingData(data);
      return;
    }

    try {
      const { error } = await supabase.from("profiles").upsert(
        {
          user_id: user.id,
          name: data.name,
          home_type: data.homeType,
          residents: data.residents,
          fridge_type: data.fridgeType,
          fridge_brand: data.fridgeBrand,
          habits: data.habits,
          avatar_url: data.avatarUrl,
          onboarding_completed: true
        },
        { onConflict: "user_id" }
      );

      if (error) throw error;

      setOnboardingData(data);
    } catch (error: any) {
      console.error("Error completing onboarding:", error);
      if (error.message?.includes("JWT expired") || error.code === "PGRST303") {
        setOnboardingData(data);
        toast({
          title: "Sessão expirada",
          description: "Sua sessão expirou. O perfil foi salvo localmente.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Erro ao salvar perfil",
          description: error.message,
          variant: "destructive"
        });
      }
    }
  };

  const updateProfile = async (data: Partial<OnboardingData>) => {
    if (!user) {
      setOnboardingData((prev) =>
        prev ? { ...prev, ...data } : (data as OnboardingData)
      );
      return;
    }

    try {
      const upsertData: any = {
        user_id: user.id
      };
      if (data.name !== undefined) upsertData.name = data.name;
      if (data.homeType !== undefined) upsertData.home_type = data.homeType;
      if (data.residents !== undefined) upsertData.residents = data.residents;
      if (data.fridgeType !== undefined)
        upsertData.fridge_type = data.fridgeType;
      if (data.fridgeBrand !== undefined)
        upsertData.fridge_brand = data.fridgeBrand;
      if (data.habits !== undefined) upsertData.habits = data.habits;
      if (data.avatarUrl !== undefined) upsertData.avatar_url = data.avatarUrl;

      const { error } = await supabase
        .from("profiles")
        .upsert(upsertData, { onConflict: "user_id" });

      if (error) throw error;

      setOnboardingData((prev) =>
        prev ? { ...prev, ...data } : (data as OnboardingData)
      );
    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast({
        title: "Erro ao atualizar perfil",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const dismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));
  };

  const addItemHistory = (
    itemId: string,
    itemName: string,
    action: "added" | "consumed" | "cooked" | "discarded",
    quantity: number,
    unit?: string
  ) => {
    setItemHistory((prev) => [
      ...prev,
      {
        itemId,
        itemName,
        action,
        quantity,
        unit,
        timestamp: new Date(),
        user: onboardingData?.name || "Usuário"
      }
    ]);
  };

  const refreshData = async () => {
    await fetchData();
  };

  return (
    <FriggoContext.Provider
      value={{
        items,
        shoppingList,
        consumables,
        defrostTimers,
        alerts,
        onboardingData,
        isOnboarded: !!onboardingData,
        itemHistory,
        loading,
        addItem,
        updateItem,
        removeItem,
        addToShoppingList,
        toggleShoppingItem,
        removeFromShoppingList,
        updateShoppingItemQuantity,
        addConsumable,
        updateConsumable,
        removeConsumable,
        completeOnboarding,
        updateProfile,
        updateOnboardingData: (data: Partial<OnboardingData>) =>
          setOnboardingData((prev) => (prev ? { ...prev, ...data } : null)),
        defrostItem,
        dismissAlert,
        addItemHistory,
        refreshData
      }}
    >
      {children}
    </FriggoContext.Provider>
  );
}

export function useFriggo() {
  const context = useContext(FriggoContext);
  if (!context) {
    throw new Error("useFriggo must be used within a FriggoProvider");
  }
  return context;
}
