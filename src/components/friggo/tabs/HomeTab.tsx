import { useState, useCallback } from 'react';
import { useFriggo } from '@/contexts/FriggoContext';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { AlertCard } from '../AlertCard';
import { ItemCard } from '../ItemCard';
import { CurrentPlanBadge } from '../CurrentPlanBadge';
import { PlanLimitCard } from '../PlanLimitCard';
import { useNavigate } from 'react-router-dom';
import {
    BarChart3,
    Moon,
    Package,
    AlertTriangle,
    ShoppingCart,
    Clock,
    ChevronRight,
    Bell,
    Refrigerator,
    X,
    Trash2,
    CheckCircle2,
} from 'lucide-react';
import { toast } from 'sonner';

type ActiveSection = 'fridge' | 'expiring' | 'alerts' | 'shopping' | null;

const labels = {
    'pt-BR': {
        hello: 'Olá',
        yourHome: 'Início',
        monthlyReport: 'Relatório Mensal',
        monthlyReportSub: 'Resumo do mês',
        nightCheckup: 'Check-up Noturno',
        nightCheckupSub: 'Revisão diária',
        expiringSoon: 'Vencendo em breve',
        items: 'itens',
        recentlyAdded: 'Adicionados recentemente',
        inFridge: 'Na geladeira',
        expiresToday: 'Vence hoje',
        alerts: 'Alertas',
        toBuy: 'Comprar',
        seeAll: 'Ver todos',
        tagline: 'Menos desperdício, mais economia.',
        noItems: 'Nenhum item aqui.',
        shoppingItems: 'Lista de compras',
        alertsSection: 'Alertas ativos',
        fridgeSection: 'Itens na geladeira',
        expiringSection: 'Vencendo hoje',
        empty: 'Nenhum item para exibir.',
            consumeAll: 'Consumir tudo',
            discardAll: 'Jogar tudo fora',
            consumedAll: 'Todos os itens foram consumidos!',
            discardedAll: 'Todos os itens foram descartados!',
    },
    en: {
        hello: 'Hello',
        yourHome: 'Home',
        monthlyReport: 'Monthly Report',
        monthlyReportSub: 'Month summary',
        nightCheckup: 'Night Check-up',
        nightCheckupSub: 'Daily review',
        expiringSoon: 'Expiring soon',
        items: 'items',
        recentlyAdded: 'Recently added',
        inFridge: 'In fridge',
        expiresToday: 'Expires today',
        alerts: 'Alerts',
        toBuy: 'To buy',
        seeAll: 'See all',
        tagline: 'Less waste, more savings.',
        noItems: 'No items here.',
        shoppingItems: 'Shopping list',
        alertsSection: 'Active alerts',
        fridgeSection: 'Items in fridge',
        expiringSection: 'Expiring today',
        empty: 'Nothing to show here.',
            consumeAll: 'Consume all',
            discardAll: 'Throw all away',
            consumedAll: 'All items consumed!',
            discardedAll: 'All items discarded!',
    },
    es: {
        hello: 'Hola',
        yourHome: 'Inicio',
        monthlyReport: 'Reporte Mensual',
        monthlyReportSub: 'Resumen del mes',
        nightCheckup: 'Chequeo Nocturno',
        nightCheckupSub: 'Revisión diaria',
        expiringSoon: 'Por vencer',
        items: 'artículos',
        recentlyAdded: 'Agregados recientemente',
        inFridge: 'En nevera',
        expiresToday: 'Vence hoy',
        alerts: 'Alertas',
        toBuy: 'Comprar',
        seeAll: 'Ver todos',
        tagline: 'Menos desperdicio, más ahorro.',
        noItems: 'Ningún artículo aquí.',
        shoppingItems: 'Lista de compras',
        alertsSection: 'Alertas activas',
        fridgeSection: 'Artículos en nevera',
        expiringSection: 'Vence hoy',
        empty: 'Nada que mostrar aquí.',
            consumeAll: 'Consumir todo',
            discardAll: 'Tirar todo',
            consumedAll: '¡Todos los artículos consumidos!',
            discardedAll: '¡Todos los artículos descartados!',
    },
};

