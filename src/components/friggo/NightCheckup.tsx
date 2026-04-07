import { useState } from "react";
import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFriggo } from "@/contexts/FriggoContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Moon,
  Minus,
  Trash2,
  UtensilsCrossed,
  Check,
  Camera,
  Bell,
  BellOff,
  Settings,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface NightCheckupProps {
  open: boolean;
  onClose: () => void;
}

interface CheckupAction {
  itemId: string;
  action: "consumed" | "cooked" | "discarded";
  quantity: number;
}

  const STORAGE_KEY_TIME = "friggo_checkup_time";
  const STORAGE_KEY_NOTIFY = "friggo_checkup_notify";

  function scheduleNotification(hour: number, minute: number, message: string) {
    if (!("Notification" in window)) return;
    const now = new Date();
    const target = new Date();
    target.setHours(hour, minute, 0, 0);
    if (target <= now) target.setDate(target.getDate() + 1);
    const delay = target.getTime() - now.getTime();
    // Store timeout id in localStorage so we can track it
    setTimeout(() => {
      if (Notification.permission === "granted") {
        new Notification("🌙 Friggo – Check-up Noturno", {
          body: message,
          icon: "/icons/icon-192.png",
          badge: "/icons/icon-192.png",
        });
      }
    }, delay);
  }

