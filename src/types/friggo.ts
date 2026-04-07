export type ItemCategory =
  | "fruit"
  | "vegetable"
  | "meat"
  | "dairy"
  | "cooked"
  | "frozen"
  | "beverage"
  | "cleaning"
  | "hygiene"
  | "pantry";

export type MaturationLevel = "green" | "ripe" | "very-ripe" | "overripe";

export type ItemLocation = "fridge" | "freezer" | "pantry" | "cleaning";

export interface FriggoItem {
  id: string;
  name: string;
  category: ItemCategory;
  location: ItemLocation;
  quantity: number;
  unit: string;
  addedDate: Date;
  expirationDate?: Date;
  openedDate?: Date;
  maturation?: MaturationLevel;
  minStock?: number;
  dailyConsumption?: number; // Consumo diário por pessoa
  isCooked?: boolean; // Se é comida cozida
  imageUrl?: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: ItemCategory;
  quantity: number;
  unit: string;
  isCompleted: boolean;
  store: "market" | "fair" | "pharmacy";
}

export interface Recipe {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  category?: string; // ex: 'Massas', 'Carnes', 'Vegetariano'
  type:
  | "lunch"
  | "dinner"
  | "snack"
  | "dessert"
  | "meal-prep"
  | "healthy"
  | "lanche"
  | "sobremesa"
  | "doce";
  ingredients: string[];
  instructions?: string[]; // normalizado pelo mapper — sempre presente em allRecipes
  steps?: string[]; // alias usado em alguns arquivos de categoria
  prepTime: number; // minutos de preparo
  cookTime?: number; // minutos de cozimento
  servings?: number;
  difficulty?: "fácil" | "médio" | "difícil";
  tips?: string[]; // dicas extras
  usesExpiringItems?: boolean; // definido pelo mapper em allRecipes
  missingIngredients?: string[];
}

export interface OnboardingData {
  name?: string;
  avatarUrl?: string;
  homeType: "apartment" | "house";
  residents: number;
  fridgeType: "regular" | "smart";
  fridgeBrand?: string;
  coolingLevel: number;
  hasAlexa: boolean;
  habits: string[];
}

export interface ItemHistoryEntry {
  itemId: string;
  itemName: string;
  action: "added" | "consumed" | "cooked" | "discarded" | "defrosted";
  quantity: number;
  unit?: string;
  user?: string;
  timestamp: Date;
}

export interface Alert {
  id: string;
  type: "expiring" | "low-stock" | "overripe" | "consume-today";
  itemId: string;
  itemName: string;
  message: string;
  priority: "low" | "medium" | "high";
  createdAt: Date;
}