export function HomeTab() {
    const { items, alerts, dismissAlert, onboardingData, shoppingList, removeItem, addItemHistory } = useFriggo();
    const { subscription } = useSubscription();
    const { language } = useLanguage();
    const navigate = useNavigate();

    // Which stat card is expanded inline — no tab change, no re-mount
    const [activeSection, setActiveSection] = useState<ActiveSection>(null);

    const l = labels[language];
    const firstName = onboardingData?.name?.split(' ')[0] || l.yourHome;

    // ── Derived data (stable references) ──
    const fridgeItems = items.filter(i => i.location === 'fridge');
    const urgentAlerts = alerts.filter(a => a.priority === 'high');
    const pendingShopping = shoppingList.filter(i => !i.isCompleted);
    const expiringToday = items.filter(i => {
        if (!i.expirationDate) return false;
        const days = Math.ceil((new Date(i.expirationDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        return days <= 1 && days >= 0;
    });
    const expiringItems = items
        .filter(i => {
            if (!i.expirationDate) return false;
            const days = Math.ceil((new Date(i.expirationDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
            return days <= 3 && days >= 0;
        })
        .sort((a, b) => {
            const da = Math.ceil((new Date(a.expirationDate!).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
            const db = Math.ceil((new Date(b.expirationDate!).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
            return da - db;
        });

    const toggleSection = useCallback((section: ActiveSection) => {
        setActiveSection(prev => prev === section ? null : section);
    }, []);

        const handleBulkConsume = (itemList: typeof items) => {
            itemList.forEach(item => {
                addItemHistory?.(item.id, item.name, 'consumed', item.quantity);
                removeItem(item.id);
            });
            toast.success(l.consumedAll);
        };

        const handleBulkDiscard = (itemList: typeof items) => {
            itemList.forEach(item => {
                addItemHistory?.(item.id, item.name, 'discarded', item.quantity);
                removeItem(item.id);
            });
            toast.success(l.discardedAll);
        };

    const hour = new Date().getHours();
    const timeGreeting = hour < 12 ? '☀️' : hour < 18 ? '👋' : '🌙';

    const stats = [
        {
            id: 'fridge' as ActiveSection,
            label: l.inFridge,
            value: fridgeItems.length,
            icon: Refrigerator,
            bg: 'bg-blue-50 dark:bg-blue-950/40',
            activeBg: 'bg-blue-500',
            iconColor: 'text-blue-500',
            activeIconColor: 'text-white',
        },
        {
            id: 'expiring' as ActiveSection,
            label: l.expiresToday,
            value: expiringToday.length,
            icon: Clock,
            bg: 'bg-amber-50 dark:bg-amber-950/40',
            activeBg: 'bg-amber-500',
            iconColor: 'text-amber-500',
            activeIconColor: 'text-white',
        },
        {
            id: 'alerts' as ActiveSection,
            label: l.alerts,
            value: urgentAlerts.length,
            icon: AlertTriangle,
            bg: 'bg-red-50 dark:bg-red-950/40',
            activeBg: 'bg-red-500',
            iconColor: 'text-red-500',
            activeIconColor: 'text-white',
        },
        {
            id: 'shopping' as ActiveSection,
            label: l.toBuy,
            value: pendingShopping.length,
            icon: ShoppingCart,
            bg: 'bg-emerald-50 dark:bg-emerald-950/40',
            activeBg: 'bg-emerald-500',
            iconColor: 'text-emerald-500',
            activeIconColor: 'text-white',
        },
    ];

    // What to show in the inline expanded section
    const sectionTitle: Record<string, string> = {
        fridge: l.fridgeSection,
        expiring: l.expiringSection,
        alerts: l.alertsSection,
        shopping: l.shoppingItems,
    };

    return (
        <div className="pb-28 space-y-5">

            {/* ── HERO HEADER ── */}
            <div className="relative -mx-4 -mt-6 overflow-hidden">
                {/* Layered background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-slate-900 to-gray-900" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/45 via-primary/15 to-transparent" />

                <div className="relative px-5 pt-10 pb-8 md:px-8 md:pt-14 md:pb-10">
                    {/* Top bar */}
                    <div className="flex items-start justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <span className="text-lg">{timeGreeting}</span>
                                <CurrentPlanBadge />
                            </div>
                            <h1 className="text-[30px] md:text-4xl font-bold tracking-tight text-white leading-tight">
                                {l.hello}, {firstName}
                            </h1>
                            <p className="mt-1.5 text-sm md:text-base text-white/50 font-medium">
                                {l.tagline}
                            </p>
                        </div>

                        {/* Bell → full notifications page */}
                        <button
                            onClick={() => navigate('/notifications')}
                            className="relative mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white transition-all active:scale-90 hover:bg-white/20"
                        >
                            <Bell className="h-5 w-5" />
                            {alerts.length > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm">
                                    {alerts.length}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* ── ACTION CARDS ── */}
                    <div className="grid grid-cols-2 gap-3 mt-7">
                        <button
                            onClick={() => navigate('/monthly-report')}
                            className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 p-4 text-left transition-all duration-200 active:scale-95 hover:bg-white/15"
                        >
                            <div className="absolute top-0 right-0 w-20 h-20 bg-primary/25 rounded-full -translate-y-6 translate-x-6 blur-2xl pointer-events-none" />
                            <div className="relative">
                                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/30">
                                    <BarChart3 className="h-[18px] w-[18px] md:h-5 md:w-5 text-white" />
                                </div>
                                <p className="text-[13px] md:text-sm font-semibold text-white leading-snug">{l.monthlyReport}</p>
                                <p className="text-[11px] md:text-xs text-white/45 mt-0.5">{l.monthlyReportSub}</p>
                            </div>
                            <ChevronRight className="absolute bottom-3 right-3 h-3.5 w-3.5 text-white/25 group-hover:text-white/60 transition-colors" />
                        </button>

                        <button
                            onClick={() => navigate('/night-checkup')}
                            className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 p-4 text-left transition-all duration-200 active:scale-95 hover:bg-white/15"
                        >
                            <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/20 rounded-full -translate-y-6 translate-x-6 blur-2xl pointer-events-none" />
                            <div className="relative">
                                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/30">
                                    <Moon className="h-[18px] w-[18px] md:h-5 md:w-5 text-white" />
                                </div>
                                <p className="text-[13px] md:text-sm font-semibold text-white leading-snug">{l.nightCheckup}</p>
                                <p className="text-[11px] md:text-xs text-white/45 mt-0.5">{l.nightCheckupSub}</p>
                            </div>
                            <ChevronRight className="absolute bottom-3 right-3 h-3.5 w-3.5 text-white/25 group-hover:text-white/60 transition-colors" />
                        </button>
                    </div>
                </div>
            </div>

            {/* ── PLAN LIMIT CARDS ── */}
            {subscription && subscription.plan !== 'premium' && (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <PlanLimitCard type="items" currentCount={items.length} onUpgrade={() => navigate('/plans')} />
                    <PlanLimitCard type="recipes" onUpgrade={() => navigate('/plans')} />
                </div>
            )}

            {/* ── QUICK STATS (clickable, expand inline) ── */}
            <div className="grid grid-cols-4 gap-2 md:gap-3">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    const isActive = activeSection === stat.id;
                    return (
                        <button
                            key={stat.id}
                            onClick={() => toggleSection(stat.id)}
                            className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl p-3 md:p-4 text-center transition-all duration-200 active:scale-95 ${isActive ? stat.activeBg + ' shadow-lg' : stat.bg}`}
                        >
                            <Icon className={`h-4 w-4 md:h-5 md:w-5 ${isActive ? stat.activeIconColor : stat.iconColor}`} />
                            <span className={`block text-lg md:text-2xl font-bold leading-none ${isActive ? 'text-white' : 'text-foreground'}`}>{stat.value}</span>
                            <span className={`block text-[9px] md:text-[11px] leading-tight font-medium ${isActive ? 'text-white/80' : 'text-muted-foreground'}`}>{stat.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* ── INLINE EXPANDED SECTION ── */}
            {activeSection && (
                <section className="rounded-2xl border border-gray-100 dark:border-white/8 bg-white dark:bg-card shadow-sm overflow-hidden">
                    {/* Section header */}
                    <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100 dark:border-white/8">
                        <h2 className="text-sm font-bold text-foreground">{sectionTitle[activeSection]}</h2>
                        <button
                            onClick={() => setActiveSection(null)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 dark:bg-white/10 text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    </div>

                    <div className="p-4 space-y-2">
                        {/* Fridge items */}
                        {activeSection === 'fridge' && (
                            fridgeItems.length === 0
                                ? <p className="py-6 text-center text-sm text-muted-foreground">{l.empty}</p>
                                : <div className="space-y-2 md:grid md:grid-cols-2 md:gap-2 md:space-y-0">
                                    {fridgeItems.map(item => (
                                        <ItemCard key={item.id} item={item} onConsume={i => navigate(`/consume/${i.id}`)} />
                                    ))}
                                </div>
                        )}

                        {/* Expiring today */}
                        {activeSection === 'expiring' && (
                            expiringToday.length === 0
                                ? <p className="py-6 text-center text-sm text-muted-foreground">{l.empty}</p>
                                : <div className="space-y-2 md:grid md:grid-cols-2 md:gap-2 md:space-y-0">
                                    {expiringToday.map(item => (
                                        <ItemCard key={item.id} item={item} onConsume={i => navigate(`/consume/${i.id}`)} />
                                    ))}
                                </div>
                        )}

                        {/* Alerts */}
                        {activeSection === 'alerts' && (
                            urgentAlerts.length === 0
                                ? <p className="py-6 text-center text-sm text-muted-foreground">{l.empty}</p>
                                : <div className="space-y-2">
                                    {urgentAlerts.map(alert => (
                                        <AlertCard key={alert.id} alert={alert} onDismiss={() => dismissAlert(alert.id)} />
                                    ))}
                                </div>
                        )}

                        {/* Shopping list */}
                        {activeSection === 'shopping' && (
                            pendingShopping.length === 0
                                ? <p className="py-6 text-center text-sm text-muted-foreground">{l.empty}</p>
                                : <div className="space-y-2">
                                    {pendingShopping.map(item => (
                                        <div key={item.id} className="flex items-center gap-3 rounded-xl bg-gray-50 dark:bg-white/5 px-4 py-3">
                                            <ShoppingCart className="h-4 w-4 text-emerald-500 shrink-0" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                                                {item.quantity && (
                                                    <p className="text-xs text-muted-foreground">{item.quantity} {item.unit}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                        )}
                    </div>
                </section>
            )}

            {/* ── EXPIRING SOON ── */}
            {expiringItems.length > 0 && (
                <section>
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="text-base md:text-lg font-bold text-foreground">{l.expiringSoon}</h2>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => handleBulkConsume(expiringItems)}
                                    className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary transition-all hover:bg-primary/20 active:scale-95"
                                >
                                    <CheckCircle2 className="h-3 w-3" />
                                    {l.consumeAll}
                                </button>
                                <button
                                    onClick={() => handleBulkDiscard(expiringItems)}
                                    className="flex items-center gap-1 rounded-full bg-destructive/10 px-3 py-1 text-xs font-bold text-destructive transition-all hover:bg-destructive/20 active:scale-95"
                                >
                                    <Trash2 className="h-3 w-3" />
                                    {l.discardAll}
                                </button>
                            </div>
                    </div>
                    <div className="space-y-2 md:grid md:grid-cols-2 md:gap-2 md:space-y-0">
                        {expiringItems.slice(0, 6).map(item => (
                            <ItemCard key={item.id} item={item} onConsume={i => navigate(`/consume/${i.id}`)} />
                        ))}
                    </div>
                </section>
            )}

            {/* ── RECENTLY ADDED ── */}
            <section>
                <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-base md:text-lg font-bold text-foreground">{l.recentlyAdded}</h2>
                    <button className="flex items-center gap-0.5 text-xs md:text-sm text-primary font-medium active:opacity-70">
                        {l.seeAll} <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                </div>
                <div className="space-y-2 md:grid md:grid-cols-2 md:gap-2 md:space-y-0">
                    {[...items]
                        .sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime())
                        .slice(0, 4)
                        .map(item => (
                            <ItemCard key={item.id} item={item} onConsume={i => navigate(`/consume/${i.id}`)} />
                        ))}
                </div>
            </section>
        </div>
    );
}