export function NightCheckup({ open, onClose }: NightCheckupProps) {
  const { items, updateItem, removeItem, addItemHistory } = useFriggo();
  const { language } = useLanguage();
  const [actions, setActions] = useState<CheckupAction[]>([]);
  const [customQuantities, setCustomQuantities] = useState<
    Record<string, string>
  >({});
    const [showConfig, setShowConfig] = useState(false);
    const [notifyEnabled, setNotifyEnabled] = useState<boolean>(() => {
      return localStorage.getItem(STORAGE_KEY_NOTIFY) !== "false";
    });
    const [notifyTime, setNotifyTime] = useState<string>(() => {
      return localStorage.getItem(STORAGE_KEY_TIME) || "21:00";
    });
    const [permissionStatus, setPermissionStatus] = useState<NotificationPermission | "unsupported">(
      "Notification" in window ? Notification.permission : "unsupported"
    );

  const labels = {
    "pt-BR": {
      title: "Check-up Noturno",
      subtitle: "O que aconteceu com seus alimentos hoje?",
      takePhoto: "Tirar foto da geladeira",
      noPerishable: "Nenhum item perecível no momento",
      consume: "Consumir",
      cook: "Cozinhar",
      discard: "Descartar",
      action: "ação",
      actions: "ações",
      selected: "selecionadas",
      consumed: "consumidos",
      cooked: "cozinhados",
      discarded: "descartados",
      complete: "Concluir Check-up",
      done: "Check-up concluído!",
        actionsRecorded: "ações registradas.",
        config: "Configurações de Notificação",
        configTitle: "Lembrete Noturno",
        notifyAt: "Notificar às",
        enableNotify: "Ativar notificação",
        disableNotify: "Desativar notificação",
        requestPerm: "Permitir notificações",
        permGranted: "Notificações ativadas!",
        permDenied: "Permissão negada pelo navegador.",
        schedSaved: "Horário salvo! Você será lembrado às ",
        notifyMsg: "Hora de fazer seu check-up noturno! 🥗",
    },
    en: {
      title: "Night Check-up",
      subtitle: "What happened with your food today?",
      takePhoto: "Take a photo of the fridge",
      noPerishable: "No perishable items at the moment",
      consume: "Consume",
      cook: "Cook",
      discard: "Discard",
      action: "action",
      actions: "actions",
      selected: "selected",
      consumed: "consumed",
      cooked: "cooked",
      discarded: "discarded",
      complete: "Complete Check-up",
      done: "Check-up completed!",
        actionsRecorded: "actions recorded.",
        config: "Notification Settings",
        configTitle: "Night Reminder",
        notifyAt: "Notify at",
        enableNotify: "Enable notification",
        disableNotify: "Disable notification",
        requestPerm: "Allow notifications",
        permGranted: "Notifications enabled!",
        permDenied: "Permission denied by browser.",
        schedSaved: "Schedule saved! You'll be reminded at ",
        notifyMsg: "Time for your night check-up! 🥗",
    },
    es: {
      title: "Chequeo Nocturno",
      subtitle: "¿Qué pasó con tus alimentos hoy?",
      takePhoto: "Tomar foto de la nevera",
      noPerishable: "No hay artículos perecederos al momento",
      consume: "Consumir",
      cook: "Cocinar",
      discard: "Descartar",
      action: "acción",
      actions: "acciones",
      selected: "seleccionadas",
      consumed: "consumidos",
      cooked: "cocinados",
      discarded: "descartados",
      complete: "Completar Chequeo",
      done: "¡Chequeo completado!",
        actionsRecorded: "acciones registradas.",
        config: "Configuración de Notificación",
        configTitle: "Recordatorio Nocturno",
        notifyAt: "Notificar a las",
        enableNotify: "Activar notificación",
        disableNotify: "Desactivar notificación",
        requestPerm: "Permitir notificaciones",
        permGranted: "¡Notificaciones activadas!",
        permDenied: "Permiso denegado por el navegador.",
        schedSaved: "¡Horario guardado! Serás recordado a las ",
        notifyMsg: "¡Es hora de tu chequeo nocturno! 🥗",
    }
  };

  const l = labels[language];

    const handleRequestPermission = async () => {
      if (!("Notification" in window)) return;
      const perm = await Notification.requestPermission();
      setPermissionStatus(perm);
      if (perm === "granted") {
        toast.success(l.permGranted);
      } else {
        toast.error(l.permDenied);
      }
    };

    const handleSaveSchedule = () => {
      localStorage.setItem(STORAGE_KEY_TIME, notifyTime);
      localStorage.setItem(STORAGE_KEY_NOTIFY, String(notifyEnabled));
      if (notifyEnabled && permissionStatus === "granted") {
        const [h, m] = notifyTime.split(":").map(Number);
        scheduleNotification(h, m, l.notifyMsg);
        toast.success(l.schedSaved + notifyTime);
      } else if (notifyEnabled && permissionStatus !== "granted") {
        handleRequestPermission();
      } else {
        toast.success(language === "pt-BR" ? "Notificação desativada." : language === "en" ? "Notification disabled." : "Notificación desactivada.");
      }
      setShowConfig(false);
    };

  const perishableItems = items.filter((item) =>
    ["fruit", "vegetable", "dairy", "meat", "cooked"].includes(item.category)
  );

  const addAction = (
    itemId: string,
    action: "consumed" | "cooked" | "discarded"
  ) => {
    const existing = actions.find((a) => a.itemId === itemId);
    const qty = parseFloat(customQuantities[itemId] || "1") || 1;
    if (existing) {
      if (existing.action === action)
        setActions(actions.filter((a) => a.itemId !== itemId));
      else
        setActions(
          actions.map((a) =>
            a.itemId === itemId ? { ...a, action, quantity: qty } : a
          )
        );
    } else {
      setActions([...actions, { itemId, action, quantity: qty }]);
    }
  };

  const getItemAction = (itemId: string) =>
    actions.find((a) => a.itemId === itemId)?.action;

  const handleComplete = () => {
    actions.forEach(({ itemId, action, quantity }) => {
      const item = items.find((i) => i.id === itemId);
      if (!item) return;
      if (action === "discarded") {
        removeItem(itemId);
        addItemHistory?.(itemId, item.name, "discarded", quantity);
      } else {
        const newQuantity = item.quantity - quantity;
        if (newQuantity <= 0) removeItem(itemId);
        else updateItem(itemId, { quantity: newQuantity });
        addItemHistory?.(itemId, item.name, action, quantity);
      }
    });
    toast.success(`${l.done} ${actions.length} ${l.actionsRecorded}`);
    setActions([]);
    setCustomQuantities({});
    onClose();
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] rounded-t-3xl p-0">
        <SheetHeader className="border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <SheetTitle className="flex items-center gap-2 text-lg font-bold">
                <Moon className="h-5 w-5 text-primary" />
                {l.title}
              </SheetTitle>
              <button
                onClick={() => setShowConfig(v => !v)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground transition-colors"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(90vh-80px)]">
          <div className="space-y-4 px-6 py-5 pb-10">
            <p className="text-sm text-gray-500">{l.subtitle}</p>

              {/* ─── PAINEL DE CONFIGURAÇÃO ─── */}
              {showConfig && (
                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-primary" />
                      <span className="font-bold text-sm text-foreground">{l.configTitle}</span>
                    </div>
                    <button onClick={() => setShowConfig(false)} className="text-muted-foreground hover:text-foreground">
                      <ChevronUp className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Toggle ativar/desativar */}
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-semibold text-foreground">
                      {notifyEnabled ? l.disableNotify : l.enableNotify}
                    </Label>
                    <button
                      onClick={() => setNotifyEnabled(v => !v)}
                      className={cn(
                        "relative h-6 w-11 rounded-full transition-colors",
                        notifyEnabled ? "bg-primary" : "bg-muted"
                      )}
                    >
                      <span className={cn(
                        "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
                        notifyEnabled ? "left-5" : "left-0.5"
                      )} />
                    </button>
                  </div>

                  {/* Horário */}
                  {notifyEnabled && (
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        {l.notifyAt}
                      </Label>
                      <Input
                        type="time"
                        value={notifyTime}
                        onChange={e => setNotifyTime(e.target.value)}
                        className="h-11 rounded-xl text-center text-lg font-bold tracking-widest border-primary/30"
                      />
                    </div>
                  )}

                  {/* Permissão */}
                  {permissionStatus === "unsupported" ? null : permissionStatus !== "granted" ? (
                    <Button variant="outline" className="w-full gap-2" onClick={handleRequestPermission}>
                      <Bell className="h-4 w-4" />
                      {l.requestPerm}
                    </Button>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-emerald-600 font-medium">
                      <Check className="h-3.5 w-3.5" />
                      {language === "pt-BR" ? "Notificações permitidas" : language === "en" ? "Notifications allowed" : "Notificaciones permitidas"}
                    </div>
                  )}

                  <Button onClick={handleSaveSchedule} className="w-full gap-2 rounded-xl">
                    <Check className="h-4 w-4" />
                    {language === "pt-BR" ? "Salvar configuração" : language === "en" ? "Save settings" : "Guardar configuración"}
                  </Button>
                </div>
              )}

            <Button variant="outline" className="w-full gap-2 rounded-md">
              <Camera className="h-4 w-4" />
              {l.takePhoto}
            </Button>

            <div className="space-y-3">
              {perishableItems.length === 0 ? (
                <p className="py-8 text-center text-gray-500">
                  {l.noPerishable}
                </p>
              ) : (
                perishableItems.map((item) => {
                  const currentAction = getItemAction(item.id);
                  return (
                    <div
                      key={item.id}
                      className={cn(
                        "rounded-md border border-border bg-card p-4 transition-all",
                        currentAction && "border-primary/30 bg-primary/5"
                      )}
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {item.name}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {item.quantity} {item.unit}
                          </p>
                        </div>
                        <Input
                          type="number"
                          min="0.5"
                          step="0.5"
                          max={item.quantity}
                          value={customQuantities[item.id] || "1"}
                          onChange={(e) =>
                            setCustomQuantities({
                              ...customQuantities,
                              [item.id]: e.target.value
                            })
                          }
                          className="h-9 w-20 rounded-md text-center text-sm"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => addAction(item.id, "consumed")}
                          className={cn(
                            "flex flex-1 items-center justify-center gap-1.5 rounded-md py-2.5 text-sm font-medium transition-all active:scale-95",
                            currentAction === "consumed"
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                          )}
                        >
                          <Minus className="h-4 w-4" />
                          {l.consume}
                        </button>
                        <button
                          onClick={() => addAction(item.id, "cooked")}
                          className={cn(
                            "flex flex-1 items-center justify-center gap-1.5 rounded-md py-2.5 text-sm font-medium transition-all active:scale-95",
                            currentAction === "cooked"
                              ? "bg-warning text-warning-foreground"
                              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                          )}
                        >
                          <UtensilsCrossed className="h-4 w-4" />
                          {l.cook}
                        </button>
                        <button
                          onClick={() => addAction(item.id, "discarded")}
                          className={cn(
                            "flex flex-1 items-center justify-center gap-1.5 rounded-md py-2.5 text-sm font-medium transition-all active:scale-95",
                            currentAction === "discarded"
                              ? "bg-destructive text-destructive-foreground"
                              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                          )}
                        >
                          <Trash2 className="h-4 w-4" />
                          {l.discard}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {actions.length > 0 && (
              <div className="space-y-3 pt-4">
                <div className="rounded-md bg-muted/50 p-3">
                  <p className="text-sm font-medium text-foreground">
                    {actions.length}{" "}
                    {actions.length === 1 ? l.action : l.actions} {l.selected}
                  </p>
                  <p className="text-xs text-gray-500">
                    {actions.filter((a) => a.action === "consumed").length}{" "}
                    {l.consumed},{" "}
                    {actions.filter((a) => a.action === "cooked").length}{" "}
                    {l.cooked},{" "}
                    {actions.filter((a) => a.action === "discarded").length}{" "}
                    {l.discarded}
                  </p>
                </div>
                <Button
                  onClick={handleComplete}
                  className="w-full gap-2 rounded-md py-6 font-bold"
                >
                  <Check className="h-5 w-5" />
                  {l.complete}
                </Button>
              </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
