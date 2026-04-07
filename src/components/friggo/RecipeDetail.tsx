import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { getFoodMetadata } from "@/data/brazilianRecipes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Recipe } from "@/types/friggo";
import {
  Clock,
  Users,
  ChefHat,
  Check,
  ArrowLeft,
  ArrowRight,
  Leaf,
  Play,
  Pause,
  ShoppingCart,
  Timer,
  AlertTriangle,
  Lightbulb,
  Flame,
  BellRing,
  CheckCircle2,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useFriggo } from "@/contexts/FriggoContext";
import { useLanguage } from "@/contexts/LanguageContext";

interface RecipeDetailProps {
  recipe: Recipe | null;
  open: boolean;
  onClose: () => void;
}

const SAFETY_TIPS: Record<string, string[]> = {
  Carnes: [
    "🌡️ Carne bovina deve atingir 71°C internamente",
    "🔪 Use tábuas separadas para carne crua e legumes",
    "🧼 Lave bem as mãos antes e após manusear carne crua",
    "❄️ Nunca descongele carne em temperatura ambiente",
  ],
  Aves: [
    "🌡️ Frango deve atingir 74°C internamente — sem cor rosada",
    "🔪 Nunca corte frango cru na mesma tábua dos legumes",
    "🧼 Higienize todos os utensílios após contato com frango cru",
    "⏱️ Não deixe frango cozido fora da geladeira por mais de 2h",
  ],
  Peixes: [
    "🌡️ Peixes devem ser opacos e soltar facilmente ao garfo",
    "🧊 Mantenha o peixe gelado até o momento do preparo",
    "🔪 Limpe bem qualquer superfície que tocou peixe cru",
  ],
  Massas: [
    "💧 Use bastante água fervente e sal para cozinhar massas",
    "⏱️ Cozinhe al dente — a massa ainda cozinha no molho",
    "🍲 Reserve a água do cozimento para ajustar o molho",
  ],
  default: [
    "🔥 Mantenha a chama sob controle",
    "🧼 Lave as mãos antes de cozinhar",
    "🥄 Prove durante o cozimento para ajustar temperos",
    "⚠️ Cuidado com panelas quentes — use pegadores",
  ],
};

const DONENESS_TIPS: Record<string, string> = {
  Carnes: "🥩 Ponto: Ao espetar a carne com um garfo, o suco deve sair levemente rosado (ao ponto) ou transparente (bem passado).",
  Aves: "🍗 Ponto: Espete a parte mais grossa — o suco deve sair transparente e a carne sem cor rosada.",
  Peixes: "🐟 Ponto: A carne deve estar opaca e separar em lascas ao toque do garfo.",
  Massas: "🍝 Ponto al dente: Corte um pedaço — deve ter um pequeno ponto branco no centro.",
  Risotos: "🍚 Ponto: O grão deve estar macio por fora e levemente firme por dentro, cremoso e fluido.",
  Bolos: "🎂 Ponto: Espete um palito no centro — se sair limpo, está pronto.",
  default: "✅ Verifique a textura, cor e aroma durante o cozimento para garantir que está no ponto certo.",
};

const PAN_TIPS: Record<string, string> = {
  Carnes: "🍳 Use frigideira de fundo grosso (ferro fundido ou aço inox) para selar bem a carne.",
  Aves: "🥘 Para assar: forma de vidro ou alumínio. Para fritar: panela funda com óleo quente.",
  Massas: "🫕 Use panela alta e larga com bastante água — pelo menos 1L para cada 100g de massa.",
  "Sopas e Caldos": "🥣 Panela de pressão reduz o tempo em até 70%. Panelão comum exige fogo baixo e paciência.",
  Risotos: "🍲 Frigideira larga ou panela de bordas baixas para melhor evaporação e cremosidade.",
  Bolos: "🎂 Unte e enfarinhe a fôrma. Coloque na grade central do forno pré-aquecido.",
  default: "🥄 Escolha a panela certa para o tipo de preparo: frigideira para selar, panela funda para cozinhar.",
};

const RECIPE_EMOJI: Record<string, string> = {
  Carnes: "🥩", Aves: "🍗", Peixes: "🐟", Massas: "🍝", Risotos: "🍚",
  Saladas: "🥗", Vegetariano: "🥦", Vegano: "🌱", "Sopas e Caldos": "🍲",
  Doces: "🍮", Bolos: "🎂", Pães: "🍞", "Café da Manhã": "☕",
  Fitness: "💪", Lanches: "🥪", "Cozinha Asiática": "🥢",
  "Comida Mexicana": "🌮", Bebidas: "🥤", Churrasco: "🔥",
  Grelhados: "🔥", "Frutos do Mar": "🦐",
};

