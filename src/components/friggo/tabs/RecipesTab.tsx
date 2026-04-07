import { useState } from "react";
import { useFriggo } from "@/contexts/FriggoContext";
import { RecipeCard } from "../RecipeCard";
import { ChefHat, Search, ShoppingCart, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { allRecipes, availableCategories } from "@/data/recipeDatabase";

export function RecipesTab() {
  const { shoppingList, addToShoppingList } = useFriggo();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(30);

  const categoryIcons: Record<string, string> = {
    Massas: "🍝",
    Carnes: "🥩",
    Aves: "🍗",
    "Frutos do Mar": "🦐",
    "Sopas e Caldos": "🍲",
    Saladas: "🥗",
    Vegetariano: "🥦",
    Risotos: "🍚",
    Grelhados: "🔥",
    Doces: "🍮",
    Bolos: "🎂",
    Pães: "🍞",
    "Café da Manhã": "☕",
    Fitness: "💪",
    Lanches: "🥪",
    "Cozinha Asiática": "🥢",
    "Comida Mexicana": "🌮",
    Vegano: "🌱",
    "Doces Especiais": "🍫",
    Bebidas: "🥤",
    "Frango Especial": "🍗",
    Peixes: "🐟",
    Churrasco: "🔥"
  };

  const lastPurchaseItems = shoppingList.filter((i) => i.isCompleted);

  const handleRepeatLastPurchase = () => {
    if (lastPurchaseItems.length === 0) {
      toast.error("Nenhuma compra anterior encontrada");
      return;
    }
    lastPurchaseItems.forEach((item) => {
      addToShoppingList({
        name: item.name,
        category: item.category,
        quantity: item.quantity,
        unit: item.unit,
        store: item.store
      });
    });
    toast.success(`${lastPurchaseItems.length} itens adicionados à lista!`);
  };

  const filteredRecipes = (
    selectedCategory
      ? allRecipes.filter((r) => r.category === selectedCategory)
      : allRecipes
  ).filter(
    (r) =>
      !searchQuery ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.description ?? "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4 pb-24">
      {/* Cabeçalho */}
      <div className="pt-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <ChefHat className="h-6 w-6 text-primary" />
          Receitas
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {allRecipes.length} receitas disponíveis
        </p>
      </div>

      {/* Última compra banner */}
      {lastPurchaseItems.length > 0 && (
        <button
          onClick={handleRepeatLastPurchase}
          className="w-full flex items-center gap-3 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700/40 p-4 shadow-sm active:scale-[0.98] transition-all text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 flex-shrink-0">
            <ShoppingCart className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="font-bold text-foreground text-sm">
              Repetir última compra
            </p>
            <p className="text-xs text-muted-foreground">
              {lastPurchaseItems.length} itens · Toque para adicionar à lista
            </p>
          </div>
        </button>
      )}

      {/* Busca */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar receitas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Chips de categoria */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            setSelectedCategory(null);
            setVisibleCount(30);
          }}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95",
            selectedCategory === null
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-gray-100 dark:bg-white/8 text-foreground hover:bg-gray-200"
          )}
        >
          🍽️ Todas
        </button>
        {availableCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat === selectedCategory ? null : cat);
              setVisibleCount(30);
            }}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95",
              selectedCategory === cat
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-gray-100 dark:bg-white/8 text-foreground hover:bg-gray-200"
            )}
          >
            {categoryIcons[cat] ?? "🍴"} {cat}
          </button>
        ))}
      </div>

      {/* Contagem */}
      <p className="text-xs text-muted-foreground">
        {filteredRecipes.length} receitas
        {selectedCategory ? ` em ${selectedCategory}` : ""}
        {searchQuery ? ` para "${searchQuery}"` : ""}
      </p>

      {/* Grid de receitas */}
      {filteredRecipes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-2xl bg-muted p-4 mb-4">
            <ChefHat className="h-12 w-12 text-muted-foreground" />
          </div>
          <p className="font-bold text-foreground">
            Nenhuma receita encontrada
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Tente outra categoria ou busca
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            {filteredRecipes.slice(0, visibleCount).map((recipe, index) => (
              <div
                key={recipe.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 20}ms` }}
              >
                <RecipeCard
                  recipe={recipe}
                  onClick={() =>
                    navigate(`/recipe/${recipe.id}`, { state: { recipe } })
                  }
                />
              </div>
            ))}
          </div>
          {filteredRecipes.length > visibleCount && (
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setVisibleCount((v) => v + 30)}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Ver mais ({filteredRecipes.length - visibleCount} receitas)
            </Button>
          )}
        </>
      )}
    </div>
  );
}
