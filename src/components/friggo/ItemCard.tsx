import { FriggoItem } from "@/types/friggo";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import {
  Clock,
  Package,
  Droplets,
  Apple,
  Carrot,
  Drumstick,
  Milk,
  Snowflake,
  Scale,
  Trash2,
  UtensilsCrossed,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

import { useFriggo } from "@/contexts/FriggoContext";

interface ItemCardProps {
  item: FriggoItem;
  onConsume?: (item: FriggoItem) => void;
}

const categoryIcons: Record<string, React.ElementType> = {
  fruit: Apple,
  vegetable: Carrot,
  meat: Drumstick,
  dairy: Milk,
  frozen: Snowflake,
  cleaning: Droplets,
  pantry: Package,
  cooked: Drumstick,
  beverage: Droplets,
  hygiene: Package
};

  const maturationColors: Record<string, string> = {
  green: "bg-fresh text-fresh-foreground",
  ripe: "bg-warning text-warning-foreground",
  "very-ripe": "bg-ripe text-ripe-foreground",
  overripe: "bg-destructive text-destructive-foreground"
};

const maturationLabelsMap = {
  "pt-BR": {
    green: "Verde",
    ripe: "Maduro",
    "very-ripe": "Muito Maduro",
    overripe: "Passado"
  },
  en: {
    green: "Green",
    ripe: "Ripe",
    "very-ripe": "Very Ripe",
    overripe: "Overripe"
  },
  es: {
    green: "Verde",
    ripe: "Maduro",
    "very-ripe": "Muy Maduro",
    overripe: "Pasado"
  }
};

const statusLabels = {
  "pt-BR": { expired: "Vencido", low: "Baixo" },
  en: { expired: "Expired", low: "Low" },
  es: { expired: "Vencido", low: "Bajo" }
};

export function ItemCard({ item, onConsume }: ItemCardProps) {
  const { language } = useLanguage();
  const { defrostItem } = useFriggo();
    const { updateItem, removeItem, addItemHistory } = useFriggo();
  const Icon = categoryIcons[item.category] || Package;
  const matLabels = maturationLabelsMap[language];
  const sLabels = statusLabels[language];

  const getDaysUntilExpiry = () => {
    if (!item.expirationDate) return null;
    const now = new Date();
    const expiry = new Date(item.expirationDate);
    return Math.ceil(
      (expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );
  };

  const daysUntilExpiry = getDaysUntilExpiry();
  const isExpiringSoon = daysUntilExpiry !== null && daysUntilExpiry <= 3;
  const isExpired = daysUntilExpiry !== null && daysUntilExpiry <= 0;

    const actionLabels = {
      "pt-BR": { consume: "Consumir", discard: "Descartar", consumeAll: "Tudo consumido", discardAll: "Jogar fora" },
      en: { consume: "Consume", discard: "Discard", consumeAll: "All consumed", discardAll: "Throw away" },
      es: { consume: "Consumir", discard: "Descartar", consumeAll: "Todo consumido", discardAll: "Tirar todo" },
    };
    const al = actionLabels[language];

    const handleConsume = (e: React.MouseEvent) => {
      e.stopPropagation();
      const newQty = item.quantity - 1;
      if (newQty <= 0) {
        removeItem(item.id);
      } else {
        updateItem(item.id, { quantity: newQty });
      }
      addItemHistory?.(item.id, item.name, "consumed", 1);
    };

    const handleConsumeAll = (e: React.MouseEvent) => {
      e.stopPropagation();
      addItemHistory?.(item.id, item.name, "consumed", item.quantity);
      removeItem(item.id);
    };

    const handleDiscard = (e: React.MouseEvent) => {
      e.stopPropagation();
      addItemHistory?.(item.id, item.name, "discarded", item.quantity);
      removeItem(item.id);
    };

    // Se é comida cozida: apenas consumir/descartar
    const isCooked = item.isCooked || item.category === 'cooked';

  return (
    <div
      onClick={() => onConsume?.(item)}
      className={cn(
        "rounded-md border border-border bg-card p-3 transition-all duration-200",
        "cursor-pointer hover:border-primary/30 hover:shadow-sm active:scale-[0.98]",
        isExpired && "border-destructive/30 bg-destructive/5"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md ">
          <Icon className="h-5 w-5 text-secondary-foreground" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-foreground">
            {item.name}
          </h3>
          <p className="text-xs font-medium text-gray-500">
              {item.quantity}{item.unit === 'g' || item.unit === 'kg' || item.unit === 'ml' || item.unit === 'litros' ? item.unit : ` ${item.unit}`}
          </p>
        </div>

          {isExpired ? (
            <div className="flex h-8 items-center gap-1 rounded-full bg-destructive/15 px-2.5 text-destructive">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span className="text-[10px] font-bold uppercase">Vencido</span>
            </div>
          ) : (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Scale className="h-4 w-4" />
            </div>
          )}
      </div>

      {item.location === "freezer" && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            defrostItem(item.id);
          }}
          className="flex items-center gap-1 rounded-full bg-cyan-100 px-2 py-0.5 text-[10px] font-black uppercase text-cyan-700 hover:bg-cyan-200 transition-all active:scale-95"
        >
          <Snowflake className="h-2.5 w-2.5" />
          {language === "pt-BR" ? "Descongelar" : "Defrost"}
        </button>
      )}

      {(item.maturation ||
        daysUntilExpiry !== null ||
        (item.minStock && item.quantity <= item.minStock)) && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5 pl-[52px]">
          {item.maturation && (
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                  maturationColors[item.maturation] || ''
              )}
            >
              {matLabels[item.maturation]}
            </span>
          )}
          {daysUntilExpiry !== null && (
            <div
              className={cn(
                "flex items-center gap-1 rounded-full px-2 py-0.5",
                isExpired
                  ? "bg-destructive/15 text-destructive"
                  : isExpiringSoon
                  ? "bg-warning/15 text-warning"
                  : "bg-muted text-gray-500"
              )}
            >
              <Clock className="h-3 w-3" />
              <span className="text-[10px] font-bold">
                {isExpired ? sLabels.expired : `${daysUntilExpiry}d`}
              </span>
            </div>
          )}
          {item.minStock && item.quantity <= item.minStock && (
            <div className="flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-primary">
              <Package className="h-3 w-3" />
              <span className="text-[10px] font-bold">{sLabels.low}</span>
            </div>
          )}
        </div>
      )}

        {/* Ações rápidas inline */}
        <div className="mt-3 flex gap-2 pl-[52px]" onClick={(e) => e.stopPropagation()}>
          {/* Expirado: só descartar */}
          {isExpired ? (
            <button
              onClick={handleDiscard}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-destructive/10 py-2 text-xs font-bold text-destructive transition-all hover:bg-destructive/20 active:scale-95"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {al.discard}
            </button>
          ) : isCooked ? (
            /* Comida cozida: consumir e descartar */
            <>
              <button
                onClick={handleConsumeAll}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary/10 py-2 text-xs font-bold text-primary transition-all hover:bg-primary/20 active:scale-95"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {al.consume}
              </button>
              <button
                onClick={handleDiscard}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-destructive/10 py-2 text-xs font-bold text-destructive transition-all hover:bg-destructive/20 active:scale-95"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {al.discard}
              </button>
            </>
          ) : (
            /* Normal: consumir (porção) e jogar fora */
            <>
              <button
                onClick={handleConsume}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary/10 py-2 text-xs font-bold text-primary transition-all hover:bg-primary/20 active:scale-95"
              >
                <UtensilsCrossed className="h-3.5 w-3.5" />
                {al.consume}
              </button>
              <button
                onClick={handleConsumeAll}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500/10 py-2 text-xs font-bold text-emerald-600 transition-all hover:bg-emerald-500/20 active:scale-95"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Tudo
              </button>
              <button
                onClick={handleDiscard}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-destructive/10 py-2 text-xs font-bold text-destructive transition-all hover:bg-destructive/20 active:scale-95"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {al.discard}
              </button>
            </>
          )}
        </div>
    </div>
  );
}
