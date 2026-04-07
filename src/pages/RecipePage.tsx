import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Recipe } from '@/types/friggo';
import { Clock, Users, ChefHat, Check, ArrowLeft, ArrowRight, Leaf, Play, Pause, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFriggo } from '@/contexts/FriggoContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';
import { useLocation, useNavigate } from 'react-router-dom';
import { PageTransition } from '@/components/PageTransition';

export default function RecipePage() {
    const location = useLocation();
    const navigate = useNavigate();
    const recipe = location.state?.recipe as Recipe | undefined;

    const [currentStep, setCurrentStep] = useState(0);
    const [cookingMode, setCookingMode] = useState(false);
    const [completedSteps, setCompletedSteps] = useState<number[]>([]);
    const { items, addToShoppingList } = useFriggo();
    const { language } = useLanguage();

    if (!recipe) {
        return (
            <PageTransition direction="left" className="min-h-screen bg-background p-6 flex flex-col items-center justify-center">
                <p>Receita não encontrada.</p>
                <Button onClick={() => navigate(-1)} className="mt-4">Voltar</Button>
            </PageTransition>
        );
    }

    const missingIngredients = recipe.missingIngredients && recipe.missingIngredients.length > 0
        ? recipe.missingIngredients
        : recipe.ingredients.filter(ingredient => {
            const ingredientLower = ingredient.toLowerCase();
            return !items.some(item => ingredientLower.includes(item.name.toLowerCase()));
        });

    const handleAddMissingToShoppingList = async () => {
        const labels = {
            'pt-BR': { added: 'Itens adicionados à lista de compras!', noMissing: 'Você já tem todos os ingredientes!' },
            'en': { added: 'Items added to shopping list!', noMissing: 'You already have all ingredients!' },
            'es': { added: '¡Artículos añadidos a la lista de compras!', noMissing: '¡Ya tienes todos los ingredientes!' },
        };
        const l = labels[language];
        if (missingIngredients.length === 0) {
            toast.info(l.noMissing);
            return;
        }
        for (const ingredient of missingIngredients) {
            await addToShoppingList({ name: ingredient, quantity: 1, unit: 'un', category: 'pantry', store: 'market' });
        }
        toast.success(l.added);
    };

    const toggleStep = (index: number) => {
        setCompletedSteps(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    const nextStep = () => {
        if (currentStep < (recipe.instructions ?? []).length - 1) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const progress = (completedSteps.length / (recipe.instructions ?? []).length) * 100;

    return (
        <PageTransition direction="up" className="min-h-screen bg-background pb-20">
            {/* Header Image */}
            <div className="relative h-48 bg-muted/30">
                <button onClick={() => navigate(-1)} className="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-md hover:bg-white/90 active:scale-95 transition-all">
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="absolute inset-0 flex items-center justify-center">
                    <ChefHat className="h-20 w-20 text-primary/40" />
                </div>
                {recipe.usesExpiringItems && (
                    <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-warning px-3 py-1 text-warning-foreground shadow-sm">
                        <Leaf className="h-3.5 w-3.5" />
                        <span className="text-xs font-bold uppercase tracking-wide">Prioridade</span>
                    </div>
                )}
            </div>

            <main className="px-6 py-6 max-w-lg mx-auto">
                <header className="mb-6">
                    <h1 className="text-2xl font-black leading-tight text-foreground">{recipe.name}</h1>
                    {recipe.description && (
                        <p className="mt-2 text-sm text-gray-500 leading-relaxed">{recipe.description}</p>
                    )}
                </header>

                {/* Stats */}
                <div className="mb-6 flex gap-3">
                    <div className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-muted/50 border border-gray-200 px-3 py-3">
                        <Clock className="h-5 w-5 text-primary" />
                        <span className="text-sm font-bold text-foreground">{recipe.prepTime} min</span>
                    </div>
                    <div className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-muted/50 border border-gray-200 px-3 py-3">
                        <Users className="h-5 w-5 text-primary" />
                        <span className="text-sm font-bold text-foreground">{recipe.servings || 2} porções</span>
                    </div>
                </div>

                {/* Add Missing to Shopping List */}
                {missingIngredients.length > 0 && (
                    <Button
                        onClick={handleAddMissingToShoppingList}
                        variant="outline"
                        className="mb-6 w-full gap-2 rounded-xl py-6 border-warning/30 text-warning hover:bg-warning/10 font-bold"
                    >
                        <ShoppingCart className="h-5 w-5" />
                        {language === 'en' ? `Add ${missingIngredients.length} missing to list` : language === 'es' ? `Añadir ${missingIngredients.length} faltantes` : `Adicionar ${missingIngredients.length} faltante(s)`}
                    </Button>
                )}

                {/* Cooking Mode Toggle */}
                <Button
                    onClick={() => setCookingMode(!cookingMode)}
                    variant={cookingMode ? "default" : "outline"}
                    className="mb-8 w-full gap-2 rounded-xl py-6 font-bold shadow-sm transition-all"
                >
                    {cookingMode ? (
                        <>
                            <Pause className="h-5 w-5" />
                            Sair do Modo Cozinha
                        </>
                    ) : (
                        <>
                            <Play className="h-5 w-5 text-primary" />
                            Iniciar Modo Cozinha
                        </>
                    )}
                </Button>

                {cookingMode ? (
                    /* Cooking Mode - Step by Step */
                    <div className="space-y-6 animate-fade-in">
                        {/* Progress Bar */}
                        <div>
                            <div className="mb-2 flex justify-between text-xs font-bold text-gray-500">
                                <span>Progresso</span>
                                <span>{Math.round(progress)}%</span>
                            </div>
                            <div className="relative h-2.5 overflow-hidden rounded-full bg-muted">
                                <div
                                    className="absolute left-0 top-0 h-full bg-primary transition-all duration-500 ease-out"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className="mt-3 text-center text-sm font-semibold text-gray-500">
                                Passo {currentStep + 1} de {(recipe.instructions ?? []).length}
                            </p>
                        </div>

                        {/* Current Step */}
                        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 shadow-sm">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-black text-primary-foreground shadow-sm">
                                {currentStep + 1}
                            </div>
                            <p className="text-lg font-medium leading-relaxed text-foreground">
                                {(recipe.instructions ?? [])[currentStep]}
                            </p>
                        </div>

                        {/* Navigation */}
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                onClick={prevStep}
                                disabled={currentStep === 0}
                                className="flex-1 rounded-xl py-6 font-bold"
                            >
                                <ArrowLeft className="mr-2 h-5 w-5" />
                                Anterior
                            </Button>
                            <Button
                                onClick={() => {
                                    toggleStep(currentStep);
                                    nextStep();
                                }}
                                className="flex-1 rounded-xl py-6 font-bold shadow-sm"
                                disabled={currentStep === (recipe.instructions ?? []).length - 1 && completedSteps.includes(currentStep)}
                            >
                                {currentStep === (recipe.instructions ?? []).length - 1 ? (
                                    <>
                                        <Check className="mr-2 h-5 w-5" />
                                        Concluir
                                    </>
                                ) : (
                                    <>
                                        Próximo
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                ) : (
                    /* Normal View */
                    <div className="animate-fade-in space-y-8">
                        {/* Ingredients */}
                        <section>
                            <h3 className="mb-4 text-lg font-black text-foreground">Ingredientes</h3>
                            <div className="space-y-2.5">
                                {recipe.ingredients.map((ingredient, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white dark:bg-card px-4 py-3.5 shadow-sm"
                                    >
                                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                                            <div className="h-2 w-2 rounded-full bg-primary" />
                                        </div>
                                        <span className="text-sm font-medium text-foreground">{ingredient}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Instructions */}
                        <section>
                            <h3 className="mb-4 text-lg font-black text-foreground">Modo de Preparo</h3>
                            <div className="space-y-3">
                                {(recipe.instructions ?? []).map((instruction, index) => (
                                    <div
                                        key={index}
                                        onClick={() => toggleStep(index)}
                                        className={cn(
                                            'flex cursor-pointer gap-4 rounded-xl border p-4 transition-all active:scale-[0.99] shadow-sm',
                                            completedSteps.includes(index)
                                                ? 'border-primary/30 bg-primary/5'
                                                : 'border-gray-200 bg-white dark:bg-card hover:border-primary/30'
                                        )}
                                    >
                                        <div className={cn(
                                            'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold transition-all',
                                            completedSteps.includes(index)
                                                ? 'bg-primary text-primary-foreground shadow-sm'
                                                : 'bg-muted text-gray-500'
                                        )}>
                                            {completedSteps.includes(index) ? (
                                                <Check className="h-4 w-4" />
                                            ) : (
                                                index + 1
                                            )}
                                        </div>
                                        <p className={cn(
                                            'text-sm leading-relaxed pt-1.5',
                                            completedSteps.includes(index)
                                                ? 'text-gray-500 line-through'
                                                : 'text-foreground font-medium'
                                        )}>
                                            {instruction}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                )}
            </main>
        </PageTransition>
    );
}
