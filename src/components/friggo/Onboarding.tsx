import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { OnboardingData } from "@/types/friggo";
import { useFriggo } from "@/contexts/FriggoContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Building2,
  Home,
  Users,
  Refrigerator,
  Thermometer,
  Mic,
  ChefHat,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Check
} from "lucide-react";
import { cn } from "@/lib/utils";

const onboardingLabels = {
  "pt-BR": {
    welcome: "Bem-vindo ao FRIGGO",
    tagline: "Tudo o que sua casa precisa, antes de acabar.",
    setupSteps: "Vamos configurar sua casa em poucos passos",
    features: ["Alertas de vencimento", "Receitas IA", "Lista inteligente"],
    whereYouLive: "Onde você mora?",
    helpsPersonalize: "Isso nos ajuda a personalizar sua experiência",
    apartment: "Apartamento",
    house: "Casa",
    howMany: "Quantas pessoas moram?",
    helpsCalc: "Ajuda a calcular o consumo médio",
    person: "pessoa",
    people: "pessoas",
    yourFridge: "Sua geladeira",
    smartIntegrate: "Geladeiras smart podem se integrar ao FRIGGO",
    regular: "Comum",
    smart: "Smart",
    coolingLevel: "Nível de resfriamento",
    coolingLabels: ["Menos frio", "Frio leve", "Normal", "Bem frio", "Máximo"],
    connectAlexa: "Conectar Alexa",
    voiceControl: "Controle por voz",
    yourHabits: "Seus hábitos",
    selectHabits: "Selecione o que combina com você",
    habits: [
      {
        id: "cook-daily",
        label: "Cozinho todos os dias",
        icon: "🍳",
        description: "Preparo refeições diariamente"
      },
      {
        id: "meal-prep",
        label: "Faço marmitas",
        icon: "📦",
        description: "Organizo refeições da semana"
      },
      {
        id: "diet",
        label: "Sigo dieta",
        icon: "🥗",
        description: "Alimentação controlada"
      },
      {
        id: "family",
        label: "Refeições em família",
        icon: "👨‍👩‍👧‍👦",
        description: "Cozinho para todos"
      },
      {
        id: "quick-meals",
        label: "Comidas rápidas",
        icon: "⚡",
        description: "Prefiro praticidade"
      },
      {
        id: "healthy",
        label: "Vida saudável",
        icon: "💪",
        description: "Foco em saúde"
      }
    ],
    allReady: "Tudo pronto!",
    readyDesc: "Sua casa está configurada. Agora é só aproveitar!",
    readyItems: [
      "Alertas de vencimento ativos",
      "Receitas inteligentes prontas",
      "Lista de compras automática"
    ],
    skipSetup: "Pular configuração",
    startSetup: "Começar configuração",
    continue: "Continuar",
    startUsing: "Começar a usar"
  },
  en: {
    welcome: "Welcome to FRIGGO",
    tagline: "Everything your home needs, before it runs out.",
    setupSteps: "Let's set up your home in a few steps",
    features: ["Expiry alerts", "AI Recipes", "Smart list"],
    whereYouLive: "Where do you live?",
    helpsPersonalize: "This helps us personalize your experience",
    apartment: "Apartment",
    house: "House",
    howMany: "How many people live here?",
    helpsCalc: "Helps calculate average consumption",
    person: "person",
    people: "people",
    yourFridge: "Your fridge",
    smartIntegrate: "Smart fridges can integrate with FRIGGO",
    regular: "Regular",
    smart: "Smart",
    coolingLevel: "Cooling level",
    coolingLabels: ["Less cold", "Mild cold", "Normal", "Very cold", "Maximum"],
    connectAlexa: "Connect Alexa",
    voiceControl: "Voice control",
    yourHabits: "Your habits",
    selectHabits: "Select what matches you",
    habits: [
      {
        id: "cook-daily",
        label: "Cook daily",
        icon: "🍳",
        description: "I prepare meals every day"
      },
      {
        id: "meal-prep",
        label: "Meal prep",
        icon: "📦",
        description: "I organize weekly meals"
      },
      {
        id: "diet",
        label: "Follow a diet",
        icon: "🥗",
        description: "Controlled eating"
      },
      {
        id: "family",
        label: "Family meals",
        icon: "👨‍👩‍👧‍👦",
        description: "I cook for everyone"
      },
      {
        id: "quick-meals",
        label: "Quick meals",
        icon: "⚡",
        description: "I prefer convenience"
      },
      {
        id: "healthy",
        label: "Healthy living",
        icon: "💪",
        description: "Focus on health"
      }
    ],
    allReady: "All set!",
    readyDesc: "Your home is configured. Enjoy!",
    readyItems: [
      "Expiry alerts active",
      "Smart recipes ready",
      "Automatic shopping list"
    ],
    skipSetup: "Skip setup",
    startSetup: "Start setup",
    continue: "Continue",
    startUsing: "Start using"
  },
  es: {
    welcome: "Bienvenido a FRIGGO",
    tagline: "Todo lo que tu hogar necesita, antes de que se acabe.",
    setupSteps: "Configuremos tu hogar en pocos pasos",
    features: ["Alertas de vencimiento", "Recetas IA", "Lista inteligente"],
    whereYouLive: "¿Dónde vives?",
    helpsPersonalize: "Esto nos ayuda a personalizar tu experiencia",
    apartment: "Apartamento",
    house: "Casa",
    howMany: "¿Cuántas personas viven?",
    helpsCalc: "Ayuda a calcular el consumo promedio",
    person: "persona",
    people: "personas",
    yourFridge: "Tu nevera",
    smartIntegrate: "Las neveras smart se integran con FRIGGO",
    regular: "Común",
    smart: "Smart",
    coolingLevel: "Nivel de enfriamiento",
    coolingLabels: ["Menos frío", "Frío leve", "Normal", "Muy frío", "Máximo"],
    connectAlexa: "Conectar Alexa",
    voiceControl: "Control por voz",
    yourHabits: "Tus hábitos",
    selectHabits: "Selecciona lo que va contigo",
    habits: [
      {
        id: "cook-daily",
        label: "Cocino todos los días",
        icon: "🍳",
        description: "Preparo comidas diariamente"
      },
      {
        id: "meal-prep",
        label: "Preparo comidas",
        icon: "📦",
        description: "Organizo comidas de la semana"
      },
      {
        id: "diet",
        label: "Sigo dieta",
        icon: "🥗",
        description: "Alimentación controlada"
      },
      {
        id: "family",
        label: "Comidas en familia",
        icon: "👨‍👩‍👧‍👦",
        description: "Cocino para todos"
      },
      {
        id: "quick-meals",
        label: "Comidas rápidas",
        icon: "⚡",
        description: "Prefiero practicidad"
      },
      {
        id: "healthy",
        label: "Vida saludable",
        icon: "💪",
        description: "Foco en salud"
      }
    ],
    allReady: "¡Todo listo!",
    readyDesc: "Tu hogar está configurado. ¡A disfrutar!",
    readyItems: [
      "Alertas de vencimiento activos",
      "Recetas inteligentes listas",
      "Lista de compras automática"
    ],
    skipSetup: "Omitir configuración",
    startSetup: "Iniciar configuración",
    continue: "Continuar",
    startUsing: "Comenzar a usar"
  }
};

