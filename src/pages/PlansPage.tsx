import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSubscription, PLAN_DETAILS } from "@/contexts/SubscriptionContext";
import { useAuth } from "@/hooks/useAuth";
import {
  ArrowLeft,
  Check,
  Sparkles,
  Crown,
  Zap,
  ShieldCheck,
  Package,
  Star,
  CreditCard,
  Loader2,
  History,
  ShoppingBag
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/PageTransition";
import StripeCheckout from "@/components/StripeCheckout";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useIsMobile } from "@/hooks/use-mobile";

export default function PlansPage() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { language } = useLanguage();
  const { user, loading: authLoading, requireAuth } = useAuth();
  const { subscription, openCustomerPortal, getPlanTier, loading } =
    useSubscription();
  const currentTier = getPlanTier();
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const [portalLoading, setPortalLoading] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{
    id: string;
    name: string;
    price: string;
  } | null>(null);

  // Verificar autenticação
  useEffect(() => {
    if (!authLoading) {
      requireAuth();
    }
  }, [authLoading, requireAuth]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <Sparkles className="h-10 w-10 text-primary animate-pulse mb-4" />
        <p className="text-sm font-medium text-muted-foreground">
          Carregando planos...
        </p>
      </div>
    );
  }

  if (!user) {
    return null; // AuthGuard vai redirecionar
  }

  const labels = {
    "pt-BR": {
      title: "Escolha seu Plano",
      subtitle: "Desbloqueie todo o potencial do Friggo",
      popular: "Mais Popular",
      current: "Seu plano atual",
      upgrade: "Assinar Agora",
      freeTrial: "Plano Grátis",
      freeDesc: "Experimente as funcionalidades básicas.",
      monthly: "/mês",
      cancel: "Cancele a qualquer momento.",
      secure: "Pagamentos processados de forma segura.",
      paymentMethods: "Métodos de pagamento aceitos",
      googlePay: "Google Pay",
      applePay: "Apple Pay",
      cards: "Cartões",
      manageSub: "Gerenciar Assinatura",
      opening: "Abrindo...",
      redirecting: "Redirecionando..."
    },
    en: {
      title: "Choose your Plan",
      subtitle: "Unlock the full potential of Friggo",
      popular: "Most Popular",
      current: "Your current plan",
      upgrade: "Subscribe Now",
      freeTrial: "Free Plan",
      freeDesc: "Try out the basic features.",
      monthly: "/month",
      cancel: "Cancel anytime.",
      secure: "Payments processed securely.",
      paymentMethods: "Accepted payment methods",
      googlePay: "Google Pay",
      applePay: "Apple Pay",
      cards: "Cards",
      manageSub: "Manage Subscription",
      opening: "Opening...",
      redirecting: "Redirecting..."
    },
    es: {
      title: "Elige tu Plan",
      subtitle: "Desbloquea todo el potencial de Friggo",
      popular: "Más Popular",
      current: "Tu plan actual",
      upgrade: "Suscribirse Ahora",
      freeTrial: "Plan Gratis",
      freeDesc: "Prueba las funcionalidades básicas.",
      monthly: "/mes",
      cancel: "Cancela cuando quieras.",
      secure: "Pagos procesados de forma segura.",
      paymentMethods: "Métodos de pago aceitos",
      googlePay: "Google Pay",
      applePay: "Apple Pay",
      cards: "Tarjetas",
      manageSub: "Gestionar Suscripción",
      opening: "Abriendo...",
      redirecting: "Redirigiendo..."
    }
  };

  const l = labels[language] || labels["pt-BR"];

  const plans = [
    {
      id: "basic",
      name: "Básico",
      price: "R$ 9,99",
      priceNum: 9.99,
      description:
        language === "pt-BR" ? "20 itens na geladeira" : "20 items in fridge",
      icon: <ShoppingBag className="h-6 w-6 text-primary" />,
      color: "blue",
      features: PLAN_DETAILS.basic.features,
      isPopular: false,
      tier: "basic" as const
    },
    {
      id: "standard",
      name: "Padrão",
      price: "R$ 19,99",
      priceNum: 19.99,
      description:
        language === "pt-BR" ? "60 itens na geladeira" : "60 items in fridge",
      icon: <Sparkles className="h-6 w-6 text-primary" />,
      color: "blue",
      features: PLAN_DETAILS.standard.features,
      isPopular: true,
      tier: "standard" as const
    },
    {
      id: "premium",
      name: "Premium",
      price: "R$ 39,99",
      priceNum: 39.99,
      description:
        language === "pt-BR" ? "Itens ilimitados" : "Unlimited items",
      icon: <Crown className="h-6 w-6 text-amber-500" />,
      color: "amber",
      features: PLAN_DETAILS.premium.features,
      isPopular: false,
      tier: "premium" as const
    }
  ];

  const handleSubscribe = async (planId: string) => {
    // Abrir checkout diretamente
    const plan = plans.find((p) => p.id === planId);
    if (plan) {
      setSelectedPlan({
        id: planId,
        name: plan.name,
        price: plan.price
      });
      setShowCheckout(true);
    }
  };

  const handleManageSubscription = async () => {
    setPortalLoading(true);
    try {
      await openCustomerPortal();
    } catch (error) {
      toast.error(
        language === "pt-BR"
          ? "Erro ao abrir portal de gerenciamento."
          : "Error opening management portal."
      );
    } finally {
      setPortalLoading(false);
    }
  };

  const isCurrentPlan = (planId: string) => subscription?.plan === planId;

  return (
    <PageTransition
      direction="left"
      className="min-h-screen bg-background pb-32"
    >
      <header className="sticky top-0 z-50 flex items-center gap-3 bg-background/80 px-4 py-4 backdrop-blur-md">
        <button
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-muted active:scale-95 transition-all"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-black text-foreground">{l.title}</h1>
          <p className="text-xs text-muted-foreground">{l.subtitle}</p>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 py-4 space-y-6">
        {/* Free Plan Card */}
        <div
          className={cn(
            "relative flex flex-col gap-3 rounded-2xl p-5 border transition-all",
            subscription?.plan === "free"
              ? "border-primary/30 bg-primary/5"
              : "border-gray-200 bg-muted/20 dark:border-white/5"
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 dark:bg-muted">
                <Star className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-black text-foreground">{l.freeTrial}</p>
                <p className="text-xs text-muted-foreground">
                  R$ 0,00{l.monthly}
                </p>
              </div>
            </div>
            {subscription?.plan === "free" && (
              <Badge className="bg-primary/10 text-primary border-none font-bold text-xs">
                {l.current}
              </Badge>
            )}
          </div>
          <ul className="space-y-1.5">
            {PLAN_DETAILS.free.features.map((feat, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Check className="h-4 w-4 text-primary shrink-0" /> {feat}
              </li>
            ))}
          </ul>
        </div>

        {/* Paid Plans */}
        <div className="space-y-4">
          {plans.map((plan) => {
            const isCurrent = isCurrentPlan(plan.id);
            const isAmber = plan.color === "amber";

            return (
              <div
                key={plan.id}
                className={cn(
                  "relative flex flex-col gap-4 rounded-2xl p-6 border-2 transition-all",
                  isAmber
                    ? "border-amber-400/50 bg-amber-50/50 dark:bg-amber-950/10"
                    : plan.isPopular
                    ? "border-primary/60 bg-card shadow-lg shadow-primary/10"
                    : "border-gray-200 bg-card dark:border-white/10"
                )}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3 right-4">
                    <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary-foreground shadow-md">
                      {l.popular}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl",
                        isAmber
                          ? "bg-amber-100 dark:bg-amber-900/30"
                          : "bg-primary/10"
                      )}
                    >
                      {plan.icon}
                    </div>
                    <div>
                      <p
                        className={cn(
                          "font-black text-base",
                          isAmber ? "text-amber-600" : "text-foreground"
                        )}
                      >
                        {plan.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {plan.description}
                      </p>
                    </div>
                  </div>
                  {isCurrent && (
                    <Badge
                      className={cn(
                        "border-none font-bold text-xs",
                        isAmber
                          ? "bg-amber-100 text-amber-700"
                          : "bg-primary/10 text-primary"
                      )}
                    >
                      {l.current}
                    </Badge>
                  )}
                </div>

                <div className="flex items-baseline gap-1">
                  <span
                    className={cn(
                      "text-3xl font-black",
                      isAmber ? "text-amber-600" : "text-foreground"
                    )}
                  >
                    {plan.price}
                  </span>
                  <span className="text-sm font-medium text-muted-foreground">
                    {l.monthly}
                  </span>
                </div>

                <ul className="space-y-2">
                  {plan.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm font-medium text-foreground"
                    >
                      <Check
                        className={cn(
                          "h-4 w-4 shrink-0",
                          isAmber ? "text-amber-500" : "text-primary"
                        )}
                      />
                      {feat}
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={isCurrent || checkoutLoading === plan.id}
                  className={cn(
                    "w-full h-14 rounded-xl text-base font-black shadow-md transition-all",
                    isAmber ? "bg-amber-500 hover:bg-amber-600 text-white" : ""
                  )}
                  variant={isAmber ? "default" : "default"}
                >
                  {checkoutLoading === plan.id ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin mr-2" />{" "}
                      {l.redirecting}
                    </>
                  ) : isCurrent ? (
                    <>
                      <Check className="h-5 w-5 mr-2" /> {l.current}
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-5 w-5 mr-2" /> {l.upgrade}
                    </>
                  )}
                </Button>
              </div>
            );
          })}
        </div>

        {/* Manage Subscription (if has active paid plan) */}
        {subscription && subscription.plan !== "free" && (
          <Button
            variant="outline"
            onClick={handleManageSubscription}
            disabled={portalLoading}
            className="w-full h-12 rounded-xl text-sm font-bold"
          >
            {portalLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" /> {l.opening}
              </>
            ) : (
              l.manageSub
            )}
          </Button>
        )}

        {/* Footer info */}
        <div className="text-center space-y-1 pb-4">
          <p className="text-xs text-muted-foreground">
            {l.cancel}{" "}
            <span className="text-primary font-medium">{l.secure}</span>
          </p>
          <div className="flex items-center justify-center gap-3 mt-2 opacity-60">
            {/* Stripe badge */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <ShieldCheck className="h-3 w-3" />
              Stripe
            </div>
            {/* Google Pay */}
            <svg
              className="h-5 w-auto"
              viewBox="0 0 41 17"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.526 2.635v4.083h2.518c.6 0 1.096-.202 1.488-.605.403-.402.605-.882.605-1.437 0-.544-.202-1.018-.605-1.422-.392-.413-.888-.62-1.488-.62h-2.518zm0 5.52v4.736h-1.504V1.198h3.99c1.013 0 1.873.337 2.582 1.012.72.675 1.08 1.497 1.08 2.466 0 .991-.36 1.819-1.08 2.482-.697.665-1.559.996-2.583.996h-2.485zM27.194 10.6c0 .392.166.718.499.98.332.26.722.391 1.168.391.633 0 1.196-.234 1.692-.701.497-.469.744-1.014.744-1.638-.469-.37-1.123-.555-1.962-.555-.61 0-1.12.148-1.528.442-.409.294-.613.657-.613 1.081m1.946-5.815c1.112 0 1.989.297 2.633.89.642.594.964 1.408.964 2.442v4.932h-1.439v-1.11h-.065c-.622.914-1.45 1.372-2.486 1.372-.882 0-1.621-.262-2.215-.784-.594-.523-.891-1.176-.891-1.96 0-.828.313-1.486.94-1.976s1.463-.735 2.51-.735c.892 0 1.629.163 2.206.49v-.344c0-.522-.207-.966-.621-1.33a2.132 2.132 0 00-1.455-.547c-.84 0-1.504.353-1.995 1.062l-1.324-.834c.73-1.045 1.81-1.568 3.238-1.568"
                fill="#3C4043"
                fillRule="nonzero"
              />
            </svg>
          </div>
        </div>

        {/* Stripe Embedded Checkout */}
        {showCheckout && selectedPlan && (
          <StripeCheckout
            planId={selectedPlan.id}
            planName={selectedPlan.name}
            planPrice={selectedPlan.price}
            onClose={() => setShowCheckout(false)}
            onSuccess={() => {
              // Redirecionar para página de sucesso
              navigate("/checkout/success");
            }}
          />
        )}
      </main>
    </PageTransition>
  );
}