export function RecipeDetail({ recipe, open, onClose }: RecipeDetailProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [cookingMode, setCookingMode] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerInput, setTimerInput] = useState("");
  const [showSafety, setShowSafety] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { items, addToShoppingList } = useFriggo();
  const { language } = useLanguage();

  useEffect(() => {
    if (timerRunning && timerSeconds > 0) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((s) => {
          if (s <= 1) {
            clearInterval(timerRef.current!);
            setTimerRunning(false);
            try {
              const ctx = new AudioContext();
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.frequency.value = 880;
              gain.gain.setValueAtTime(0.3, ctx.currentTime);
              osc.start();
              gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
              osc.stop(ctx.currentTime + 1.5);
            } catch {}
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification("⏰ Timer do Friggo", {
                body: `Tempo esgotado para: ${recipe?.name ?? "receita"}`,
                icon: "/icons/icon-192.png",
              });
            }
            toast.success(`⏰ Timer finalizado! ${recipe?.name ?? ""}`);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [timerRunning]);

  if (!recipe) return null;

  const missingIngredients = recipe.ingredients.filter((ingredient) => {
    const ingredientLower = ingredient.toLowerCase();
    return !items.some((item) => ingredientLower.includes(item.name.toLowerCase()));
  });

  const handleAddMissingToShoppingList = async () => {
    const lbl = {
      "pt-BR": { added: "Itens adicionados à lista!", noMissing: "Você já tem todos os ingredientes!" },
      en: { added: "Items added to list!", noMissing: "You already have all ingredients!" },
      es: { added: "¡Artículos añadidos!", noMissing: "¡Ya tienes todos los ingredientes!" },
    };
    const l = lbl[language];
    if (missingIngredients.length === 0) { toast.info(l.noMissing); return; }
    for (const ingredient of missingIngredients) {
      const metadata = getFoodMetadata(ingredient);
      await addToShoppingList({
        name: ingredient, quantity: 1,
        unit: metadata.unit === "un" ? "un" : metadata.unit,
        category: (metadata.category as any) || "pantry",
        store: metadata.category === "hygiene" ? "pharmacy"
          : metadata.category === "vegetable" || metadata.category === "fruit" ? "fair" : "market",
      });
    }
    toast.success(l.added);
  };

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const nextStep = () => {
    if (currentStep < (recipe.instructions ?? []).length - 1) setCurrentStep((p) => p + 1);
  };

  const prevStep = () => { if (currentStep > 0) setCurrentStep((p) => p - 1); };

  const startTimer = () => {
    const mins = parseInt(timerInput) || (recipe.cookTime ?? recipe.prepTime ?? 10);
    setTimerSeconds(mins * 60);
    setTimerRunning(true);
    if ("Notification" in window && Notification.permission !== "granted") Notification.requestPermission();
  };

  const formatTimer = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const instructions = recipe.instructions ?? [];
  const progress = instructions.length > 0 ? (completedSteps.length / instructions.length) * 100 : 0;
  const cat = recipe.category ?? "default";
  const safetyTips = SAFETY_TIPS[cat] ?? SAFETY_TIPS.default;
  const donenessTip = DONENESS_TIPS[cat] ?? DONENESS_TIPS.default;
  const panTip = PAN_TIPS[cat] ?? PAN_TIPS.default;
  const emoji = RECIPE_EMOJI[cat] ?? "🍽️";
  const ptBR = language === "pt-BR";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto p-0 sm:max-w-lg">
        {/* Hero */}
        <div className="relative h-48 bg-gradient-to-br from-primary/20 via-primary/10 to-muted flex items-center justify-center overflow-hidden rounded-t-xl">
          <span className="text-7xl select-none">{emoji}</span>
          {recipe.usesExpiringItems && (
            <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-warning px-3 py-1 text-warning-foreground shadow-sm">
              <Leaf className="h-3.5 w-3.5" />
              <span className="text-xs font-bold">{ptBR ? "Usar hoje" : "Priority"}</span>
            </div>
          )}
          {recipe.category && (
            <div className="absolute right-4 top-4 rounded-full bg-black/30 backdrop-blur-sm px-3 py-1 text-xs font-bold text-white">
              {recipe.category}
            </div>
          )}
        </div>

        <div className="p-5 space-y-4">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold leading-tight">
              {emoji} {recipe.name}
            </DialogTitle>
            {recipe.description && <p className="mt-1 text-sm text-gray-500">{recipe.description}</p>}
          </DialogHeader>

          {/* Stats */}
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2">
              <Clock className="h-4 w-4 text-primary" />
              <div className="flex flex-col leading-none">
                <span className="text-[10px] text-muted-foreground">{ptBR ? "Preparo" : "Prep"}</span>
                <span className="text-sm font-semibold">{recipe.prepTime} min</span>
              </div>
            </div>
            {recipe.cookTime && (
              <div className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2">
                <Flame className="h-4 w-4 text-orange-500" />
                <div className="flex flex-col leading-none">
                  <span className="text-[10px] text-muted-foreground">{ptBR ? "Cozimento" : "Cook"}</span>
                  <span className="text-sm font-semibold">{recipe.cookTime} min</span>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2">
              <Users className="h-4 w-4 text-primary" />
              <div className="flex flex-col leading-none">
                <span className="text-[10px] text-muted-foreground">{ptBR ? "Porções" : "Serves"}</span>
                <span className="text-sm font-semibold">{recipe.servings || 2}</span>
              </div>
            </div>
            {recipe.difficulty && (
              <div className={cn("flex items-center gap-2 rounded-xl px-3 py-2",
                recipe.difficulty === "fácil" ? "bg-green-100 dark:bg-green-900/30"
                  : recipe.difficulty === "médio" ? "bg-amber-100 dark:bg-amber-900/30"
                  : "bg-red-100 dark:bg-red-900/30"
              )}>
                <span className={cn("text-sm font-bold",
                  recipe.difficulty === "fácil" ? "text-green-600"
                    : recipe.difficulty === "médio" ? "text-amber-600" : "text-red-600"
                )}>
                  {recipe.difficulty === "fácil" ? "⭐ Fácil" : recipe.difficulty === "médio" ? "⭐⭐ Médio" : "⭐⭐⭐ Avançado"}
                </span>
              </div>
            )}
          </div>

          {missingIngredients.length > 0 && (
            <Button onClick={handleAddMissingToShoppingList} variant="outline"
              className="w-full gap-2 rounded-xl py-5 border-warning/30 text-warning hover:bg-warning/10">
              <ShoppingCart className="h-4 w-4" />
              {ptBR ? `Adicionar ${missingIngredients.length} faltante(s) à lista` : `Add ${missingIngredients.length} missing to list`}
            </Button>
          )}

          <Button onClick={() => setCookingMode(!cookingMode)} variant={cookingMode ? "default" : "outline"}
            className="w-full gap-2 rounded-xl py-5">
            {cookingMode
              ? <><Pause className="h-4 w-4" />{ptBR ? "Sair do Modo Cozinha" : "Exit Cooking Mode"}</>
              : <><Play className="h-4 w-4" />{ptBR ? "🍳 Iniciar Modo Cozinha" : "🍳 Start Cooking Mode"}</>
            }
          </Button>

          {/* Timer */}
          <div className="rounded-2xl border border-orange-200 dark:border-orange-800/40 bg-orange-50 dark:bg-orange-950/20 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Timer className="h-4 w-4 text-orange-500" />
              <span className="font-bold text-sm">{ptBR ? "⏱ Timer de Cozimento" : "⏱ Cooking Timer"}</span>
            </div>
            {timerRunning || timerSeconds > 0 ? (
              <div className="text-center space-y-3">
                <div className={cn("text-4xl font-mono font-bold",
                  timerSeconds <= 30 ? "text-red-500 animate-pulse" : "text-orange-500"
                )}>{formatTimer(timerSeconds)}</div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setTimerRunning((v) => !v)} className="flex-1 rounded-xl">
                    {timerRunning ? <><Pause className="h-4 w-4 mr-1" />{ptBR ? "Pausar" : "Pause"}</> : <><Play className="h-4 w-4 mr-1" />{ptBR ? "Retomar" : "Resume"}</>}
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => { setTimerSeconds(0); setTimerRunning(false); }}
                    className="flex-1 rounded-xl text-destructive border-destructive/30">
                    {ptBR ? "Resetar" : "Reset"}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex gap-2">
                <input type="number" min="1" max="240"
                  placeholder={`${recipe.cookTime ?? recipe.prepTime ?? 10} min`}
                  value={timerInput} onChange={(e) => setTimerInput(e.target.value)}
                  className="h-10 w-24 rounded-xl border border-orange-200 dark:border-orange-800 bg-white dark:bg-card text-center text-sm font-bold focus:outline-none focus:ring-2 focus:ring-orange-400 px-2"
                />
                <Button onClick={startTimer} className="flex-1 rounded-xl bg-orange-500 hover:bg-orange-600 text-white gap-2">
                  <BellRing className="h-4 w-4" />
                  {ptBR ? "Iniciar Timer" : "Start Timer"}
                </Button>
              </div>
            )}
          </div>

          {/* Cooking Mode */}
          {cookingMode ? (
            <div className="space-y-4">
              <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                <div className="absolute left-0 top-0 h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-center text-sm text-gray-500">
                {ptBR ? "Passo" : "Step"} {currentStep + 1} {ptBR ? "de" : "of"} {instructions.length}
              </p>
              <div className="rounded-2xl bg-primary/5 border border-primary/20 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {currentStep + 1}
                </div>
                <p className="text-base font-medium leading-relaxed text-foreground">
                  {instructions[currentStep]}
                </p>
                {currentStep === instructions.length - 1 && (
                  <div className="mt-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 p-3">
                    <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1">
                      <Star className="h-3 w-3" />{ptBR ? "Verificar o Ponto" : "Doneness Check"}
                    </p>
                    <p className="text-xs text-amber-700 dark:text-amber-300">{donenessTip}</p>
                  </div>
                )}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={prevStep} disabled={currentStep === 0} className="flex-1 rounded-xl py-5">
                  <ArrowLeft className="mr-2 h-4 w-4" />{ptBR ? "Anterior" : "Back"}
                </Button>
                <Button onClick={() => { toggleStep(currentStep); nextStep(); }} className="flex-1 rounded-xl py-5"
                  disabled={currentStep === instructions.length - 1 && completedSteps.includes(currentStep)}>
                  {currentStep === instructions.length - 1
                    ? <><Check className="mr-2 h-4 w-4" />{ptBR ? "Concluir 🎉" : "Finish 🎉"}</>
                    : <>{ptBR ? "Próximo" : "Next"}<ArrowRight className="ml-2 h-4 w-4" /></>
                  }
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Ingredients */}
              <section>
                <h3 className="mb-3 text-base font-bold">🛒 {ptBR ? "Ingredientes" : "Ingredients"}</h3>
                <div className="space-y-2">
                  {recipe.ingredients.map((ingredient, index) => (
                    <div key={index} className={cn("flex items-center gap-3 rounded-xl px-4 py-3",
                      missingIngredients.includes(ingredient)
                        ? "bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30"
                        : "bg-muted/50"
                    )}>
                      {missingIngredients.includes(ingredient)
                        ? <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        : <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />}
                      <span className="text-sm font-medium text-foreground flex-1">{ingredient}</span>
                      {missingIngredients.includes(ingredient) && (
                        <span className="text-[10px] font-bold text-amber-600 bg-amber-100 dark:bg-amber-900/30 px-2 py-0.5 rounded-full">
                          {ptBR ? "falta" : "missing"}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Cookware tip */}
              <div className="rounded-2xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/30 p-4">
                <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-1 flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5" />{ptBR ? "Utensílios recomendados" : "Recommended cookware"}
                </p>
                <p className="text-xs text-blue-700 dark:text-blue-300">{panTip}</p>
              </div>

              {/* Instructions */}
              <section>
                <h3 className="mb-3 text-base font-bold">👨‍🍳 {ptBR ? "Modo de Preparo" : "Instructions"}</h3>
                <div className="space-y-3">
                  {instructions.map((instruction, index) => (
                    <div key={index} onClick={() => toggleStep(index)}
                      className={cn("flex cursor-pointer gap-3 rounded-xl border p-4 transition-all active:scale-[0.99]",
                        completedSteps.includes(index) ? "border-primary/30 bg-primary/5" : "border-border bg-card hover:border-primary/20"
                      )}>
                      <div className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                        completedSteps.includes(index) ? "bg-primary text-primary-foreground" : "bg-muted text-gray-500"
                      )}>
                        {completedSteps.includes(index) ? <Check className="h-4 w-4" /> : index + 1}
                      </div>
                      <p className={cn("text-sm leading-relaxed",
                        completedSteps.includes(index) ? "text-gray-500 line-through" : "text-foreground"
                      )}>{instruction}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Doneness tip */}
              <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30 p-4">
                <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" />{ptBR ? "Ponto de Cozimento" : "Doneness Check"}
                </p>
                <p className="text-xs text-amber-700 dark:text-amber-300">{donenessTip}</p>
              </div>

              {/* Safety tips */}
              <div className="rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/30 p-4">
                <button onClick={() => setShowSafety((v) => !v)} className="flex w-full items-center justify-between">
                  <p className="text-xs font-bold text-red-700 dark:text-red-400 flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5" />⚠️ {ptBR ? "Dicas de Segurança" : "Safety Tips"}
                  </p>
                  <span className="text-xs text-red-500/70">{showSafety ? "▲" : "▼"}</span>
                </button>
                {showSafety && (
                  <ul className="mt-2 space-y-1.5">
                    {safetyTips.map((tip, i) => (
                      <li key={i} className="text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
                        <span className="shrink-0 mt-0.5">•</span>{tip}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {recipe.tips && recipe.tips.length > 0 && (
                <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/30 p-4">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2 flex items-center gap-1">
                    <Lightbulb className="h-3.5 w-3.5" />✨ {ptBR ? "Dicas do Chef" : "Chef's Tips"}
                  </p>
                  <ul className="space-y-1.5">
                    {recipe.tips.map((tip, i) => (
                      <li key={i} className="text-xs text-emerald-700 dark:text-emerald-300 flex items-start gap-2">
                        <span className="shrink-0">✨</span>{tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
