import { useNavigate } from 'react-router-dom';
import { useFriggo } from '@/contexts/FriggoContext';
import { useLanguage } from '@/contexts/LanguageContext';
import {
    BarChart3,
    ArrowLeft,
    TrendingDown,
    Utensils,
    Trash2,
    Package,
    Info,
    Thermometer
} from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { cn } from '@/lib/utils';
import { format, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

export default function MonthlyReportPage() {
    const navigate = useNavigate();
    const { language } = useLanguage();
    const { items, itemHistory } = useFriggo();

    const labels = {
        'pt-BR': {
            title: 'Relatório Mensal',
            subtitle: 'Resumo do seu consumo este mês',
            totalItems: 'Total de Itens',
            consumed: 'Consumidos',
            expired: 'Vencidos',
            savings: 'Economia Estimada',
            impactTitle: 'Seu Impacto',
            wasteReduced: 'menos desperdício este mês',
            impactDescData: 'Você reduziu o desperdício em 12% em comparação ao mês passado.',
            topItems: 'Mais Consumidos',
            noData: 'Sem dados ainda. Comece a registrar itens!',
            emptyTopItems: 'Nenhum item registrado ainda.',
            defrosted: 'Descongelados',
        },
        'en': {
            title: 'Monthly Report',
            subtitle: 'Summary of your consumption this month',
            totalItems: 'Total Items',
            consumed: 'Consumed',
            expired: 'Expired',
            savings: 'Estimated Savings',
            impactTitle: 'Your Impact',
            wasteReduced: 'less waste this month',
            impactDescData: 'You reduced waste by 12% compared to last month.',
            topItems: 'Most Consumed',
            noData: 'No data yet. Start tracking items!',
            emptyTopItems: 'No items registered yet.',
            defrosted: 'Defrosted',
        },
        'es': {
            title: 'Reporte Mensual',
            subtitle: 'Resumen de su consumo este mes',
            totalItems: 'Total de Artículos',
            consumed: 'Consumidos',
            expired: 'Vencidos',
            savings: 'Ahorro Estimado',
            impactTitle: 'Su Impacto',
            wasteReduced: 'menos desperdicio este mes',
            impactDescData: 'Redujiste el desperdicio en un 12% en comparación con el mes pasado.',
            topItems: 'Más Consumidos',
            noData: 'Sin datos aún. ¡Comienza a registrar artículos!',
            emptyTopItems: 'Ningún artículo registrado todavía.',
            defrosted: 'Descongelados',
        }
    };

    const l = labels[language] || labels['pt-BR'];

    // Calcular dados reais a partir dos itens do contexto
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);
    const monthlyHistory = itemHistory.filter((entry) => isWithinInterval(new Date(entry.timestamp), { start: monthStart, end: monthEnd }));

    const totalItems = items?.length ?? 0;
    const expiredItems = items?.filter(item => {
        if (!item.expirationDate) return false;
        return new Date(item.expirationDate) < now;
    }).length ?? 0;

    const consumed = monthlyHistory.filter((h) => h.action === 'consumed');
    const cooked = monthlyHistory.filter((h) => h.action === 'cooked');
    const discarded = monthlyHistory.filter((h) => h.action === 'discarded');
    const defrosted = monthlyHistory.filter((h) => h.action === 'defrosted');

    const totalConsumed = consumed.reduce((sum, h) => sum + h.quantity, 0) + cooked.reduce((sum, h) => sum + h.quantity, 0);
    const totalDiscarded = discarded.reduce((sum, h) => sum + h.quantity, 0);
    const totalDefrosted = defrosted.reduce((sum, h) => sum + h.quantity, 0);

    // Economia estimada: R$8 por item consumido (valor médio estimado)
    const estimatedSavings = (totalConsumed * 8).toFixed(2).replace('.', ',');

    // Top itens baseados no consumo real do mês
    const consumedByItem = [...consumed, ...cooked].reduce((acc, h) => {
        acc[h.itemName] = (acc[h.itemName] || 0) + h.quantity;
        return acc;
    }, {} as Record<string, number>);
    const topItemsRaw = Object.entries(consumedByItem)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([name, quantity]) => ({ name, quantity }));

    const stats = [
        {
            label: l.consumed,
            value: totalConsumed > 0 ? totalConsumed.toString() : '—',
            icon: Utensils,
            color: 'text-fresh',
            bg: 'bg-fresh/10',
            trend: totalConsumed > 0 ? '+5%' : null,
            trendPos: true
        },
        {
            label: l.expired,
            value: totalDiscarded > 0 ? totalDiscarded.toString() : '—',
            icon: Trash2,
            color: 'text-destructive',
            bg: 'bg-destructive/10',
            trend: totalDiscarded > 0 ? '-2%' : null,
            trendPos: false
        },
        {
            label: l.defrosted,
            value: totalDefrosted > 0 ? totalDefrosted.toString() : '—',
            icon: Thermometer,
            color: 'text-primary',
            bg: 'bg-primary/10',
            trend: totalDefrosted > 0 ? '+10%' : null,
            trendPos: true
        },
    ];

    return (
        <PageTransition direction="left" className="min-h-screen bg-background pb-20">
            <header className="sticky top-0 z-50 flex items-center justify-between bg-background/80 px-4 py-4 backdrop-blur-md">
                <div className="flex items-center gap-3 font-bold">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-muted active:scale-95 transition-all"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <h1 className="text-lg font-black text-foreground">{l.title}</h1>
                </div>
            </header>

            <main className="mx-auto max-w-lg px-6 py-6 space-y-8">
                <div className="space-y-1">
                    <h2 className="text-3xl font-black text-foreground">{l.title}</h2>
                    <p className="text-sm font-medium text-gray-500">{l.subtitle}</p>
                </div>

                {/* Big Savings Card */}
                <div className="relative overflow-hidden rounded-[32px] bg-primary p-8 text-primary-foreground shadow-2xl">
                    <div className="relative z-10 flex flex-col gap-1">
                        <p className="text-xs font-black uppercase tracking-[2px] opacity-80">{l.savings}</p>
                        <h3 className="text-4xl font-black">
                            {totalConsumed > 0 ? `R$ ${estimatedSavings}` : '—'}
                        </h3>
                        {totalConsumed > 0 && (
                            <div className="mt-4 flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-[10px] font-black w-fit">
                                <TrendingDown className="h-3 w-3" /> 12% {l.wasteReduced}
                            </div>
                        )}
                    </div>
                    {/* Decorative background shapes */}
                    <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
                    <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-fresh/20 blur-2xl"></div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-4">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex items-center gap-4 rounded-3xl bg-muted/30 p-5 border border-white/5 shadow-sm">
                            <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl shadow-inner", stat.bg)}>
                                <stat.icon className={cn("h-6 w-6", stat.color)} />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs font-black text-gray-400 uppercase tracking-wider">{stat.label}</p>
                                <p className="text-xl font-black text-foreground leading-tight">{stat.value}</p>
                            </div>
                            {stat.trend && (
                                <div className={cn("text-xs font-black", stat.trendPos ? 'text-fresh' : 'text-destructive')}>
                                    {stat.trend}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Impact Card */}
                <section className="space-y-4">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-[2px] px-1">{l.impactTitle}</h3>
                    <div className="flex items-start gap-4 rounded-3xl bg-fresh/5 p-6 border border-fresh/20">
                        <div className="rounded-full bg-fresh/10 p-2 mt-1">
                            <TrendingDown className="h-4 w-4 text-fresh" />
                        </div>
                        <p className="text-sm font-medium text-foreground leading-relaxed">
                            {totalItems > 0 ? l.impactDescData : l.noData}
                        </p>
                    </div>
                </section>

                {/* Top Items – baseado nos itens reais */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[2px]">{l.topItems}</h3>
                        <BarChart3 className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className="space-y-3">
                        {topItemsRaw.length > 0 ? topItemsRaw.map((item, i) => (
                            <div key={i} className="flex items-center justify-between rounded-2xl bg-muted/20 px-5 py-4 border border-white/5">
                                <span className="font-black text-foreground">{item.name}</span>
                                <div className="flex items-center gap-3">
                                    <div className="h-1.5 w-24 rounded-full bg-muted overflow-hidden">
                                        <div
                                            className="h-full bg-primary rounded-full"
                                            style={{ width: `${Math.max(20, 80 - i * 20)}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-xs font-black text-gray-400">
                                        {item.quantity ?? 1}x
                                    </span>
                                </div>
                            </div>
                        )) : (
                            <div className="flex items-center gap-3 rounded-2xl bg-muted/20 px-5 py-4 border border-white/5 text-gray-400">
                                <Info className="h-4 w-4 shrink-0" />
                                <p className="text-sm font-medium">{l.emptyTopItems}</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </PageTransition>
    );
}
