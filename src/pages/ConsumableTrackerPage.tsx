import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useFriggo } from '@/contexts/FriggoContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { ShoppingCart, TrendingDown, Calendar, Package, Bell, Plus, Minus, Settings2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '@/components/PageTransition';

interface ConsumableItem {
    id: string;
    name: string;
    icon: string;
    currentStock: number;
    unit: string;
    dailyConsumption: number;
    minStock: number;
}

const ICON_OPTIONS = [
    '🧻', '🧺', '🧴', '🧼', '🪥', '🧽', '🫧', '🪣',
    '🧹', '🪒', '💊', '🩹', '🩺', '🧪', '🪤', '📦',
    '🧃', '🥤', '🧊', '🕯️', '💡', '🔋', '🗑️', '🛁',
];

const defaultConsumables: ConsumableItem[] = [
    { id: '1', name: 'Papel Higiênico', icon: '🧻', currentStock: 12, unit: 'rolos', dailyConsumption: 1, minStock: 4 },
    { id: '2', name: 'Papel Toalha', icon: '🧺', currentStock: 4, unit: 'rolos', dailyConsumption: 0.5, minStock: 2 },
    { id: '3', name: 'Detergente', icon: '🧴', currentStock: 2, unit: 'unidades', dailyConsumption: 0.1, minStock: 1 },
    { id: '4', name: 'Sabonete', icon: '🧼', currentStock: 3, unit: 'unidades', dailyConsumption: 0.15, minStock: 2 },
    { id: '5', name: 'Pasta de Dente', icon: '🪥', currentStock: 2, unit: 'tubos', dailyConsumption: 0.05, minStock: 1 },
];

