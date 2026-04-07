import { useState } from 'react';
import { useFriggo } from '@/contexts/FriggoContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { ItemCard } from '../ItemCard';
import { BarcodeScanner } from '../BarcodeScanner';
import { useNavigate } from 'react-router-dom';
import { Refrigerator, Snowflake, Package, Droplets, Search, ScanBarcode, ChevronDown, ChevronUp, TrendingDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { ItemLocation, FriggoItem } from '@/types/friggo';

const locationFilters: { id: ItemLocation | 'all'; label: string; labelEn: string; labelEs: string; icon: React.ElementType }[] = [
    { id: 'all', label: 'Todos', labelEn: 'All', labelEs: 'Todos', icon: Package },
    { id: 'fridge', label: 'Geladeira', labelEn: 'Fridge', labelEs: 'Nevera', icon: Refrigerator },
    { id: 'freezer', label: 'Freezer', labelEn: 'Freezer', labelEs: 'Congelador', icon: Snowflake },
    { id: 'pantry', label: 'Dispensa', labelEn: 'Pantry', labelEs: 'Despensa', icon: Package },
    { id: 'cleaning', label: 'Limpeza', labelEn: 'Cleaning', labelEs: 'Limpieza', icon: Droplets },
];

export function FridgeTab() {
    const { items } = useFriggo();
    const { language, t } = useLanguage();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'items' | 'consumables'>('items');
    const [activeFilter, setActiveFilter] = useState<ItemLocation | 'all'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [scannerOpen, setScannerOpen] = useState(false);
    const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

    const filteredItems = items.filter((item) => {
        const matchesLocation = activeFilter === 'all' || item.location === activeFilter;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesLocation && matchesSearch;
    });

    const groupedItems = filteredItems.reduce((acc, item) => {
        const key = item.category;
        if (!acc[key]) acc[key] = [];
        acc[key].push(item);
        return acc;
    }, {} as Record<string, typeof items>);

    const categoryLabels: Record<string, Record<string, string>> = {
        fruit: { 'pt-BR': '🍎 Frutas', en: '🍎 Fruits', es: '🍎 Frutas' },
        vegetable: { 'pt-BR': '🥬 Legumes e Verduras', en: '🥬 Vegetables', es: '🥬 Verduras' },
        meat: { 'pt-BR': '🍖 Carnes', en: '🍖 Meat', es: '🍖 Carnes' },
        dairy: { 'pt-BR': '🥛 Laticínios', en: '🥛 Dairy', es: '🥛 Lácteos' },
        cooked: { 'pt-BR': '🍲 Comidas Prontas', en: '🍲 Prepared Foods', es: '🍲 Comidas Preparadas' },
        frozen: { 'pt-BR': '❄️ Congelados', en: '❄️ Frozen', es: '❄️ Congelados' },
        beverage: { 'pt-BR': '🥤 Bebidas', en: '🥤 Beverages', es: '🥤 Bebidas' },
        pantry: { 'pt-BR': '🏪 Dispensa', en: '🏪 Pantry', es: '🏪 Despensa' },
        cleaning: { 'pt-BR': '🧹 Limpeza', en: '🧹 Cleaning', es: '🧹 Limpieza' },
        hygiene: { 'pt-BR': '🧴 Higiene', en: '🧴 Hygiene', es: '🧴 Higiene' },
    };

    const labels = {
        'pt-BR': {
            pantry: 'Dispensa',
            itemsTotal: 'itens no total',
            scanner: 'Scanner',
            searchItems: 'Buscar itens...',
            noItems: 'Nenhum item encontrado',
            tryAnother: 'Tente outra busca',
            addItems: 'Adicione itens usando o botão +',
            items: 'Itens',
            consumables: 'Consumíveis',
        },
        en: {
            pantry: 'Pantry',
            itemsTotal: 'total items',
            scanner: 'Scanner',
            searchItems: 'Search items...',
            noItems: 'No items found',
            tryAnother: 'Try another search',
            addItems: 'Add items using the + button',
            items: 'Items',
            consumables: 'Consumables',
        },
        es: {
            pantry: 'Despensa',
            itemsTotal: 'artículos en total',
            scanner: 'Escáner',
            searchItems: 'Buscar artículos...',
            noItems: 'No se encontraron artículos',
            tryAnother: 'Intenta otra búsqueda',
            addItems: 'Añade artículos usando el botón +',
            items: 'Artículos',
            consumables: 'Consumibles',
        },
    };

    const l = labels[language];

    const toggleCategory = (category: string) => {
        setCollapsedCategories((prev) => ({
            ...prev,
            [category]: !prev[category],
        }));
    };

    const getFilterLabel = (filter: typeof locationFilters[0]) => {
        if (language === 'en') return filter.labelEn;
        if (language === 'es') return filter.labelEs;
        return filter.label;
    };

    return (
        <div className="space-y-4 pb-24">
            {/* Apple-style header */}
            <div className="flex items-center justify-between pt-2">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                        {l.pantry}
                        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10">
                            <Refrigerator className="h-4 w-4 text-primary" />
                        </div>
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">{items.length} {l.itemsTotal}</p>
                </div>
                <button
                    onClick={() => setScannerOpen(true)}
                    className="flex items-center gap-2 rounded-2xl bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary transition-all active:scale-95 hover:bg-primary/15"
                >
                    <ScanBarcode className="h-4 w-4" />
                    {l.scanner}
                </button>
            </div>

            {/* Tabs for Items vs Consumables */}
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'items' | 'consumables')} className="w-full">
                <TabsList className="w-full grid grid-cols-2 h-12 rounded-md bg-muted p-1">
                    <TabsTrigger
                        value="items"
                        className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2 font-semibold"
                    >
                        <Package className="h-4 w-4" />
                        {l.items}
                    </TabsTrigger>
                    <TabsTrigger
                        value="consumables"
                        className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2 font-semibold"
                    >
                        <TrendingDown className="h-4 w-4" />
                        {l.consumables}
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="items" className="mt-4 space-y-4">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                        <Input
                            placeholder={l.searchItems}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-12 rounded-md border-gray-200 bg-white pl-10 text-base shadow-sm"
                        />
                    </div>

                    {/* Location Filters */}
                    <div className="flex flex-wrap gap-2">
                        {locationFilters.map((filter) => {
                            const Icon = filter.icon;
                            const isActive = activeFilter === filter.id;
                            const count = filter.id === 'all'
                                ? items.length
                                : items.filter(i => i.location === filter.id).length;

                            return (
                                <button
                                    key={filter.id}
                                    onClick={() => setActiveFilter(filter.id)}
                                    className={cn(
                                        'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-95',
                                        isActive
                                            ? 'bg-primary text-primary-foreground shadow-sm'
                                            : 'bg-gray-100 dark:bg-white/8 text-foreground hover:bg-gray-200 dark:hover:bg-white/12'
                                    )}
                                >
                                    <Icon className="h-3.5 w-3.5" />
                                    {getFilterLabel(filter)}
                                    <span className={cn(
                                        'rounded-full px-2 py-0.5 text-[10px] font-bold',
                                        isActive ? 'bg-white/20' : 'bg-gray-200 dark:bg-white/10 text-muted-foreground'
                                    )}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Items by Category with Collapsible */}
                    {Object.entries(groupedItems).length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="mb-4 rounded-md p-5">
                                <Package className="h-12 w-12 text-gray-500" />
                            </div>
                            <p className="text-lg font-semibold text-foreground">{l.noItems}</p>
                            <p className="mt-1 text-sm text-gray-500">
                                {searchQuery ? l.tryAnother : l.addItems}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {Object.entries(groupedItems).map(([category, categoryItems]) => (
                                <section key={category} className="rounded-2xl border border-gray-100 dark:border-white/8 bg-white dark:bg-card overflow-hidden shadow-sm">
                                    <button
                                        onClick={() => toggleCategory(category)}
                                        className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-all hover:bg-gray-50 dark:hover:bg-white/5"
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <h2 className="text-sm font-bold text-foreground">
                                                {categoryLabels[category]?.[language] || category}
                                            </h2>
                                            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                                                {categoryItems.length}
                                            </span>
                                        </div>
                                        {collapsedCategories[category] ? (
                                            <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                        ) : (
                                            <ChevronUp className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </button>
                                    {!collapsedCategories[category] && (
                                        <div className="space-y-2 px-3 pb-3 pt-1 md:grid md:grid-cols-2 md:gap-2 md:space-y-0">
                                            {categoryItems.map((item) => (
                                                <ItemCard
                                                    key={item.id}
                                                    item={item}
                                                    onConsume={(i) => navigate(`/consume/${i.id}`)}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </section>
                            ))}
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="consumables" className="mt-4">
                    <div className="rounded-md border border-gray-200 bg-white border border-gray-200 overflow-hidden">
                        <button
                            onClick={() => navigate('/consumables')}
                            className="flex w-full items-center justify-between p-4 text-left transition-all hover:bg-muted/50"
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-md ">
                                    <TrendingDown className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="font-semibold text-foreground">
                                        {language === 'pt-BR' ? 'Rastrear Consumíveis' : language === 'en' ? 'Track Consumables' : 'Rastrear Consumibles'}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {language === 'pt-BR' ? 'Papel higiênico, detergente, etc.' : language === 'en' ? 'Toilet paper, detergent, etc.' : 'Papel higiénico, detergente, etc.'}
                                    </p>
                                </div>
                            </div>
                            <ChevronDown className="h-5 w-5 text-gray-500" />
                        </button>
                    </div>

                    {/* Preview of consumables info */}
                    <div className="mt-4 rounded-md bg-primary/5 border border-primary/20 p-4">
                        <div className="flex items-start gap-3">
                            <div className="rounded-md bg-primary/10 p-2">
                                <TrendingDown className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <p className="font-medium text-foreground">
                                    {language === 'pt-BR' ? 'Como funciona?' : language === 'en' ? 'How it works?' : '¿Cómo funciona?'}
                                </p>
                                <p className="mt-1 text-sm text-gray-500">
                                    {language === 'pt-BR'
                                        ? 'Adicione itens de uso diário e o app calcula quando você precisa comprar novamente. Debite o consumo à noite e receba alertas de reposição.'
                                        : language === 'en'
                                            ? 'Add daily use items and the app calculates when you need to buy again. Log consumption at night and receive replenishment alerts.'
                                            : 'Añade artículos de uso diario y la app calcula cuándo necesitas comprar de nuevo. Registra el consumo por la noche y recibe alertas de reposición.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>

            {/* Barcode Scanner Modal */}
            <BarcodeScanner
                open={scannerOpen}
                onClose={() => setScannerOpen(false)}
            />
        </div>
    );
}
