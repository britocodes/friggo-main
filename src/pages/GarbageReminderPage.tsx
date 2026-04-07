import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useFriggo } from "@/contexts/FriggoContext";
import {
  Trash2,
  Bell,
  Clock,
  MapPin,
  Calendar,
  Check,
  Building2,
  Home,
  ArrowLeft
} from "lucide-react";
import { toast } from "sonner";
import { PageTransition } from "@/components/PageTransition";
import {
  startGarbageReminderMonitoring,
  initGarbageReminderNotifications
} from "@/lib/garbageReminderNotifications";

const WEEKDAYS = {
  "pt-BR": [
    "Domingo",
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado"
  ],
  en: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ],
  es: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
};

export default function GarbageReminderPage() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { onboardingData } = useFriggo();

  const [enabled, setEnabled] = useState(false);
  const [selectedDays, setSelectedDays] = useState<number[]>([1, 4]); // Monday and Thursday
  const [reminderTime, setReminderTime] = useState("20:00");
  const [garbageLocation, setGarbageLocation] = useState<"street" | "building">(
    "street"
  );
  const [buildingFloor, setBuildingFloor] = useState("");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("friggo-garbage-reminder");
    if (saved) {
      const data = JSON.parse(saved);
      setEnabled(data.enabled ?? false);
      setSelectedDays(data.selectedDays ?? [1, 4]);
      setReminderTime(data.reminderTime ?? "20:00");
      setGarbageLocation(data.garbageLocation ?? "street");
      setBuildingFloor(data.buildingFloor ?? "");
    }
  }, []);

  const labels = {
    "pt-BR": {
      title: "Lembrete do Lixo",
      subtitle: "Nunca mais esqueça de colocar o lixo para fora",
      enableReminder: "Ativar Lembrete",
      enableDesc: "Receba um aviso na noite anterior",
      collectionDays: "Dias de Coleta",
      selectDays: "Selecione os dias que o lixeiro passa",
      reminderTime: "Horário do Lembrete",
      location: "Local do Lixo",
      street: "Rua (Colocar para fora)",
      building: "Prédio (Descer ao lixo)",
      floor: "Andar do Apartamento",
      floorPlaceholder: "Ex: 5º andar",
      save: "Salvar Configurações",
      nextReminder: "Próximo lembrete",
      tonight: "Hoje à noite!",
      tomorrow: "Amanhã à noite",
      in: "Em",
      days: "dias",
      reminderMsg: "Não esqueça de colocar o lixo para fora!",
      reminderMsgBuilding: "Não esqueça de descer o lixo!"
    },
    en: {
      title: "Garbage Reminder",
      subtitle: "Never forget to take out the trash",
      enableReminder: "Enable Reminder",
      enableDesc: "Get notified the night before",
      collectionDays: "Collection Days",
      selectDays: "Select the days garbage is collected",
      reminderTime: "Reminder Time",
      location: "Garbage Location",
      street: "Street (Take outside)",
      building: "Building (Take to garbage room)",
      floor: "Apartment Floor",
      floorPlaceholder: "Ex: 5th floor",
      save: "Save Settings",
      nextReminder: "Next reminder",
      tonight: "Tonight!",
      tomorrow: "Tomorrow night",
      in: "In",
      days: "days",
      reminderMsg: "Don't forget to take out the trash!",
      reminderMsgBuilding: "Don't forget to take the trash down!"
    },
    es: {
      title: "Recordatorio de Basura",
      subtitle: "Nunca más olvides sacar la basura",
      enableReminder: "Activar Recordatorio",
      enableDesc: "Recibe un aviso la noche anterior",
      collectionDays: "Días de Recolección",
      selectDays: "Selecciona los días de recolección",
      reminderTime: "Hora del Recordatorio",
      location: "Ubicación de la Basura",
      street: "Calle (Sacar afuera)",
      building: "Edificio (Bajar a la basura)",
      floor: "Piso del Apartamento",
      floorPlaceholder: "Ej: 5º piso",
      save: "Guardar Ajustes",
      nextReminder: "Próximo recordatorio",
      tonight: "¡Esta noche!",
      tomorrow: "Mañana por la noche",
      in: "En",
      days: "días",
      reminderMsg: "¡No olvides sacar la basura!",
      reminderMsgBuilding: "¡No olvides bajar la basura!"
    }
  };

  const l = labels[language];
  const weekdays = WEEKDAYS[language];

  const toggleDay = (dayIndex: number) => {
    setSelectedDays((prev) =>
      prev.includes(dayIndex)
        ? prev.filter((d) => d !== dayIndex)
        : [...prev, dayIndex].sort()
    );
  };

  const getNextReminderInfo = () => {
    if (selectedDays.length === 0) return null;

    const today = new Date();
    const currentDay = today.getDay();
    const currentHour = today.getHours();
    const reminderHour = parseInt(reminderTime.split(":")[0]);

    let daysUntilCollection = Infinity;

    for (const day of selectedDays) {
      const reminderDay = day === 0 ? 6 : day - 1;
      let diff = reminderDay - currentDay;

      if (diff < 0) diff += 7;
      if (diff === 0 && currentHour >= reminderHour) diff = 7;

      if (diff < daysUntilCollection) {
        daysUntilCollection = diff;
      }
    }

    if (daysUntilCollection === 0) return l.tonight;
    if (daysUntilCollection === 1) return l.tomorrow;
    return `${l.in} ${daysUntilCollection} ${l.days}`;
  };

  const handleSave = () => {
    const data = {
      enabled,
      selectedDays,
      reminderTime,
      garbageLocation,
      buildingFloor
    };
    localStorage.setItem("friggo-garbage-reminder", JSON.stringify(data));

    // Inicializar monitoramento de notificações
    if (enabled && selectedDays.length > 0) {
      startGarbageReminderMonitoring();
      toast.success(
        language === "pt-BR"
          ? "Lembrete ativado! Você receberá notificações."
          : "Reminder enabled! You will receive notifications."
      );
    } else {
      toast.success(
        language === "pt-BR" ? "Lembrete configurado!" : "Reminder configured!"
      );
    }

    navigate(-1);
  };

  return (
    <PageTransition
      direction="left"
      className="min-h-screen bg-background pb-20"
    >
      <header className="sticky top-0 z-50 flex items-center gap-3 bg-background/80 px-4 py-4 backdrop-blur-md font-bold">
        <button
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-muted active:scale-95 transition-all"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Trash2 className="h-5 w-5 text-primary" /> {l.title}
        </h1>
      </header>

      <main className="mx-auto max-w-lg px-6 py-6 space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-foreground">{l.title}</h2>
          <p className="text-sm text-gray-400 font-medium">{l.subtitle}</p>
        </div>

        <Card className="border-none bg-muted/30 shadow-none">
          <CardContent className="flex items-center justify-between py-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-primary/10 p-3">
                <Bell className="h-6 w-6 text-primary" />
              </div>
              <div>
                <Label className="text-base font-bold">
                  {l.enableReminder}
                </Label>
                <p className="text-xs text-gray-500 font-medium">
                  {l.enableDesc}
                </p>
              </div>
            </div>
            <Switch
              checked={enabled}
              onCheckedChange={setEnabled}
              className="data-[state=checked]:bg-primary"
            />
          </CardContent>
        </Card>

        {enabled && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="space-y-3">
              <Label className="flex items-center gap-2 text-sm font-bold opacity-60 px-1 uppercase tracking-wider">
                <Calendar className="h-4 w-4" /> {l.collectionDays}
              </Label>
              <div className="grid grid-cols-4 gap-2">
                {weekdays.map((day, index) => (
                  <button
                    key={index}
                    onClick={() => toggleDay(index)}
                    className={`flex items-center justify-center rounded-xl py-3 text-sm font-bold transition-all active:scale-95 ${
                      selectedDays.includes(index)
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-muted/50 text-gray-400 hover:bg-muted"
                    }`}
                  >
                    {day.substring(0, 3)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label className="flex items-center gap-2 text-sm font-bold opacity-60 px-1 uppercase tracking-wider">
                <Clock className="h-4 w-4" /> {l.reminderTime}
              </Label>
              <input
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="w-full h-14 bg-muted/30 border-none rounded-xl text-base font-bold px-5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="space-y-3">
              <Label className="flex items-center gap-2 text-sm font-bold opacity-60 px-1 uppercase tracking-wider">
                <MapPin className="h-4 w-4" /> {l.location}
              </Label>
              <div className="flex gap-4">
                <button
                  onClick={() => setGarbageLocation("street")}
                  className={`flex flex-1 flex-col items-center gap-3 rounded-2xl border-2 p-5 transition-all active:scale-95 ${
                    garbageLocation === "street"
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-white/5 bg-muted/30 opacity-60 grayscale"
                  }`}
                >
                  <Home className="h-8 w-8 text-primary" />
                  <span className="text-xs font-bold text-center tracking-tight leading-tight">
                    {l.street}
                  </span>
                </button>
                <button
                  onClick={() => setGarbageLocation("building")}
                  className={`flex flex-1 flex-col items-center gap-3 rounded-2xl border-2 p-5 transition-all active:scale-95 ${
                    garbageLocation === "building"
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-white/5 bg-muted/30 opacity-60 grayscale"
                  }`}
                >
                  <Building2 className="h-8 w-8 text-primary" />
                  <span className="text-xs font-bold text-center tracking-tight leading-tight">
                    {l.building}
                  </span>
                </button>
              </div>
            </div>

            {selectedDays.length > 0 && (
              <div className="bg-primary/10 rounded-2xl p-6 flex items-center justify-between border border-primary/20">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-primary">
                    {l.nextReminder}
                  </p>
                  <p className="text-xs text-primary/60 font-medium leading-tight">
                    {garbageLocation === "street"
                      ? l.reminderMsg
                      : l.reminderMsgBuilding}
                  </p>
                </div>
                <div className="text-2xl font-black text-primary">
                  {getNextReminderInfo()}
                </div>
              </div>
            )}
          </div>
        )}

        <Button
          onClick={handleSave}
          className="w-full h-16 rounded-2xl text-lg font-black shadow-xl mt-6"
        >
          {l.save}
        </Button>
      </main>
    </PageTransition>
  );
}