export default function ConsumableTrackerPage() {
    const navigate = useNavigate();
    const { addToShoppingList } = useFriggo();
    const { language } = useLanguage();

    const labels = {
        'pt-BR': {
            title: 'Rastreamento de Consumíveis', howItWorks: 'Como funciona',
            howItWorksDesc: 'Defina seu consumo diário e o app calcula quando você precisará comprar mais.',
            debit: 'Debitar', restock: 'Repor', customAmount: 'Quantidade', confirm: 'Confirmar',
            addItem: 'Adicionar consumível', newItem: 'Novo consumível', itemName: 'Nome do item',
            currentStock: 'Estoque atual', dailyUse: 'Consumo/dia', unit: 'Unidade', minStock: 'Estoque mín.',
            perDay: '/dia', daysLeft: 'd', addedToList: 'adicionado à lista de compras!',
            consumptionLogged: 'Consumo registrado!', restocked: 'Estoque reposto!', itemAdded: 'Item adicionado!',
            editSettings: 'Configurações', save: 'Salvar', cancel: 'Cancelar', chooseIcon: 'Escolha um ícone',
        },
        'en': {
            title: 'Consumable Tracking', howItWorks: 'How it works',
            howItWorksDesc: 'Set your daily consumption and the app calculates when you need to buy more.',
            debit: 'Debit', restock: 'Restock', customAmount: 'Amount', confirm: 'Confirm',
            addItem: 'Add consumable', newItem: 'New consumable', itemName: 'Item name',
            currentStock: 'Current stock', dailyUse: 'Daily use', unit: 'Unit', minStock: 'Min stock',
            perDay: '/day', daysLeft: 'd', addedToList: 'added to shopping list!',
            consumptionLogged: 'Consumption logged!', restocked: 'Stock restocked!', itemAdded: 'Item added!',
            editSettings: 'Settings', save: 'Save', cancel: 'Cancel', chooseIcon: 'Choose an icon',
        },
        'es': {
            title: 'Rastreo de Consumibles', howItWorks: 'Cómo funciona',
            howItWorksDesc: 'Define tu consumo diario y la app calcula cuándo necesitarás comprar más.',
            debit: 'Debitar', restock: 'Reponer', customAmount: 'Cantidad', confirm: 'Confirmar',
            addItem: 'Agregar consumible', newItem: 'Nuevo consumible', itemName: 'Nombre del item',
            currentStock: 'Stock actual', dailyUse: 'Consumo/día', unit: 'Unidad', minStock: 'Stock mín.',
            perDay: '/día', daysLeft: 'd', addedToList: 'agregado a la lista de compras!',
            consumptionLogged: '¡Consumo registrado!', restocked: '¡Stock repuesto!', itemAdded: '¡Item agregado!',
            editSettings: 'Configuración', save: 'Guardar', cancel: 'Cancelar', chooseIcon: 'Elige un ícono',
        },
    };
    const l = labels[language];

    const [consumables, setConsumables] = useState<ConsumableItem[]>(defaultConsumables);
    const [screen, setScreen] = useState<'list' | 'add' | 'edit' | 'custom'>('list');
    const [newItem, setNewItem] = useState({ name: '', icon: '📦', dailyConsumption: '1', unit: 'unidades', currentStock: '10', minStock: '2' });
    const [customAction, setCustomAction] = useState<{ id: string; type: 'debit' | 'restock' } | null>(null);
    const [customAmount, setCustomAmount] = useState('1');

    const [editItem, setEditItem] = useState<ConsumableItem | null>(null);
    const [editIcon, setEditIcon] = useState('');
    const [editDailyConsumption, setEditDailyConsumption] = useState('');
    const [editMinStock, setEditMinStock] = useState('');
    const [editName, setEditName] = useState('');

    const calculateDaysUntilEmpty = (item: ConsumableItem) => {
        if (item.dailyConsumption <= 0) return Infinity;
        return Math.floor(item.currentStock / item.dailyConsumption);
    };

    const getAlertLevel = (daysLeft: number): 'ok' | 'warning' | 'danger' => {
        if (daysLeft <= 3) return 'danger';
        if (daysLeft <= 7) return 'warning';
        return 'ok';
    };

    const handleDebit = (id: string, amount?: number) => {
        setConsumables(prev => prev.map(item => {
            if (item.id === id) {
                const debitAmount = amount ?? item.dailyConsumption;
                return { ...item, currentStock: Math.max(0, item.currentStock - debitAmount) };
            }
            return item;
        }));
        toast.success(l.consumptionLogged);
    };

    const handleAddStock = (id: string, amount: number) => {
        setConsumables(prev => prev.map(item => {
            if (item.id === id) return { ...item, currentStock: item.currentStock + amount };
            return item;
        }));
        toast.success(l.restocked);
    };

    const handleCustomConfirm = () => {
        if (!customAction) return;
        const amt = parseFloat(customAmount) || 0;
        if (amt <= 0) return;
        if (customAction.type === 'debit') handleDebit(customAction.id, amt);
        else handleAddStock(customAction.id, amt);
        setCustomAction(null);
        setCustomAmount('1');
        setScreen('list');
    };

    const handleSaveEdit = () => {
        if (!editItem) return;
        setConsumables(prev => prev.map(item => {
            if (item.id === editItem.id) {
                return {
                    ...item,
                    name: editName || item.name,
                    icon: editIcon || item.icon,
                    dailyConsumption: parseFloat(editDailyConsumption) || item.dailyConsumption,
                    minStock: parseFloat(editMinStock) || item.minStock,
                };
            }
            return item;
        }));
        setEditItem(null);
        setScreen('list');
        toast.success(l.save);
    };

    const openEdit = (item: ConsumableItem) => {
        setEditItem(item);
        setEditName(item.name);
        setEditIcon(item.icon);
        setEditDailyConsumption(String(item.dailyConsumption));
        setEditMinStock(String(item.minStock));
        setScreen('edit');
    };

    const handleAddToShopping = (item: ConsumableItem) => {
        addToShoppingList({ name: item.name, quantity: item.minStock * 2, unit: item.unit, category: 'hygiene', store: 'market' });
        toast.success(`${item.name} ${l.addedToList}`);
    };

    const handleAddNewItem = () => {
        const newConsumable: ConsumableItem = {
            id: Date.now().toString(),
            name: newItem.name, icon: newItem.icon,
            currentStock: parseFloat(newItem.currentStock) || 10, unit: newItem.unit,
            dailyConsumption: parseFloat(newItem.dailyConsumption) || 1, minStock: parseFloat(newItem.minStock) || 2,
        };
        setConsumables(prev => [...prev, newConsumable]);
        setNewItem({ name: '', icon: '📦', dailyConsumption: '1', unit: 'unidades', currentStock: '10', minStock: '2' });
        setScreen('list');
        toast.success(l.itemAdded);
    };

    const renderScreenContent = () => {
        if (screen === 'add') {
            return (
                <div className="space-y-6">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setScreen('list')} className="flex h-10 w-10 items-center justify-center rounded-full bg-muted transition-all active:scale-95 text-foreground">
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <h2 className="text-xl font-bold text-foreground">{l.newItem}</h2>
                    </div>
                    <div>
                        <Label className="text-sm font-semibold">{l.chooseIcon}</Label>
                        <div className="mt-2 grid grid-cols-6 gap-2 sm:grid-cols-8">
                            {ICON_OPTIONS.map((icon) => (
                                <button
                                    key={icon}
                                    onClick={() => setNewItem(p => ({ ...p, icon }))}
                                    className={cn('flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition-all active:scale-95 border-2', newItem.icon === icon ? 'bg-primary/10 border-primary shadow-sm' : 'border-transparent bg-muted hover:bg-secondary')}
                                >
                                    {icon}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-sm font-semibold">{l.itemName}</Label>
                        <Input placeholder="Ex: Amaciante" value={newItem.name} onChange={(e) => setNewItem(p => ({ ...p, name: e.target.value }))} className="h-14 rounded-xl shadow-sm text-base" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">{l.currentStock}</Label>
                            <Input type="number" value={newItem.currentStock} onChange={(e) => setNewItem(p => ({ ...p, currentStock: e.target.value }))} className="h-14 rounded-xl shadow-sm text-base" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">{l.dailyUse}</Label>
                            <Input type="number" step="0.1" value={newItem.dailyConsumption} onChange={(e) => setNewItem(p => ({ ...p, dailyConsumption: e.target.value }))} className="h-14 rounded-xl shadow-sm text-base" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">{l.minStock}</Label>
                            <Input type="number" value={newItem.minStock} onChange={(e) => setNewItem(p => ({ ...p, minStock: e.target.value }))} className="h-14 rounded-xl shadow-sm text-base" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">{l.unit}</Label>
                            <Select value={newItem.unit} onValueChange={(v) => setNewItem(p => ({ ...p, unit: v }))}>
                                <SelectTrigger className="h-14 rounded-xl shadow-sm"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="unidades">{language === 'en' ? 'units' : 'unidades'}</SelectItem>
                                    <SelectItem value="rolos">{language === 'en' ? 'rolls' : 'rolos'}</SelectItem>
                                    <SelectItem value="ml">ml</SelectItem>
                                    <SelectItem value="L">L</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="flex gap-4 pt-4 pb-12">
                        <Button variant="outline" className="flex-1 h-14 rounded-xl font-bold" onClick={() => setScreen('list')}>{l.cancel}</Button>
                        <Button className="flex-1 h-14 rounded-xl font-bold" onClick={handleAddNewItem} disabled={!newItem.name}>{l.confirm}</Button>
                    </div>
                </div>
            );
        }

        if (screen === 'edit') {
            return (
                <div className="space-y-6">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setScreen('list')} className="flex h-10 w-10 items-center justify-center rounded-full bg-muted transition-all active:scale-95 text-foreground">
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <h2 className="text-xl font-bold text-foreground">{editItem?.name} - {l.editSettings}</h2>
                    </div>
                    <div>
                        <Label className="text-sm font-semibold">{l.chooseIcon}</Label>
                        <div className="mt-2 grid grid-cols-6 gap-2 sm:grid-cols-8">
                            {ICON_OPTIONS.map((icon) => (
                                <button
                                    key={icon}
                                    onClick={() => setEditIcon(icon)}
                                    className={cn('flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition-all active:scale-95 border-2', editIcon === icon ? 'bg-primary/10 border-primary shadow-sm' : 'border-transparent bg-muted hover:bg-secondary')}
                                >
                                    {icon}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-sm font-semibold">{l.itemName}</Label>
                        <Input value={editName} onChange={(e) => setEditName(e.target.value)} className="h-14 rounded-xl shadow-sm text-base" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">{l.dailyUse}</Label>
                            <Input type="number" step="0.1" value={editDailyConsumption} onChange={(e) => setEditDailyConsumption(e.target.value)} className="h-14 rounded-xl shadow-sm text-base" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">{l.minStock}</Label>
                            <Input type="number" step="0.5" value={editMinStock} onChange={(e) => setEditMinStock(e.target.value)} className="h-14 rounded-xl shadow-sm text-base" />
                        </div>
                    </div>
                    <div className="pt-4 pb-12">
                        <Button className="w-full h-14 rounded-xl font-bold shadow-sm" onClick={handleSaveEdit}>{l.save}</Button>
                    </div>
                </div>
            );
        }

        if (screen === 'custom') {
            return (
                <div className="space-y-6">
                    <div className="flex items-center gap-3">
                        <button onClick={() => { setCustomAction(null); setScreen('list'); }} className="flex h-10 w-10 items-center justify-center rounded-full bg-muted transition-all active:scale-95 text-foreground">
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <h2 className="text-xl font-bold text-foreground">{l.customAmount}</h2>
                    </div>
                    <div className="flex flex-col items-center gap-6 py-10">
                        <div className="flex items-center gap-6">
                            <button
                                onClick={() => setCustomAmount(String(Math.max(0.5, (parseFloat(customAmount) || 1) - 0.5)))}
                                className="flex h-16 w-16 items-center justify-center rounded-xl bg-muted text-foreground transition-all active:scale-90 border-2"
                            >
                                <Minus className="h-6 w-6" />
                            </button>
                            <Input
                                type="number" step="0.5" min="0.1" value={customAmount}
                                onChange={(e) => setCustomAmount(e.target.value)}
                                className="h-20 w-32 rounded-xl text-center text-4xl font-black border-2 shadow-sm focus:ring-primary focus:border-primary transition-all"
                            />
                            <button
                                onClick={() => setCustomAmount(String((parseFloat(customAmount) || 0) + 0.5))}
                                className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all active:scale-90 border-2 border-primary/20"
                            >
                                <Plus className="h-6 w-6" />
                            </button>
                        </div>
                    </div>
                    <div className="pt-4 pb-12">
                        <Button className="w-full h-14 rounded-xl font-bold shadow-sm" onClick={handleCustomConfirm}>{l.confirm}</Button>
                    </div>
                </div>
            );
        }

        // List view
        return (
            <div className="space-y-5 pb-24">
                <div className="rounded-xl bg-primary/5 p-4 border border-primary/20">
                    <div className="flex items-start gap-3">
                        <Bell className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm font-bold text-foreground">{l.howItWorks}</p>
                            <p className="text-xs text-gray-500 mt-1">{l.howItWorksDesc}</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    {consumables.map((item) => {
                        const daysLeft = calculateDaysUntilEmpty(item);
                        const alertLevel = getAlertLevel(daysLeft);

                        return (
                            <div key={item.id} className={cn(
                                "rounded-xl border p-4 transition-all shadow-sm",
                                alertLevel === 'danger' && "bg-destructive/5 border-destructive/30",
                                alertLevel === 'warning' && "bg-warning/5 border-warning/30",
                                alertLevel === 'ok' && "bg-white dark:bg-card border-gray-200"
                            )}>
                                <div className="flex items-center gap-3 mb-4">
                                    <button
                                        onClick={() => openEdit(item)}
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted text-2xl transition-all active:scale-95 hover:ring-2 hover:ring-primary/30"
                                    >
                                        {item.icon}
                                    </button>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-base font-bold text-foreground truncate">{item.name}</p>
                                        <p className="text-xs font-medium text-gray-500 mt-0.5">
                                            {item.currentStock.toFixed(1)} {item.unit} • <span className="text-foreground">{item.dailyConsumption}</span>{l.perDay}
                                        </p>
                                    </div>
                                    <div className={cn(
                                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shrink-0",
                                        alertLevel === 'danger' && "bg-destructive/20 text-destructive",
                                        alertLevel === 'warning' && "bg-warning/20 text-warning",
                                        alertLevel === 'ok' && "bg-fresh/20 text-fresh"
                                    )}>
                                        <Calendar className="h-3.5 w-3.5" />
                                        {daysLeft === Infinity ? '∞' : `${daysLeft}${l.daysLeft}`}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                                        <div className={cn(
                                            "h-full rounded-full transition-all",
                                            alertLevel === 'danger' && "bg-destructive",
                                            alertLevel === 'warning' && "bg-warning",
                                            alertLevel === 'ok' && "bg-fresh"
                                        )} style={{ width: `${Math.min(100, (item.currentStock / (item.minStock * 3)) * 100)}%` }} />
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button variant="outline" className="flex-1 h-10 rounded-lg gap-1.5 text-xs font-bold" onClick={() => handleDebit(item.id)}>
                                        <Minus className="h-3.5 w-3.5" />{l.debit}
                                    </Button>
                                    <Button variant="outline" size="icon" className="h-10 w-10 shrink-0 rounded-lg" onClick={() => { setCustomAction({ id: item.id, type: 'debit' }); setCustomAmount('1'); setScreen('custom'); }}>
                                        <Settings2 className="h-4 w-4" />
                                    </Button>
                                    <Button variant="outline" className="flex-1 h-10 rounded-lg gap-1.5 text-xs font-bold" onClick={() => handleAddStock(item.id, 1)}>
                                        <Plus className="h-3.5 w-3.5" />{l.restock}
                                    </Button>
                                    <Button variant="outline" size="icon" className="h-10 w-10 shrink-0 rounded-lg" onClick={() => { setCustomAction({ id: item.id, type: 'restock' }); setCustomAmount('1'); setScreen('custom'); }}>
                                        <Settings2 className="h-4 w-4" />
                                    </Button>
                                    {alertLevel !== 'ok' && (
                                        <Button size="icon" className="h-10 w-10 shrink-0 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => handleAddToShopping(item)}>
                                            <ShoppingCart className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="fixed bottom-0 top-auto left-0 right-0 p-4 border-t border-gray-200 bg-background/80 backdrop-blur-md z-50">
                    <div className="max-w-lg mx-auto">
                        <Button className="w-full h-14 rounded-xl gap-2 font-bold shadow-sm" onClick={() => setScreen('add')}>
                            <Package className="h-5 w-5" />{l.addItem}
                        </Button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <PageTransition direction="up" className="min-h-screen bg-background">
            <header className="sticky top-0 z-50 flex items-center gap-3 border-b border-gray-200 bg-background/80 px-4 py-4 backdrop-blur-md">
                <button onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-muted active:scale-95 transition-all">
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <h1 className="flex items-center gap-2 text-lg font-bold">
                    <TrendingDown className="h-5 w-5 text-primary" />
                    {l.title}
                </h1>
            </header>
            <main className="max-w-base mx-auto px-4 py-4">
                {renderScreenContent()}
            </main>
        </PageTransition>
    );
}
