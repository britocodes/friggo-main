import { useRef, useState } from "react";
import {
  User,
  Trash2,
  History,
  Settings2,
  Package,
  Layout,
  Globe,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Star,
  Zap,
  Crown,
  Edit,
  Mic,
  Refrigerator,
  KeyRound,
  HelpCircle,
  FileText,
  AlertTriangle,
  Sun,
  Moon,
  Monitor
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useFriggo } from "@/contexts/FriggoContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useSubscription, PLAN_DETAILS } from "@/contexts/SubscriptionContext";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PageTransition } from "@/components/PageTransition";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { CurrentPlanBadge } from "../CurrentPlanBadge";
import { VoiceAssistantSettings } from "../VoiceAssistantSettings";
import { FAQSheet } from "../FAQSheet";
import { PrivacySheet } from "../PrivacySheet";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SettingsTab() {
  const { user, signOut } = useAuth();
  const { onboardingData, updateProfile } = useFriggo();
  const { language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { getPlanTier, subscription } = useSubscription();
  const navigate = useNavigate();
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [deleteAccountOpen, setDeleteAccountOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [photoLoading, setPhotoLoading] = useState(false);
  const [smartFridgeEnabled, setSmartFridgeEnabled] = useState(
    onboardingData?.fridgeType === "smart"
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const planTier = getPlanTier();

  const labels: Record<string, any> = {
    "pt-BR": {
      title: "Ajustes",
      profile: "Perfil",
      editProfile: "Editar informações pessoais",
      shortcuts: "Atalhos Rápidos",
      notifications: "Notificações",
      appearance: "Aparência",
      language: "Idioma",
      security: "Segurança",
      history: "Histórico",
      historyDesc: "Atividades recentes",
      garbage: "Lembrete do Lixo",
      garbageDesc: "Dias de coleta",
      report: "Relatórios",
      reportDesc: "Consumo do mês",
      logout: "Sair da conta",
      darkMode: "Modo Escuro",
      plans: "Planos",
      plansDesc: "Veja o que você pode desbloquear",
      trial: "Gratuito",
      premium: "Premium",
      residents: "moradores",
      house: "Casa",
      apartment: "Apartamento",
      madeWith: "Feito com ❤️ para sua casa",
      changePassword: "Alterar Senha",
      changePasswordDesc: "Atualize sua senha de acesso",
      deleteAccount: "Excluir Conta",
      deleteAccountDesc: "Remover permanentemente seus dados",
      faq: "Perguntas Frequentes",
      faqDesc: "Dúvidas sobre o app",
      privacy: "Privacidade",
      privacyDesc: "Política de privacidade",
      helpSupport: "Ajuda & Suporte"
      ,
      updatePhoto: "Atualizar foto",
      smartFridge: "Geladeira inteligente",
      smartFridgeDesc: "Ative para recursos automáticos"
    },
    en: {
      title: "Settings",
      profile: "Profile",
      editProfile: "Edit personal information",
      shortcuts: "Quick Shortcuts",
      notifications: "Notifications",
      appearance: "Appearance",
      language: "Language",
      security: "Security",
      history: "History",
      historyDesc: "Recent activities",
      garbage: "Garbage Reminder",
      garbageDesc: "Collection days",
      report: "Reports",
      reportDesc: "Monthly consumption",
      logout: "Log out",
      darkMode: "Dark Mode",
      plans: "Plans",
      plansDesc: "See what you can unlock",
      trial: "Free",
      premium: "Premium",
      residents: "residents",
      house: "House",
      apartment: "Apartment",
      madeWith: "Made with ❤️ for your home",
      changePassword: "Change Password",
      changePasswordDesc: "Update your access password",
      deleteAccount: "Delete Account",
      deleteAccountDesc: "Permanently remove your data",
      faq: "FAQ",
      faqDesc: "Questions about the app",
      privacy: "Privacy",
      privacyDesc: "Privacy policy",
      helpSupport: "Help & Support"
      ,
      updatePhoto: "Update photo",
      smartFridge: "Smart fridge",
      smartFridgeDesc: "Enable automatic features"
    },
    es: {
      title: "Ajustes",
      profile: "Perfil",
      editProfile: "Editar información personal",
      shortcuts: "Atalhos Rápidos",
      notifications: "Notificaciones",
      appearance: "Apariencia",
      language: "Idioma",
      security: "Seguridad",
      history: "Historial",
      historyDesc: "Actividades recientes",
      garbage: "Recordatorio de Basura",
      garbageDesc: "Días de recolección",
      report: "Informes",
      reportDesc: "Consumo del mes",
      logout: "Cerrar sesión",
      darkMode: "Modo Oscuro",
      plans: "Planes",
      plansDesc: "Mira lo que puedes desbloquear",
      trial: "Gratis",
      premium: "Premium",
      residents: "residentes",
      house: "Casa",
      apartment: "Apartamento",
      madeWith: "Hecho con ❤️ para tu hogar",
      changePassword: "Cambiar Contraseña",
      changePasswordDesc: "Actualiza tu contraseña de acceso",
      deleteAccount: "Eliminar Cuenta",
      deleteAccountDesc: "Eliminar permanentemente tus datos",
      faq: "Preguntas Frecuentes",
      faqDesc: "Dudas sobre la app",
      privacy: "Privacidad",
      privacyDesc: "Política de privacidad",
      helpSupport: "Ayuda & Soporte"
      ,
      updatePhoto: "Actualizar foto",
      smartFridge: "Nevera inteligente",
      smartFridgeDesc: "Activa funciones automáticas"
    }
  };

  const l = labels[language] || labels["en"];
  const homeTypeLabel =
    onboardingData?.homeType === "house" ? l.house : l.apartment;

  const handleAvatarUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error(
        language === "pt-BR"
          ? "Selecione uma imagem válida."
          : language === "es"
            ? "Selecciona una imagen válida."
            : "Select a valid image."
      );
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error(
        language === "pt-BR"
          ? "A imagem deve ter até 2MB."
          : language === "es"
            ? "La imagen debe tener hasta 2MB."
            : "Image must be up to 2MB."
      );
      return;
    }

    setPhotoLoading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64 = reader.result as string;
        await updateProfile({ avatarUrl: base64 });
        toast.success(
          language === "pt-BR"
            ? "Foto atualizada com sucesso!"
            : language === "es"
              ? "¡Foto actualizada!"
              : "Photo updated!"
        );
      } catch (error: any) {
        toast.error(error?.message || "Error");
      } finally {
        setPhotoLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSmartFridgeToggle = async (checked: boolean) => {
    setSmartFridgeEnabled(checked);
    try {
      await updateProfile({ fridgeType: checked ? "smart" : "regular" });
      toast.success(
        language === "pt-BR"
          ? checked
            ? "Geladeira inteligente ativada"
            : "Geladeira inteligente desativada"
          : language === "es"
            ? checked
              ? "Nevera inteligente activada"
              : "Nevera inteligente desactivada"
            : checked
              ? "Smart fridge enabled"
              : "Smart fridge disabled"
      );
    } catch (error: any) {
      setSmartFridgeEnabled(!checked);
      toast.error(error?.message || "Error");
    }
  };

  return (
    <PageTransition
      direction="right"
      className="min-h-screen bg-background pb-32"
    >
      <header className="sticky top-0 z-10 flex items-center justify-between bg-background/80 px-6 py-6 backdrop-blur-md">
        <h1 className="text-2xl font-black text-foreground">{l.title}</h1>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Settings2 className="h-5 w-5" />
        </Button>
      </header>

      <main className="space-y-8 px-6">
        {/* Premium Profile Header */}
        <section
          onClick={() => navigate("/profile")}
          className={cn(
            "group relative flex items-center gap-4 rounded-3xl p-5 border shadow-sm active:scale-[0.98] transition-all cursor-pointer",
            planTier === "premium"
              ? "border-amber-500/30 bg-amber-50/30 dark:bg-amber-950/10"
              : "bg-muted/30 border-white/5"
          )}
        >
          <div className="relative">
            <Avatar className="h-20 w-20 border-2 border-primary/20 shadow-sm">
              <AvatarImage src={onboardingData?.avatarUrl} />
              <AvatarFallback className="bg-primary/5 text-primary text-xl font-black">
                {onboardingData?.name?.substring(0, 2).toUpperCase() ||
                  user?.email?.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="absolute -top-1 -left-1 rounded-full bg-background border border-border p-1.5 text-muted-foreground hover:text-primary transition-colors"
              title={l.updatePhoto}
            >
              <Edit className="h-3.5 w-3.5" />
            </button>
            <div className="absolute -bottom-1 -right-1 rounded-full bg-primary p-1.5 shadow-lg">
              <Star className="h-3 w-3 text-primary-foreground fill-current" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <h2 className="text-xl font-black text-foreground truncate">
                {onboardingData?.name || user?.email?.split("@")[0]}
              </h2>
              <CurrentPlanBadge showUpgradeSheet={false} />
            </div>
            <p className="text-sm font-medium text-gray-500">{l.editProfile}</p>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[10px] font-black uppercase text-primary tracking-wider">
              {onboardingData?.residents || 1} {l.residents} • {homeTypeLabel}
            </div>
          </div>
          <ChevronRight className="h-6 w-6 text-gray-400 group-hover:text-primary transition-colors" />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarUpload}
          />
        </section>

        {/* Quick Shortcuts */}
        <section className="space-y-4">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[2px] px-1">
            <Zap className="h-3.5 w-3.5 inline mr-1 mb-0.5" /> {l.shortcuts}
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate("/activity-history")}
              className="flex flex-col items-start gap-3 rounded-3xl bg-muted/30 p-5 border border-white/5 hover:bg-muted/50 transition-all active:scale-95 text-left"
            >
              <div className="rounded-2xl bg-primary/10 p-3 shadow-inner">
                <History className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-black text-foreground leading-tight">
                  {l.history}
                </p>
                <p className="text-[10px] font-medium text-gray-500">
                  {l.historyDesc}
                </p>
              </div>
            </button>
            <button
              onClick={() => navigate("/garbage-reminder")}
              className="flex flex-col items-start gap-3 rounded-3xl bg-muted/30 p-5 border border-white/5 hover:bg-muted/50 transition-all active:scale-95 text-left"
            >
              <div className="rounded-2xl bg-destructive/10 p-3 shadow-inner">
                <Trash2 className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="font-black text-foreground leading-tight">
                  {l.garbage}
                </p>
                <p className="text-[10px] font-medium text-gray-500">
                  {l.garbageDesc}
                </p>
              </div>
            </button>
            <button
              onClick={() => navigate("/monthly-report")}
              className="flex flex-col items-start gap-3 rounded-3xl bg-muted/30 p-5 border border-white/5 hover:bg-muted/50 transition-all active:scale-95 text-left"
            >
              <div className="rounded-2xl bg-fresh/10 p-3 shadow-inner">
                <Package className="h-6 w-6 text-fresh" />
              </div>
              <div>
                <p className="font-black text-foreground leading-tight">
                  {l.report}
                </p>
                <p className="text-[10px] font-medium text-gray-500">
                  {l.reportDesc}
                </p>
              </div>
            </button>
            <button
              onClick={() => navigate("/plans")}
              className="flex flex-col items-start gap-3 rounded-3xl bg-primary/10 p-5 border border-primary/20 hover:bg-primary/[0.15] transition-all active:scale-95 text-left"
            >
              <div className="rounded-2xl bg-white dark:bg-card p-3 shadow-sm border border-primary/10">
                <Crown className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-black text-primary leading-tight">
                  {l.plans}
                </p>
                <p className="text-[10px] font-medium text-primary/60">
                  {l.plansDesc}
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Preferences */}
        <section className="space-y-4">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[2px] px-1">
            {l.appearance}
          </h3>
          <div className="rounded-3xl bg-muted/30 border border-border/60 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-muted p-2.5">
                  <Layout className="h-5 w-5 text-gray-500" />
                </div>
                <p className="font-black text-foreground">{l.darkMode}</p>
              </div>
              <div className="flex gap-2">
                {(
                  [
                    {
                      value: "light",
                      Icon: Sun,
                      labels: { "pt-BR": "Claro", en: "Light", es: "Claro" }
                    },
                    {
                      value: "dark",
                      Icon: Moon,
                      labels: { "pt-BR": "Escuro", en: "Dark", es: "Oscuro" }
                    },
                    {
                      value: "system",
                      Icon: Monitor,
                      labels: { "pt-BR": "Auto", en: "Auto", es: "Auto" }
                    }
                  ] as const
                ).map(({ value, Icon, labels }) => (
                  <button
                    key={value}
                    onClick={() => setTheme(value as any)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-0.5 h-14 w-14 rounded-2xl text-[9px] font-black transition-all uppercase tracking-wide",
                      theme === value
                        ? "bg-blue-600 text-white shadow-lg ring-2 ring-blue-400 dark:bg-blue-500 dark:ring-blue-300"
                        : "bg-muted text-muted-foreground hover:bg-muted/80 dark:bg-muted/60"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>
                      {labels[language as keyof typeof labels] ?? labels.en}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between px-6 py-5">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-muted p-2.5">
                  <Globe className="h-5 w-5 text-gray-500" />
                </div>
                <p className="font-black text-foreground">{l.language}</p>
              </div>
              <div className="flex gap-2">
                {(
                  [
                    { value: "pt-BR", flag: "🇧🇷", label: "PT" },
                    { value: "en", flag: "🇺🇸", label: "EN" },
                    { value: "es", flag: "🇪🇸", label: "ES" }
                  ] as const
                ).map(({ value, flag, label }) => (
                  <button
                    key={value}
                    onClick={() => setLanguage(value as any)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-0.5 h-14 w-14 rounded-2xl text-[9px] font-black transition-all",
                      language === value
                        ? "bg-blue-600 text-white shadow-lg ring-2 ring-blue-400 dark:bg-blue-500 dark:ring-blue-300"
                        : "bg-muted text-muted-foreground hover:bg-muted/80 dark:bg-muted/60"
                    )}
                  >
                    <span className="text-xl leading-none">{flag}</span>
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="space-y-4">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[2px] px-1 flex items-center gap-1">
            <Zap className="h-3.5 w-3.5 inline" />{" "}
            {language === "pt-BR"
              ? "Integrações"
              : language === "es"
                ? "Integraciones"
                : "Integrations"}
          </h3>
          <div className="rounded-3xl bg-muted/30 border border-border/60 overflow-hidden">
            <button
              onClick={() => setVoiceOpen(true)}
              className="w-full flex items-center justify-between px-6 py-5 border-b border-white/5 hover:bg-muted/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-primary/10 p-2.5">
                  <Mic className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-black text-foreground">
                    {language === "pt-BR"
                      ? "Assistentes de Voz"
                      : language === "es"
                        ? "Asistentes de Voz"
                        : "Voice Assistants"}
                  </p>
                  <p className="text-xs text-gray-500">Alexa, Google, Siri</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors" />
            </button>

            <div className="w-full flex items-center justify-between px-6 py-5 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-primary/10 p-2.5">
                  <Refrigerator className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-black text-foreground">{l.smartFridge}</p>
                  <p className="text-xs text-gray-500">{l.smartFridgeDesc}</p>
                </div>
              </div>
              <Switch
                checked={smartFridgeEnabled}
                onCheckedChange={handleSmartFridgeToggle}
              />
            </div>

          </div>
        </section>

        {/* Help & Support */}
        <section className="space-y-4">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[2px] px-1 flex items-center gap-1">
            <HelpCircle className="h-3.5 w-3.5 inline" /> {l.helpSupport}
          </h3>
          <div className="rounded-3xl bg-muted/30 border border-white/5 overflow-hidden">
            <button
              onClick={() => setFaqOpen(true)}
              className="w-full flex items-center justify-between px-6 py-5 border-b border-white/5 hover:bg-muted/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-primary/10 p-2.5">
                  <HelpCircle className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-black text-foreground">{l.faq}</p>
                  <p className="text-xs text-gray-500">{l.faqDesc}</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors" />
            </button>

            <button
              onClick={() => setPrivacyOpen(true)}
              className="w-full flex items-center justify-between px-6 py-5 hover:bg-muted/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-muted p-2.5">
                  <FileText className="h-5 w-5 text-gray-500" />
                </div>
                <div className="text-left">
                  <p className="font-black text-foreground">{l.privacy}</p>
                  <p className="text-xs text-gray-500">{l.privacyDesc}</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors" />
            </button>
          </div>
        </section>

        {/* Security & Account */}
        <section className="space-y-4">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[2px] px-1">
            {l.security}
          </h3>
          <div className="rounded-3xl bg-muted/30 border border-white/5 overflow-hidden">
            <button
              onClick={() => setChangePasswordOpen(true)}
              className="w-full flex items-center justify-between px-6 py-5 border-b border-white/5 hover:bg-muted/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-muted p-2.5">
                  <KeyRound className="h-5 w-5 text-gray-500" />
                </div>
                <div className="text-left">
                  <p className="font-black text-foreground">
                    {l.changePassword}
                  </p>
                  <p className="text-xs text-gray-500">
                    {l.changePasswordDesc}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors" />
            </button>

            <button
              onClick={() => setDeleteAccountOpen(true)}
              className="w-full flex items-center justify-between px-6 py-5 border-b border-white/5 hover:bg-destructive/5 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-destructive/10 p-2.5">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                </div>
                <div className="text-left">
                  <p className="font-black text-destructive">
                    {l.deleteAccount}
                  </p>
                  <p className="text-xs text-gray-500">{l.deleteAccountDesc}</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-destructive transition-colors" />
            </button>

            <button
              onClick={signOut}
              className="w-full flex items-center justify-between px-6 py-5 hover:bg-destructive/5 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-destructive/10 p-2.5 group-hover:bg-destructive/20 transition-colors text-destructive">
                  <LogOut className="h-5 w-5" />
                </div>
                <p className="font-black text-destructive">{l.logout}</p>
              </div>
            </button>
          </div>
        </section>

        <div className="text-center py-6 pb-12">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[4px]">
            Friggo v2.0.0
          </p>
          <p className="text-xs text-gray-400 mt-2">{l.madeWith}</p>
        </div>
      </main>

      {/* Sheets */}
      <VoiceAssistantSettings
        open={voiceOpen}
        onClose={() => setVoiceOpen(false)}
      />
      <FAQSheet open={faqOpen} onClose={() => setFaqOpen(false)} />
      <PrivacySheet open={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      {/* Change Password Dialog */}
      <Dialog open={changePasswordOpen} onOpenChange={setChangePasswordOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-primary" />
              {l.changePassword}
            </DialogTitle>
            <DialogDescription>
              {language === "pt-BR"
                ? "Digite sua nova senha com pelo menos 6 caracteres."
                : language === "es"
                  ? "Ingresa tu nueva contraseña con al menos 6 caracteres."
                  : "Enter your new password with at least 6 characters."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>
                {language === "pt-BR"
                  ? "Nova senha"
                  : language === "es"
                    ? "Nueva contraseña"
                    : "New password"}
              </Label>
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            <div className="space-y-2">
              <Label>
                {language === "pt-BR"
                  ? "Confirmar senha"
                  : language === "es"
                    ? "Confirmar contraseña"
                    : "Confirm password"}
              </Label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setChangePasswordOpen(false);
                setNewPassword("");
                setConfirmPassword("");
              }}
            >
              {language === "pt-BR"
                ? "Cancelar"
                : language === "es"
                  ? "Cancelar"
                  : "Cancel"}
            </Button>
            <Button
              disabled={
                passwordLoading ||
                newPassword.length < 6 ||
                newPassword !== confirmPassword
              }
              onClick={async () => {
                setPasswordLoading(true);
                try {
                  const { error } = await supabase.auth.updateUser({
                    password: newPassword
                  });
                  if (error) throw error;
                  toast.success(
                    language === "pt-BR"
                      ? "Senha alterada com sucesso!"
                      : language === "es"
                        ? "¡Contraseña cambiada!"
                        : "Password changed!"
                  );
                  setChangePasswordOpen(false);
                  setNewPassword("");
                  setConfirmPassword("");
                } catch (error: any) {
                  toast.error(error.message || "Error");
                } finally {
                  setPasswordLoading(false);
                }
              }}
            >
              {passwordLoading
                ? "..."
                : language === "pt-BR"
                  ? "Salvar"
                  : language === "es"
                    ? "Guardar"
                    : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Account Dialog */}
      <Dialog open={deleteAccountOpen} onOpenChange={setDeleteAccountOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              {l.deleteAccount}
            </DialogTitle>
            <DialogDescription>
              {language === "pt-BR"
                ? 'Esta ação é irreversível. Todos os seus dados serão perdidos. Digite "EXCLUIR" para confirmar.'
                : language === "es"
                  ? 'Esta acción es irreversible. Todos tus datos se perderán. Escribe "ELIMINAR" para confirmar.'
                  : 'This action is irreversible. All your data will be lost. Type "DELETE" to confirm.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <Input
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder={
                language === "pt-BR"
                  ? "EXCLUIR"
                  : language === "es"
                    ? "ELIMINAR"
                    : "DELETE"
              }
              className="border-destructive/50 focus:border-destructive"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDeleteAccountOpen(false);
                setDeleteConfirmText("");
              }}
            >
              {language === "pt-BR"
                ? "Cancelar"
                : language === "es"
                  ? "Cancelar"
                  : "Cancel"}
            </Button>
            <Button
              variant="destructive"
              disabled={
                (language === "pt-BR" && deleteConfirmText !== "EXCLUIR") ||
                (language === "es" && deleteConfirmText !== "ELIMINAR") ||
                (language === "en" && deleteConfirmText !== "DELETE")
              }
              onClick={async () => {
                try {
                  // Delete user data first
                  if (user) {
                    await supabase
                      .from("items")
                      .delete()
                      .eq("user_id", user.id);
                    await supabase
                      .from("shopping_items")
                      .delete()
                      .eq("user_id", user.id);
                    await supabase
                      .from("saved_recipes")
                      .delete()
                      .eq("user_id", user.id);
                    await supabase
                      .from("subscriptions")
                      .delete()
                      .eq("user_id", user.id);
                    await supabase
                      .from("profiles")
                      .delete()
                      .eq("user_id", user.id);
                  }
                  await signOut();
                  toast.success(
                    language === "pt-BR"
                      ? "Conta excluída."
                      : language === "es"
                        ? "Cuenta eliminada."
                        : "Account deleted."
                  );
                } catch (error: any) {
                  toast.error(error.message || "Error");
                }
              }}
            >
              {language === "pt-BR"
                ? "Excluir Conta"
                : language === "es"
                  ? "Eliminar Cuenta"
                  : "Delete Account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageTransition>
  );
}
