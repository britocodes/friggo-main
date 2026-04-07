import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Check, ArrowRight, Sparkles, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export default function CheckoutSuccessPage() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { user } = useAuth();
  const { refreshSubscription } = useSubscription();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);

  const sessionId = searchParams.get("session_id");

  const labels = {
    "pt-BR": {
      success: "✨ Pagamento Confirmado!",
      subtitle: "Sua assinatura foi ativada com sucesso",
      sessionId: "ID da Sessão",
      thanks: "Obrigado por se inscrever!",
      features: "Você agora tem acesso a:",
      allFeatures: "todos os recursos premium",
      actions: "O que fazer agora?",
      exploreApp: "Explorar o App",
      goHome: "Voltar para Home",
      backPlans: "Ver Meus Planos",
      contact: "Dúvidas? Entre em contato com suporte@friggo.app"
    },
    en: {
      success: "✨ Payment Confirmed!",
      subtitle: "Your subscription has been activated successfully",
      sessionId: "Session ID",
      thanks: "Thank you for subscribing!",
      features: "You now have access to:",
      allFeatures: "all premium features",
      actions: "What to do next?",
      exploreApp: "Explore the App",
      goHome: "Go to Home",
      backPlans: "View My Subscriptions",
      contact: "Questions? Contact support@friggo.app"
    },
    es: {
      success: "✨ ¡Pago Confirmado!",
      subtitle: "Tu suscripción ha sido activada exitosamente",
      sessionId: "ID de Sesión",
      thanks: "¡Gracias por suscribirse!",
      features: "Ahora tienes acceso a:",
      allFeatures: "todas las características premium",
      actions: "¿Qué hacer ahora?",
      exploreApp: "Explorar la App",
      goHome: "Ir a Inicio",
      backPlans: "Ver Mis Suscripciones",
      contact: "¿Preguntas? Contacta con support@friggo.app"
    }
  };

  const l = labels[language] || labels["pt-BR"];

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        setLoading(true);

        // Atualizar subscription do usuário
        await refreshSubscription();

        toast.success(l.thanks);

        // Aguardar um pouco e depois ir para home
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } catch (error) {
        console.error("Erro ao verificar pagamento:", error);
        toast.error("Erro ao ativar assinatura");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      verifyPayment();
    }
  }, [user, refreshSubscription, l.thanks]);

  return (
    <PageTransition
      direction="up"
      className="min-h-screen bg-gradient-to-b from-green-50/50 via-background to-background pb-20"
    >
      <div className="mx-auto max-w-lg px-4 py-8">
        {/* Success Animation */}
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Animated Checkmark */}
          <div className="relative">
            <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse" />
            <div className="relative h-20 w-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
              <Check className="h-10 w-10 text-white" />
            </div>
          </div>

          {/* Main Message */}
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-foreground">{l.success}</h1>
            <p className="text-base text-muted-foreground">{l.subtitle}</p>
          </div>

          {/* Session ID (if available) */}
          {sessionId && (
            <div className="w-full bg-muted/40 rounded-xl p-4 border border-muted">
              <p className="text-xs font-medium text-muted-foreground mb-1">
                {l.sessionId}
              </p>
              <code className="text-xs break-all text-foreground font-mono bg-muted/50 p-2 rounded block">
                {sessionId}
              </code>
            </div>
          )}

          {/* Features List */}
          <div className="w-full space-y-3">
            <p className="text-sm font-bold text-muted-foreground">
              {l.features}
            </p>
            <div className="space-y-2">
              {[
                "🗂️ Itens ilimitados na geladeira",
                "👨‍🍳 Receitas ilimitadas",
                "📋 Lista de compras ilimitada",
                "🔔 Notificações sem restrição",
                "✨ Interface premium completa"
              ].map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-sm text-foreground p-2 bg-green-50/50 dark:bg-green-900/10 rounded-lg"
                >
                  <span className="text-lg">{feature.split(" ")[0]}</span>
                  <span>{feature.substring(feature.indexOf(" ") + 1)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 animate-spin" />
              Ativando sua assinatura...
            </div>
          )}

          {/* Action Buttons */}
          {!loading && (
            <div className="w-full space-y-2">
              <p className="text-xs font-bold text-muted-foreground mb-3">
                {l.actions}
              </p>
              <Button
                onClick={() => navigate("/index")}
                className="w-full h-12 rounded-xl font-bold text-base shadow-lg"
              >
                <Home className="h-5 w-5 mr-2" />
                {l.goHome}
              </Button>
              <Button
                onClick={() => navigate("/plans")}
                variant="outline"
                className="w-full h-12 rounded-xl font-bold text-base"
              >
                <ArrowRight className="h-5 w-5 mr-2" />
                {l.backPlans}
              </Button>
            </div>
          )}

          {/* Support Info */}
          <div className="w-full text-center pt-6 border-t border-muted/50">
            <p className="text-xs text-muted-foreground">{l.contact}</p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