const steps = [
  "welcome",
  "homeType",
  "residents",
  "fridgeType",
  "habits",
  "complete"
];

export function Onboarding() {
  const { completeOnboarding } = useFriggo();
  const { language } = useLanguage();
  const l = onboardingLabels[language];
  const [currentStep, setCurrentStep] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [data, setData] = useState<Partial<OnboardingData>>({
    homeType: "apartment",
    residents: 2,
    fridgeType: "regular",
    coolingLevel: 3,
    hasAlexa: false,
    habits: []
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setAnimating(true);
      setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
        setAnimating(false);
      }, 150);
    }
  };
  const handleBack = () => {
    if (currentStep > 0) {
      setAnimating(true);
      setTimeout(() => {
        setCurrentStep((prev) => prev - 1);
        setAnimating(false);
      }, 150);
    }
  };
  const handleComplete = () => completeOnboarding(data as OnboardingData);
  const toggleHabit = (habitId: string) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits?.includes(habitId)
        ? prev.habits.filter((h) => h !== habitId)
        : [...(prev.habits || []), habitId]
    }));
  };
  const handleSkip = () =>
    completeOnboarding({
      homeType: "apartment",
      residents: 2,
      fridgeType: "regular",
      coolingLevel: 3,
      hasAlexa: false,
      habits: []
    });

  const animationClass = cn(
    "transition-all duration-300",
    animating ? "opacity-0 scale-95" : "opacity-100 scale-100"
  );

  const renderStep = () => {
    switch (steps[currentStep]) {
      case "welcome":
        return (
          <div
            className={cn(
              "flex flex-1 flex-col items-center justify-center px-6 text-center",
              animationClass
            )}
          >
            <div className="relative mb-8">
              <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] shadow-sm animate-scale-in">
                <Sparkles className="h-14 w-14 text-primary-foreground" />
              </div>
              <div className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-fresh animate-bounce shadow-sm" />
              <div className="absolute -left-1 -bottom-1 h-4 w-4 rounded-full bg-warning animate-pulse" />
            </div>
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground animate-fade-in">
              {l.welcome}
            </h1>
            <p
              className="mb-2 text-lg font-medium text-primary animate-fade-in"
              style={{ animationDelay: "100ms" }}
            >
              {l.tagline}
            </p>
            <p
              className="text-sm text-gray-500 animate-fade-in"
              style={{ animationDelay: "200ms" }}
            >
              {l.setupSteps}
            </p>
            <div
              className="mt-8 flex flex-wrap justify-center gap-2 animate-fade-in"
              style={{ animationDelay: "300ms" }}
            >
              {l.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"
                >
                  ✓ {feature}
                </span>
              ))}
            </div>
          </div>
        );

      case "homeType":
        return (
          <div
            className={cn(
              "flex flex-1 flex-col justify-center px-6",
              animationClass
            )}
          >
            <h2 className="mb-2 text-2xl font-bold text-foreground">
              {l.whereYouLive}
            </h2>
            <p className="mb-8 text-gray-500">{l.helpsPersonalize}</p>
            <div className="grid grid-cols-2 gap-4">
              {(
                [
                  { type: "apartment", label: l.apartment, icon: Building2 },
                  { type: "house", label: l.house, icon: Home }
                ] as const
              ).map(({ type, label, icon: Ic }) => (
                <button
                  key={type}
                  onClick={() =>
                    setData((prev) => ({ ...prev, homeType: type }))
                  }
                  className={cn(
                    "group flex flex-col items-center gap-4 rounded-md border-2 p-6 transition-all duration-300 active:scale-95",
                    data.homeType === type
                      ? "border-primary bg-primary/10 shadow-sm "
                      : "border-border bg-card hover:border-primary/50 hover:shadow-sm"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-16 w-16 items-center justify-center rounded-md transition-all",
                      data.homeType === type
                        ? "bg-primary/20"
                        : "bg-muted group-hover:bg-primary/10"
                    )}
                  >
                    <Ic
                      className={cn(
                        "h-8 w-8 transition-colors",
                        data.homeType === type
                          ? "text-primary"
                          : "text-gray-500 group-hover:text-primary"
                      )}
                    />
                  </div>
                  <span className="font-semibold text-foreground">{label}</span>
                  {data.homeType === type && (
                    <Check className="h-5 w-5 text-primary animate-scale-in" />
                  )}
                </button>
              ))}
            </div>
          </div>
        );

      case "residents":
        return (
          <div
            className={cn(
              "flex flex-1 flex-col justify-center px-6",
              animationClass
            )}
          >
            <h2 className="mb-2 text-2xl font-bold text-foreground">
              {l.howMany}
            </h2>
            <p className="mb-8 text-gray-500">{l.helpsCalc}</p>
            <div className="flex flex-col items-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-md bg-primary/10">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <div className="flex items-center gap-6">
                <button
                  onClick={() =>
                    setData((prev) => ({
                      ...prev,
                      residents: Math.max(1, (prev.residents || 1) - 1)
                    }))
                  }
                  className="flex h-16 w-16 items-center justify-center rounded-md bg-secondary text-2xl font-bold text-secondary-foreground shadow-sm transition-all hover:shadow-sm active:scale-95"
                >
                  −
                </button>
                <div className="flex flex-col items-center px-4">
                  <span className="text-6xl font-bold text-foreground transition-all">
                    {data.residents}
                  </span>
                  <span className="text-gray-500 font-medium">
                    {data.residents === 1 ? l.person : l.people}
                  </span>
                </div>
                <button
                  onClick={() =>
                    setData((prev) => ({
                      ...prev,
                      residents: Math.min(12, (prev.residents || 1) + 1)
                    }))
                  }
                  className="flex h-16 w-16 items-center justify-center rounded-md bg-primary text-2xl font-bold text-primary-foreground shadow-sm transition-all hover:shadow-sm active:scale-95"
                >
                  +
                </button>
              </div>
              <div className="mt-8 flex gap-2">
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    onClick={() =>
                      setData((prev) => ({ ...prev, residents: num }))
                    }
                    className={cn(
                      "h-10 w-10 rounded-md font-semibold transition-all",
                      data.residents === num
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted text-gray-500 hover:bg-secondary"
                    )}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case "fridgeType":
        return (
          <div
            className={cn(
              "flex flex-1 flex-col justify-center px-6",
              animationClass
            )}
          >
            <h2 className="mb-2 text-2xl font-bold text-foreground">
              {l.yourFridge}
            </h2>
            <p className="mb-6 text-gray-500">{l.smartIntegrate}</p>
            <div className="grid grid-cols-2 gap-4">
              {(
                [
                  { type: "regular", label: l.regular, hasSpark: false },
                  { type: "smart", label: l.smart, hasSpark: true }
                ] as const
              ).map(({ type, label, hasSpark }) => (
                <button
                  key={type}
                  onClick={() =>
                    setData((prev) => ({ ...prev, fridgeType: type }))
                  }
                  className={cn(
                    "group flex flex-col items-center gap-3 rounded-md border-2 p-5 transition-all duration-300 active:scale-95",
                    data.fridgeType === type
                      ? "border-primary bg-primary/10 shadow-sm "
                      : "border-border bg-card hover:border-primary/50 hover:shadow-sm"
                  )}
                >
                  <div
                    className={cn(
                      "relative flex h-14 w-14 items-center justify-center rounded-md transition-all",
                      data.fridgeType === type ? "bg-primary/20" : "bg-muted"
                    )}
                  >
                    <Refrigerator
                      className={cn(
                        "h-7 w-7 transition-colors",
                        data.fridgeType === type
                          ? "text-primary"
                          : "text-gray-500"
                      )}
                    />
                    {hasSpark && (
                      <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-warning" />
                    )}
                  </div>
                  <span className="font-semibold text-foreground">{label}</span>
                </button>
              ))}
            </div>
            <div className="mt-6 rounded-md bg-card border border-border p-4">
              <div className="mb-3 flex items-center gap-2">
                <Thermometer className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">
                  {l.coolingLevel}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    onClick={() =>
                      setData((prev) => ({ ...prev, coolingLevel: level }))
                    }
                    className={cn(
                      "flex h-12 flex-1 items-center justify-center rounded-md font-bold transition-all active:scale-95",
                      data.coolingLevel === level
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted text-gray-500 hover:bg-secondary"
                    )}
                  >
                    {level}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-center text-xs text-gray-500">
                {l.coolingLabels[(data.coolingLevel || 3) - 1]}
              </p>
            </div>
            <button
              onClick={() =>
                setData((prev) => ({ ...prev, hasAlexa: !prev.hasAlexa }))
              }
              className={cn(
                "mt-4 flex items-center gap-4 rounded-md border-2 p-4 transition-all active:scale-[0.98]",
                data.hasAlexa
                  ? "border-primary bg-primary/10 shadow-sm"
                  : "border-border bg-card hover:border-primary/50"
              )}
            >
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-md",
                  data.hasAlexa ? "bg-primary/20" : "bg-muted"
                )}
              >
                <Mic
                  className={cn(
                    "h-6 w-6",
                    data.hasAlexa ? "text-primary" : "text-gray-500"
                  )}
                />
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-foreground">
                  {l.connectAlexa}
                </p>
                <p className="text-sm text-gray-500">{l.voiceControl}</p>
              </div>
              <div
                className={cn(
                  "h-6 w-6 rounded-full border-2 transition-all flex items-center justify-center",
                  data.hasAlexa
                    ? "border-primary bg-primary"
                    : "border-muted-foreground"
                )}
              >
                {data.hasAlexa && (
                  <Check className="h-4 w-4 text-primary-foreground" />
                )}
              </div>
            </button>
          </div>
        );

      case "habits":
        return (
          <div className={cn("flex flex-1 flex-col px-6 pt-4", animationClass)}>
            <h2 className="mb-2 text-2xl font-bold text-foreground">
              {l.yourHabits}
            </h2>
            <p className="mb-6 text-gray-500">{l.selectHabits}</p>
            <div className="grid grid-cols-2 gap-3">
              {l.habits.map((habit, index) => (
                <button
                  key={habit.id}
                  onClick={() => toggleHabit(habit.id)}
                  className={cn(
                    "flex flex-col items-start gap-2 rounded-md border-2 p-4 text-left transition-all duration-300 active:scale-95",
                    data.habits?.includes(habit.id)
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border bg-card hover:border-primary/50 hover:shadow-sm"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-2xl">{habit.icon}</span>
                    {data.habits?.includes(habit.id) && (
                      <Check className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {habit.label}
                  </span>
                  <span className="text-xs text-gray-500">
                    {habit.description}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );

      case "complete":
        return (
          <div
            className={cn(
              "flex flex-1 flex-col items-center justify-center px-6 text-center",
              animationClass
            )}
          >
            <div className="relative mb-8 animate-scale-in">
              <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] shadow-sm ">
                <ChefHat className="h-14 w-14 text-primary-foreground" />
              </div>
              <div className="absolute -right-2 top-0 text-3xl animate-bounce">
                🎉
              </div>
            </div>
            <h1 className="mb-3 text-3xl font-bold text-foreground animate-fade-in">
              {l.allReady}
            </h1>
            <p
              className="mb-8 text-lg text-gray-500 animate-fade-in"
              style={{ animationDelay: "100ms" }}
            >
              {l.readyDesc}
            </p>
            <div
              className="space-y-3 animate-fade-in"
              style={{ animationDelay: "200ms" }}
            >
              {l.readyItems.map((text, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-md bg-card border border-border px-4 py-3"
                >
                  <span
                    className={cn(
                      "text-lg font-bold",
                      i === 0
                        ? "text-fresh"
                        : i === 1
                          ? "text-primary"
                          : "text-warning"
                    )}
                  >
                    ✓
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={cn(
        "flex min-h-screen flex-col bg-background transition-opacity duration-500",
        mounted ? "opacity-100" : "opacity-0"
      )}
    >
      {currentStep > 0 && currentStep < steps.length - 1 && (
        <div className="absolute top-4 right-4 z-10 pt-safe">
          <button
            onClick={handleSkip}
            className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
          >
            {l.skipSetup}
          </button>
        </div>
      )}
      {currentStep > 0 && currentStep < steps.length - 1 && (
        <div className="px-6 pt-safe">
          <div className="flex justify-center gap-2 py-4">
            {steps.slice(1, -1).map((_, index) => (
              <div
                key={index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  index < currentStep
                    ? "w-10 bg-primary"
                    : index === currentStep - 1
                      ? "w-10 bg-primary/50"
                      : "w-6 bg-muted"
                )}
              />
            ))}
          </div>
        </div>
      )}
      {renderStep()}
      <div className="p-6 pb-safe">
        {currentStep === steps.length - 1 ? (
          <Button
            onClick={handleComplete}
            className="w-full h-14 rounded-md text-base font-bold shadow-sm transition-all active:scale-[0.98]"
            size="lg"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            {l.startUsing}
          </Button>
        ) : (
          <div className="flex gap-3">
            {currentStep > 0 && (
              <Button
                onClick={handleBack}
                variant="outline"
                size="lg"
                className="h-14 px-5 rounded-md transition-all active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
            )}
            <Button
              onClick={handleNext}
              className="flex-1 h-14 rounded-md text-base font-bold shadow-sm transition-all active:scale-[0.98]"
              size="lg"
            >
              {currentStep === 0 ? l.startSetup : l.continue}
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
